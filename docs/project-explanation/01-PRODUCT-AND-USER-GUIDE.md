# 01 — Product & User Guide

> A practical, beginner-friendly walkthrough of AI Playground as currently implemented in the repository (`master`, commit `4f0ac41`), designed so you can confidently demonstrate every screen and guide a first-time learner through building and training an XOR neural network.

---

## 1. First-Time User Experience & Navigation

When AI Playground opens (`/`), the application loads inside a fixed-sidebar desktop shell (`AppShell.svelte`, `Sidebar.svelte`, `Header.svelte`) with a collapsible drawer on mobile/tablet viewports.

### The 4 Visible Sidebar Destinations (`src/lib/components/layout/Sidebar.svelte`)

1. **Dashboard** — The home screen. Shows:
   - A focal hero banner with your current progress (`0 / 5 Modules`), estimated remaining curriculum time (`~50 min`), a minimalist neural network schematic, a primary **Start Module 1** / **Continue Module X** CTA, and a quiet **Jump to Visual Builder** button.
   - **Track 1: Guided Learning** (7-column light editorial card) listing all 5 modules with summaries, durations, and completion status.
   - **Track 2: Visual AI Builder** (5-column dark-slate studio card) with a 3-step starter pipeline preview (`1. Dataset Block` → `2. Neural Layers` → `3. Train & Inspect`) and **Open Visual AI Builder**.
   - A 3-column summary strip showing local progress, total guided curriculum minutes, and browser-native math confirmation.
2. **Guided Learning (Track 1 Accordion)** — Clicking expands/collapses the 5 curriculum modules directly in the sidebar:
   - `1` **How Neurons Think** (`module-1-neurons`, ~10 min) — Single neuron forward propagation (`x₁, x₂`, weights, bias, activation).
   - `2` **Data & Splitting** (`module-2-data`, ~10 min) — Interactive 2D dataset explorer, scatter plot, descriptive stats, and train/validation/test splits.
   - `3` **How Networks Learn** (`module-3-training`, ~12 min) — Live training loop with backpropagation, loss & accuracy curves, decision boundary canvas, prediction inspector, and parameter diff modal.
   - `4` **Multi-Layer Networks** (`module-4-layers`, ~10 min) — Comparing linear perceptrons vs. hidden-layer networks on non-linear patterns.
   - `5` **Full AI Pipelines** (`module-5-pipelines`, ~8 min) — How datasets, layers, and training settings connect, with a **Try This in Visual AI Builder** handoff CTA.
3. **Visual AI Builder (Track 2)** — Opens the Blockly visual programming workspace with a pre-loaded, executable XOR classifier pipeline.
4. **My Progress** — Displays locally stored completion status for the 5 modules, privacy notice (confirming `localStorage` only), and a **Reset Progress** button.

> **Architectural note on hidden routes:** `src/App.svelte` and `src/lib/stores/navigation.svelte.ts` still retain internal section IDs for `neural-network`, `training-lab`, and `challenges` for backward compatibility, but they are intentionally omitted from the sidebar because the interactive Neural Network Explorer and Data & Training Lab are embedded directly inside Guided Modules 1–4, and `ChallengesView.svelte` is currently a placeholder.

### Recommended Beginner Path

1. Land on **Dashboard** → click **Start Module 1: How Neurons Think**.
2. In each module, progress left-to-right across the three tabs:
   - **`1. Learn`** — Plain-language analogy, _Why It Matters_, and key terms.
   - **`2. Try It`** — Guided _"Before You Run - Try This"_ checklist above the live interactive simulation.
   - **`3. Quick Check`** — 2 multiple-choice conceptual questions with immediate explanatory feedback. Scoring 100% marks the module complete in `progressStore`.
3. After Module 5, click **Try This in Visual AI Builder** to transition directly into Track 2 with a guided starter challenge banner.

---

## 2. Complete Practical Exercise: Build & Train an XOR Classifier

This walkthrough uses the exact starter workflow loaded automatically when opening **Visual AI Builder** (`src/lib/features/builder/starter-workflows.ts`).

### Step 1: Understand the Problem (XOR)

**XOR ("Exclusive OR")** outputs `1` when two inputs are **different** in binary logic—or in our 2D geometric benchmark (`src/lib/engines/training/dataset-generators.ts:157–189`), matching classes sit on **opposite diagonal quadrants**:

Standard Boolean XOR truth table:

