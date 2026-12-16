# 04 — Dataset & Neural Network Engines

> First-principles mathematical and code-level documentation of AI Playground's framework-independent dataset generation, partitioning, statistics, and neural network forward-propagation engines.

---

## 1. Seeded Deterministic Randomness (`src/lib/engines/training/prng.ts`)

Because JavaScript's `Math.random()` cannot be seeded, AI Playground implements `SeededRandom` using the **Mulberry32** 32-bit PRNG algorithm (`prng.ts:10–50`):

- `constructor(seed)`: Initialises `state = Math.floor(Math.abs(seed)) || 1`.
- `next()`: Produces deterministic uniform floats in $[0, 1)$ across all browsers and Node.js.
- `nextInRange(min, max)`: Maps `[0, 1)` to `[min, max)`.
- `nextGaussian(mean, stdDev)` (lines 38–49): Uses the **Box-Muller transform** ($z_0 = \sqrt{-2\ln(u_1)}\cos(2\pi u_2)$, clamping $u_1 > 10^{-15}$ to avoid $\ln(0) = -\infty$) to generate Gaussian noise and normal weight initialisations.

---

## 2. Synthetic 2D Dataset Engine (`src/lib/engines/training/dataset-generators.ts`)

Each data point conforms to `DataPoint` (`dataset-types.ts`): `{ id: string, features: [number, number], label: number }` where coordinates are rounded to 4 decimal places (`round4`). Generator validation (`validateGeneratorOptions`, lines 85–98) enforces `sampleCount` integer in `[10, 2000]`, finite `seed`, and non-negative finite `noise`.

### The 4 Implemented Benchmark Datasets

| Dataset ID                             | Mathematical Construction (Exact Code)                                                                                                                                                                                                       | Geometric Challenge                                                               | Minimum Model Complexity                                                                | Pedagogical Purpose                                                                                |
| -------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| `linearly-separable` (`lines 115–148`) | Class 0: $(-2, -2) + \mathcal{N}(0, \sigma^2)$; Class 1: $(+2, +2) + \mathcal{N}(0, \sigma^2)$, default $\sigma = 0.6$.                                                                                                                      | Two clusters separable by one straight hyperplane ($x_1 + x_2 = 0$).              | Single-layer perceptron (`2–1` sigmoid) reaches $\ge 95\%$.                             | Establishes baseline intuition of linear decision boundaries.                                      |
| `xor` (`lines 157–189`)                | 4 quadrant centres at $(\pm 2.2, \pm 2.2) + \mathcal{N}(0, \sigma^2)$, default $\sigma = 0.55$. Q1/Q3 → Class 1; Q2/Q4 → Class 0.                                                                                                            | Opposite diagonal pairs cannot be separated by any single straight line.          | Needs $\ge 1$ hidden layer with non-linear activation (e.g., `2–4–1`).                  | Classic Minsky & Papert (1969) demonstration of why hidden layers and non-linearity are essential. |
| `circle` (`lines 198–236`)             | Inner disk (Class 0): $\theta \sim \mathcal{U}(0, 2\pi)$, $r = \sqrt{u}\cdot 1.6 + 0.1 + \mathcal{N}(0, \sigma^2)$ (area-uniform). Outer ring (Class 1): $r \sim \mathcal{U}(2.8, 4.2) + \mathcal{N}(0, \sigma^2)$, default $\sigma = 0.18$. | Closed radial decision boundary separating an inner core from a surrounding ring. | 1 hidden layer (4–6 non-linear neurons) can form a polygonal/circular enclosure.        | Teaches radial geometry and non-linear feature combination.                                        |
| `spiral` (`lines 245–282`)             | Archimedean arms: $t \in [0, 3.2\pi]$, $r \in [0.4, 4.4]$. Arm 0: $(r\sin t, r\cos t)$; Arm 1: $(-r\sin t, -r\cos t)$ (rotated $\pi$ rad), default $\sigma = 0.15$.                                                                          | Intertwined winding boundary requiring curved multi-region partitioning.          | Challenging: typically requires 2 hidden layers, higher neuron counts, and many epochs. | Shows the practical limits of shallow networks and basic batch GD.                                 |

### Dataset Statistics (`src/lib/engines/training/dataset-statistics.ts`)

`computeDatasetStatistics(data, metadata)` computes exact descriptive metrics directly from the generated `DataPoint[]`: total sample count, feature count (`2`), distinct class count, per-class counts and percentages (rounded to 1 decimal place), and per-feature `min`, `max`, `mean`, and `range` (rounded to 4 decimal places). Empty arrays return safe zeroed descriptors without throwing.

