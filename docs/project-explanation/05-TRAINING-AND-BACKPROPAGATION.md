# 05 — Training Engine, Backpropagation & Lifecycle

> Rigorous mathematical and implementation reference for parameter initialisation, loss functions, analytical backpropagation, gradient descent, training orchestration, data-leakage prevention, and execution lifecycle.

---

## 1. Parameter Initialisation (`src/lib/engines/training/parameter-init.ts`)

If all weights started at `0`, every hidden neuron would receive identical gradients and learn identical features (symmetry problem). `initializeNetworkParameters(layers, seed, strategy)` breaks symmetry deterministically using `SeededRandom(seed)`:

- **Auto Strategy (line 55):** When `strategy` is omitted, uses **He** for layers with `relu` activation and **Xavier** otherwise.
- **He / Kaiming Initialisation (`'he'`, line 60):**
  $$W \sim \mathcal{N}\left(0,\; \sqrt{\frac{2}{n_{\text{in}}}}\right)$$
  Preserves activation variance across ReLU layers (which zero out half the distribution).
- **Xavier / Glorot Initialisation (`'xavier'`, line 62):**
  $$W \sim \mathcal{N}\left(0,\; \sqrt{\frac{2}{n_{\text{in}} + n_{\text{out}}}}\right)$$
  Balances forward and backward variance for symmetric activations like Sigmoid.
- **Uniform Fallback (`'uniform'`, lines 64–66 & 75):**
  > **Honest Code-Level Finding:** Although labelled `'uniform'` (`Uniform Random` in the UI), lines 65 and 75 currently set `stdDev = 0.5` and sample via `rng.nextGaussian(0, stdDev)` rather than a uniform interval $\mathcal{U}(-a, a)$. Weights are rounded to 4 decimals (`round4`).
- **Biases (line 81):** Initialised to `0.01` for ReLU layers (to reduce early dead neurons) and `0.0` for Sigmoid/Linear layers.

---

## 2. Loss Functions & Evaluation (`src/lib/engines/training/loss-functions.ts`)

### Binary Cross-Entropy (`binaryCrossEntropy`, lines 25–34)

For ground-truth label $y \in \{0, 1\}$ and predicted probability $p \in (0, 1)$:

$$L_{\text{BCE}}(y, p) = -\left[y \ln(\tilde{p}) + (1 - y) \ln(1 - \tilde{p})\right]$$

- **Numerical safeguard:** $\tilde{p} = \text{clip}(p, \varepsilon, 1 - \varepsilon)$ with $\varepsilon = 10^{-15}$ (`EPSILON = 1e-15`, line 15), preventing $\ln(0) = -\infty$ and `NaN` propagation.
- Over a batch of $N$ samples, aggregate loss is the arithmetic mean: $J = \frac{1}{N}\sum_{n=1}^{N} L_{\text{BCE}}(y^{(n)}, p^{(n)})$.

### Mean Squared Error (`meanSquaredError`, lines 44–48)

$$L_{\text{MSE}}(y, p) = \frac{1}{2}(p - y)^2$$
The $\frac{1}{2}$ factor simplifies the derivative with respect to $p$ to cleanly $(p - y)$.

### Dataset Evaluation (`evaluateDataset`, lines 68–120)

Runs `computeForwardPass` on every point in a partition, thresholds $p \ge 0.5 \Rightarrow \hat{y} = 1$, and returns `{ loss, accuracy, predictions }` (each rounded to 4 decimals). Never modifies network weights.

---

## 3. Analytical Backpropagation (`src/lib/engines/training/backpropagation.ts`)

`computeSampleGradients(state, sample, lossFn)` applies the multivariable chain rule backward from output layer $L$ down to layer $1$:

### Step 1 — Forward Pass (lines 59–64)

Captures every layer's pre-activations $z^{[l]}$ (`layerWeightedSums`) and activations $a^{[l]}$ (`layerOutputs`).

### Step 2 — Output Layer Error $\delta^{[L]} = \frac{\partial L}{\partial z^{[L]}}$ (lines 68–89)

- **Sigmoid + Binary Cross-Entropy simplification (lines 78–81):**
  $$\frac{\partial L_{\text{BCE}}}{\partial a} = \frac{a - y}{a(1 - a)}, \qquad \frac{\partial a}{\partial z} = a(1 - a) \implies \delta^{[L]} = \frac{\partial L}{\partial z^{[L]}} = a^{[L]} - y$$
  Cancelling $a(1-a)$ analytically avoids dividing by tiny numbers near $a \in \{0, 1\}$, improving both speed and numerical stability.
- **General / MSE case (lines 82–87):**
  $$\delta^{[L]} = (a^{[L]} - y) \cdot g'^{[L]}\left(z^{[L]}\right)$$
  Exact for $L_{\text{MSE}} = \frac{1}{2}(a - y)^2$. _(Note: if someone pairs BCE with a non-sigmoid output, `validateWorkflow()` emits a warning; the fallback formula would compute the MSE-style gradient rather than raw BCE/non-sigmoid.)_

### Step 3 — Hidden Layer Error Propagation (lines 92–117)