| Input A | Input B | XOR Output |
| ------- | ------- | ---------- |
| 0       | 0       | 0          |
| 0       | 1       | 1          |
| 1       | 0       | 1          |
| 1       | 1       | 0          |

In AI Playground's continuous 2D coordinate space (`generateXOR`):

- Quadrant 1 `(+2.2, +2.2)` and Quadrant 3 `(-2.2, -2.2)` → **Class 1 (Amber)**
- Quadrant 2 `(-2.2, +2.2)` and Quadrant 4 `(+2.2, -2.2)` → **Class 0 (Blue)**

**Why XOR matters:** No single straight line can separate opposite diagonal corners. A single neuron (a linear classifier) can at best draw one straight cut and gets stuck near ~50% accuracy. Solving XOR requires at least one **hidden layer** with a **non-linear activation function** so the network can combine multiple boundaries.

---

### Step 2: Explore the Dataset Block

In the starter pipeline, the blue **Dataset** slot holds:

- **`XOR Dataset`** (`ml_dataset_xor`):
  - **`samples: 200`** — Generates 200 2D coordinate points `(x₁, x₂)` (50 per quadrant).
  - **`noise: 0.15`** — Adds Gaussian scatter ($\sigma = 0.15$) around each quadrant centre so points look like realistic noisy measurements rather than identical dots.
  - **Automatic Partitioning** (`workflow-compiler.ts:138–147`): Splits the 200 points deterministically into **70% Training (140 pts)**, **15% Validation (30 pts)**, and **15% Test (30 pts)**.
    - **Features:** The two input coordinates $(x_1, x_2)$.
    - **Label:** The ground-truth class (`0` or `1`).
    - **Training set:** Used to compute gradients and update weights.
    - **Validation set:** Monitored every epoch to detect overfitting; never updates weights.
    - **Test set:** Held completely untouched until training finishes, then evaluated once.

---

### Step 3: Understand the Neural Network Stack

In the **Neural Network Layers** slot, three purple statement blocks are stacked top-to-bottom:

1. **`Input Layer (2 neurons for x₁, x₂)`** (`ml_input_layer`) — One input neuron per 2D feature.
2. **`Hidden Layer: 4 neurons, activation: ReLU`** (`ml_hidden_layer`) — Four intermediate pattern detectors using $\text{ReLU}(z) = \max(0, z)$, which introduces non-linearity so the network can bend its decision boundary.
3. **`Output Layer: 1 neuron, activation: Sigmoid (Probability)`** (`ml_output_layer`) — Produces a single probability $\hat{y} \in (0, 1)$ via $\sigma(z) = \frac{1}{1 + e^{-z}}$. Values $\ge 0.5$ predict Class 1; values $< 0.5$ predict Class 0.

This forms a **2–4–1** Multi-Layer Perceptron with $(2 \times 4 + 4) + (4 \times 1 + 1) = 17$ learnable parameters (12 weights + 5 biases).

---

### Step 4: Understand the Training Configuration

In the **Training Parameters** slot:

- **`Train Model: learning rate 0.5 epochs 100`** (`ml_training_simple`):
  - **Learning Rate ($\eta = 0.5$):** Step size for batch gradient descent. Too small learns slowly; too large overshoots.
  - **Epochs (`100`):** Number of complete passes through the 140 training points.
- **Progressive Disclosure (`VisualBuilderSettingsPanel.svelte`):**
  - Advanced settings are collapsed by default under **Advanced Settings (Seed, Weight Initialisation, Loss Function)** with safe defaults:
    - **Loss Function:** `Binary Cross-Entropy` (`binary-cross-entropy`)
    - **Weight Initialisation:** `Xavier / Glorot` (`xavier`)
    - **Random Seed:** `42` (ensures identical dataset, shuffle, and initial weights on every run)
  - On the root `ml_pipeline` block, **`Evaluate on Test Split`** is checked (`TRUE`).

---

### Step 5: Validate and Execute

1. Notice the green **Validation Status** banner (`VisualBuilderValidationAlert.svelte`) confirming the pipeline is valid. (If you disconnect the dataset or change the output layer to an invalid setup, it immediately displays a plain-language error and disables **Run Pipeline**.)
2. Click **Run Pipeline** in the top-right header (`VisualBuilderView.svelte:102–112`).
3. Internally:
   - `BlocklyWorkspaceService.compile()` reads the live Blockly blocks into a `WorkflowConfig` object.
   - `validateWorkflow()` verifies dimensions, bounds, and required slots.
   - `executeWorkflow()` generates and splits the dataset, initialises weights, evaluates Epoch 0, runs 100 epochs of real batch gradient descent (yielding to the browser every 4 epochs so the blue progress bar updates smoothly), evaluates the isolated test set, and computes a $28 \times 28$ decision boundary grid.