### Reproducible Partitioning (`src/lib/engines/training/dataset-splitting.ts`)

`splitDataset(data, ratios, seed)`:

1. Validates ratios via `validateSplitRatios()` (all finite, non-negative, not all zero, $|(\text{train}+\text{val}+\text{test}) - 1.0| \le 0.001$).
2. Performs a non-mutating **seeded Fisher-Yates shuffle** (`seededShuffle`, lines 41–54).
3. Slices disjoint subsets:
   - `train = shuffled.slice(0, Math.floor(total * ratios.train))`
   - `validation = shuffled.slice(trainCount, trainCount + Math.floor(total * ratios.validation))`
   - `test = shuffled.slice(trainCount + validationCount)`
4. Guarantees mathematical partition invariants: $\text{Train} \cap \text{Val} = \emptyset$, $\text{Val} \cap \text{Test} = \emptyset$, $\text{Train} \cup \text{Val} \cup \text{Test} = \text{Dataset}$.

---

## 3. Neural Network Engine (`src/lib/engines/neural-network/`)

### Data Representation (`types.ts`)

A feedforward dense network is represented as an immutable plain data object `NeuralNetworkState`:

- `layers: LayerArchitecture[]` — Ordered array from layer `0` (`input`), optional `1..L-1` (`hidden`), to layer `L` (`output`), each specifying `neuronCount` and `activation`.
- `weights: number[][][]` — Indexed as `weights[l][j][i]`, representing the weight connecting source neuron $i$ in layer $l$ to target neuron $j$ in layer $l+1$.
- `biases: number[][]` — Indexed as `biases[l][j]`, representing the bias of neuron $j$ in layer $l+1$.
- `inputs: number[]` — Current input vector $x$.

### Activation Functions & Derivatives (`activations.ts`)

| Name                        | Forward Formula $a = g(z)$ | Derivative $g'(z)$                                         | Numerical Safeguards in Code                                                            | Typical Role                                                                         |
| --------------------------- | -------------------------- | ---------------------------------------------------------- | --------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| **ReLU** (`lines 22–34`)    | $\max(0, z)$               | $1$ if $z > 0$, else $0$                                   | `NaN` → `0`                                                                             | Hidden layers (prevents vanishing gradients for positive $z$)                        |
| **Sigmoid** (`lines 41–57`) | $\frac{1}{1 + e^{-z}}$     | $\sigma(z)(1 - \sigma(z))$ (reuses cached $a$ when finite) | `NaN` → `0.5`; clamps $z < -45 \to 0$ and $z > 45 \to 1$ to prevent `Math.exp` overflow | Binary classification output probability $\hat{y} \in (0, 1)$                        |
| **Linear** (`lines 63–77`)  | $z$                        | $1$                                                        | `NaN` → `0`; clamps $\pm\infty$ to `±Number.MAX_SAFE_INTEGER`                           | Input passthrough, regression, or demonstrating why linear hidden layers fail on XOR |

### Forward Propagation (`forward-pass.ts`)

For each non-input layer $l \in \{1, \dots, L\}$ and each neuron $j$ in layer $l$, `computeForwardPass(state)` computes:

$$z_j^{[l]} = \left(\sum_{i=1}^{n_{l-1}} w_{ji}^{[l-1]} \cdot a_i^{[l-1]}\right) + b_j^{[l-1]}$$

$$a_j^{[l]} = g^{[l]}\left(z_j^{[l]}\right)$$

where $a^{[0]} = x$ (the input vector).

#### Worked Numerical Example (Single Neuron from Module 1)

Suppose inputs $x = [1.0, 0.5]$, weights $w = [0.8, -0.4]$, bias $b = 0.2$, and activation is **Sigmoid**:

1. Product terms: $(0.8 \times 1.0) = 0.80$ and $(-0.4 \times 0.5) = -0.20$.
2. Weighted sum: $z = 0.80 + (-0.20) + 0.20 = 0.80$.
3. Activation: $a = \sigma(0.80) = \frac{1}{1 + e^{-0.80}} \approx 0.6900$ (69.0% confidence for Class 1).

#### Educational Step Trace (`ForwardPassStep[]`, `forward-pass.ts:182–200`)

Unlike black-box tensor libraries, `computeForwardPass()` records a complete `ForwardPassStep` for every neuron containing `productTerms` (each input, weight, product, and source label), `bias`, `weightedSum`, `activationFunction`, and `activationOutput`. This powers `PropagationPlayer.svelte` and `NeuronInspectorPanel.svelte` so learners can step neuron-by-neuron through real arithmetic without duplicating math in Svelte components.