For each hidden layer $l = L - 1, \dots, 1$ and neuron $i$:

$$\delta_i^{[l]} = \left(\sum_{j=1}^{n_{l+1}} w_{ji}^{[l]} \cdot \delta_j^{[l+1]}\right) \cdot g'^{[l]}\left(z_i^{[l]}\right)$$

### Step 4 — Parameter Gradients (lines 120–141)

For each layer connection $l = 0, \dots, L - 1$:

$$\frac{\partial L}{\partial b_j^{[l]}} = \delta_j^{[l+1]}, \qquad \frac{\partial L}{\partial w_{ji}^{[l]}} = \delta_j^{[l+1]} \cdot a_i^{[l]}$$

### Step 5 — Batch Averaging (`computeBatchGradients`, lines 149–198)

Accumulates single-sample gradients across all $N$ training samples and divides every weight and bias gradient by $N$ (true **Batch Gradient Descent**).

### Independent Verification via Finite Differences (`computeNumericalGradients`, lines 227–287)

Used exclusively in automated tests (`backpropagation.test.ts`), perturbing each weight and bias by $\varepsilon = 10^{-5}$:

$$g_{\text{num}} = \frac{J(\theta + \varepsilon) - J(\theta - \varepsilon)}{2\varepsilon}$$

Relative error $|g_a - g_n| / \max(10^{-7}, |g_a| + |g_n|)$ is verified $< 10^{-4}$ across single-layer, Sigmoid MLP, MSE linear-output, ReLU MLP, and 2-hidden-layer deep MLP configurations.

---

## 4. Gradient Descent & Numerical Safeguards (`src/lib/engines/training/gradient-descent.ts`)

`applyGradientDescent(state, gradients, learningRate)` returns a **new immutable** `NeuralNetworkState` (never mutating `state.weights` in place):

$$w_{\text{new}} = w_{\text{old}} - \eta \cdot \text{clip}\left(\frac{\partial J}{\partial w},\; -15,\; +15\right), \qquad b_{\text{new}} = b_{\text{old}} - \eta \cdot \text{clip}\left(\frac{\partial J}{\partial b},\; -15,\; +15\right)$$

- Rejects non-finite or $\eta \le 0$ with an explicit `Error` (lines 29–31).
- Replaces any non-finite gradient with `0` and applies **component-wise gradient clipping** to `[-15.0, +15.0]` (`MAX_GRADIENT_CLIP = 15.0`, lines 14, 53–54, 69–70) — _not_ global L2 norm clipping.
- Preserves `oldW` / `oldB` if an update ever becomes non-finite.

---

## 5. Data Partition Isolation (Preventing Data Leakage)

Trace of data flow in `stepEpoch()` (`training-engine.ts:37–70`) and `executeWorkflow()` (`workflow-executor.ts:148–210`):

1. `computeBatchGradients(state, trainData, lossFunction)` receives **only `trainData`**. Neither `valData` nor `testData` is ever passed into backpropagation or `applyGradientDescent`.
2. `evaluateDataset(nextState, valData)` runs read-only forward passes after parameter updates to record `valLoss` and `valAccuracy`.
3. `testData` is **never passed into `stepEpoch()` or `trainNetwork()` at all**. In `executeWorkflow()` (lines 206–210), `evaluateDataset(currentState, datasetSplit.test)` is called **once**, strictly after the epoch loop terminates.
4. No feature normalisation is fitted across the full dataset, eliminating preprocessing leakage.

---

## 6. Training Lifecycle & Browser Responsiveness

**Important architectural fact:** AI Playground does **not** use a Web Worker. All training runs on the main browser thread using cooperative scheduling:

| Surface                                                                              | Scheduling Mechanism                                                                                                                                                                                           | Responsiveness & Controls                                                                                                                                                                   |
| ------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Training Lab (`training-lab-state.svelte.ts`)** (embedded in Guided Modules 3 & 4) | `window.setInterval` (`slow`: 120 ms / 1 step; `normal`: 30 ms / 2 steps; `fast`: 16 ms / 5 steps). Decision boundary grid ($24 \times 24$) refreshes every 6 epochs (and $28 \times 28$ on pause/completion). | Supports **Start**, **Pause**, **Resume**, **Step 1 Epoch**, **Reset**, and speed selection. Automatically resets parameters on dataset change (`onDatasetChange` callback).                |
| **Visual AI Builder (`workflow-executor.ts` + `visual-builder-state.svelte.ts`)**    | `async` epoch loop yielding to the browser event loop via `await new Promise((r) => setTimeout(r, 0))` every `yieldInterval` epochs (`4` in the UI).                                                           | Supports **Run Pipeline** and **Stop Training** (`shouldCancel()`). `VisualBuilderView.svelte:48–51` calls `builderState.cancel()` inside `onDestroy` to prevent leaked runs on navigation. |

**Responsiveness limitation:** Because 2D models are small (1–16 neurons per hidden layer, $\le 600$ samples), a 100-epoch XOR run completes in tens of milliseconds. However, very deep custom networks with 600 samples and 1,000 epochs can still cause brief frame drops between yield ticks; offloading to a Web Worker would be the next scaling step if larger architectures are added.