---

### Step 6: Interpret All 5 Results Tabs (`VisualBuilderResultsPanel.svelte`)

Once training finishes, the **Workflow Execution Complete** panel renders five tabs:

| Tab Name                 | What You See                                                                                                                                                                                          | How to Explain It                                                                                                                               |
| ------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| **Summary**              | 4 KPI cards (`Final Training Loss`, `Train Accuracy`, `Validation Accuracy`, `Test Accuracy`), initial vs. final comparison, and dataset split counts.                                                | Lower loss = smaller prediction errors. Compare Train vs. Validation vs. Test accuracy to check whether the model generalised to unseen points. |
| **Decision Boundary**    | 2D SVG heatmap ($28 \times 28$ grid) coloured by predicted probability $\hat{y} \in [0, 1]$ with training/validation/test dots overlaid + Zoom In/Out/Reset controls.                                 | Shows the actual non-linear boundary learned by the network's forward pass—not a hard-coded XOR rule.                                           |
| **Learning Curves**      | Two dual-series SVG line charts: **Loss vs. Epoch** (Train & Val) and **Accuracy vs. Epoch** (Train & Val).                                                                                           | Watch loss drop steeply as weights align, and verify Validation tracks Training without diverging upward (which would signal overfitting).      |
| **Predictions (N)**      | Filterable table (`All`, `Correct`, `Misclassified`) of every **unseen Test Set** sample showing `(x₁, x₂)`, actual label, predicted probability, predicted class, sample loss, and pass/fail status. | Lets learners inspect individual mistakes near quadrant borders rather than trusting a single headline accuracy number.                         |
| **Network Architecture** | Layer-by-layer summary of neuron counts, activation functions, and final learned parameter counts/values.                                                                                             | Connects the visual blocks back to the concrete mathematical structure that produced the predictions.                                           |

---

### Step 7: Five Practical Classroom Experiments

| #     | What to Change                                                                                                               | Why Change It                                                           | What to Predict                                                                                                          | What to Observe & What It Teaches                                                                                                              |
| ----- | ---------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| **1** | **Remove the Hidden Layer** (or reduce hidden neurons from `4` to `1`)                                                       | Test Minsky & Papert's classic perceptron limitation.                   | Validation warning appears if no hidden layer; accuracy will stall well below 100%.                                      | The decision boundary becomes a single straight cut. Teaches why hidden layers are essential for non-linear patterns.                          |
| **2** | **Change Hidden Activation** from `ReLU` to `Linear`                                                                         | Isolate the role of non-linearity vs. layer depth.                      | Even with 4 hidden neurons, a stack of linear layers collapses into one linear boundary.                                 | Decision boundary remains straight; accuracy stalls. Teaches why activation functions must be non-linear.                                      |
| **3** | **Increase Learning Rate** from `0.5` to `2.0` (or lower to `0.02`)                                                          | Explore step-size trade-offs in gradient descent.                       | `0.02` will decrease loss slowly over 100 epochs; `2.0` may oscillate or overshoot depending on seed/architecture.       | Inspect the **Learning Curves** tab to see smooth vs. jagged or under-trained trajectories.                                                    |
| **4** | **Swap Dataset** to `Concentric Circles` or `Two Spirals` and add a **2nd Hidden Layer** (e.g., 6–8 neurons, 250–400 epochs) | Observe how harder geometry requires greater representational capacity. | Circles needs a closed ring boundary; Spirals is much harder and may not converge without deeper layers and more epochs. | Demonstrates that architecture must match data complexity—and that neural networks do not magically solve every problem with default settings. |
| **5** | **Increase Dataset Noise** from `0.15` to `0.60` (and inspect **Predictions**)                                               | Simulate messy real-world measurements.                                 | Quadrant clusters overlap; even a good model cannot reach 100% test accuracy.                                            | Teaches Bayes error / irreducible noise and why **Validation** and **Test** accuracy matter more than memorising noisy training dots.          |

> **Pedagogical honesty:** Never promise that an arbitrary seed/hyperparameter combination will always reach 100% accuracy—ReLU networks can occasionally experience dead neurons on certain seeds, and Two Spirals is intentionally difficult for plain batch gradient descent.
