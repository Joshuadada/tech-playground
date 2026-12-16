# 07 — Educational Design & Research Positioning

> Framing AI Playground as a defensible educational technology prototype and research vehicle—explicitly separating established educational principles from design hypotheses that still require empirical validation.

---

## 1. The Educational Problem

Introductory machine learning presents a well-known **conceptual–computational gap** for secondary-school learners (ages 13–18) and early-university beginners:

- **Black-box opacity:** High-level AI literacy tools (e.g., uploading images to a pre-trained classifier) show _that_ AI works, but hide _how_ weights, biases, activations, loss, and gradients produce predictions.
- **Syntax & infrastructure barrier:** Conventional code-first tutorials (Python, NumPy, PyTorch, Jupyter) impose heavy extraneous cognitive load (environment setup, array indexing, tensor broadcasting, syntax errors) before a learner understands what a single neuron or loss curve means.
- **Static representations of dynamic processes:** Textbooks present equations like $z = \sum w_i x_i + b$ and $\delta^{[l]} = (W^{[l]T}\delta^{[l+1]}) \odot g'(z^{[l]})$ statically, making it difficult for beginners to connect parameter updates to geometric changes in a decision boundary.

> **Epistemic boundary:** While cognitive load theory, constructivist learning, and block-based programming for novice CS education are well-established in educational research literature, **AI Playground's specific effectiveness in improving conceptual understanding of neural networks is currently a design hypothesis—not an empirically proven outcome.**

---

## 2. Measurable Learning Objectives Mapped to Implemented Features

| #       | Learning Objective (After completing the activity, a learner can…)                                                                                      | Supporting Implemented Feature(s)                                                                                                                                                                                 |
| ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **LO1** | Explain how a single neuron combines inputs, weights, bias, and an activation function to output a probability.                                         | **Module 1 (`Module1Neurons.svelte`)**: Plain-language bike-to-school analogy + interactive `NetworkSvgGraph` & `PropagationPlayer` step-by-step arithmetic + Quick Check.                                        |
| **LO2** | Distinguish features from labels, identify linear vs. non-linear 2D patterns, and explain why datasets are split into train, validation, and test sets. | **Module 2 (`Module2DataPatterns.svelte`)**: 4 synthetic benchmarks (`Linear`, `XOR`, `Circle`, `Spiral`), `DatasetScatterPlot`, `DatasetInspectionTable`, `DatasetSplitPanel`, Quick Check.                      |
| **LO3** | Interpret training vs. validation loss and accuracy curves, and explain how learning rate and epochs affect gradient descent.                           | **Module 3 (`Module3TrainingLoop.svelte`)**: Live `TrainingControlsPanel` (Step 1 Epoch / Start / Pause), `TrainingMetricsCharts`, `TrainingParameterDiffModal`, Quick Check.                                     |
| **LO4** | Explain why a single linear neuron fails on XOR and how hidden layers with non-linear activations (`ReLU`, `Sigmoid`) bend decision boundaries.         | **Module 4 (`Module4MultiLayer.svelte`)**: Architecture presets (`2–1 Perceptron` vs. `2–4–1 MLP`) + live `DecisionBoundaryCanvas` + `PredictionInspectionCard` + Quick Check.                                    |
| **LO5** | Assemble, validate, execute, and evaluate an end-to-end binary classification pipeline, and predict the effect of changing one hyperparameter or layer. | **Module 5 (`Module5Pipelines.svelte`)** → **Track 2 (`VisualBuilderView.svelte`)**: 12 typed Blockly blocks, live semantic validator, 5-tab `VisualBuilderResultsPanel` (including unseen Test Set predictions). |

---

## 3. Pedagogical Design Rationale

1. **Two-Track Progressive Scaffolding:** Separating **Track 1 (Guided Learning)** from **Track 2 (Visual AI Builder)** prevents novices from being overwhelmed by an open-ended block canvas on minute one, while letting more confident learners jump straight into visual experimentation.
2. **Progressive Disclosure of Complexity:** Inside Track 1, each module splits reading (`1. Learn`), hands-on simulation (`2. Try It`), and self-testing (`3. Quick Check`) into focused tabs. Inside Track 2, `ml_training_simple` exposes only `learning rate` and `epochs`, while `Seed`, `Weight Initialisation`, and `Loss Function` live inside a collapsed **Advanced Settings** disclosure (`VisualBuilderSettingsPanel.svelte`).
3. **Authentic Computation Over Fake Animations:** Every displayed weight, gradient, loss curve, and decision boundary is mathematically genuine, ensuring learners can discover real failure modes (e.g., linear hidden layers failing on XOR, high learning rates oscillating, noisy datasets capping accuracy).
4. **Constructive Semantic Validation:** Instead of cryptic runtime exceptions, `workflow-validator.ts` gives domain-specific explanations (e.g., why 2D datasets require 2 input neurons, or warning why XOR without hidden layers cannot converge).

---

## 4. Proposed Empirical Evaluation Strategy (Not Yet Conducted)

To evaluate AI Playground rigorously in an academic setting (e.g., an ethics-approved pilot with secondary-school or first-year undergraduate learners, $N \approx 20\text{–}40$):

1. **Pre-Test / Post-Test Conceptual Assessment:** Short instrument (8–10 diagnostic multiple-choice + short-explanation items) measuring conceptual grasp of weights/bias, non-linearity (XOR), train/val/test separation, and loss-curve interpretation before and immediately after a 45–60 minute session.
2. **Task-Based Behavioural Observation:** Structured tasks (e.g., _"Modify the starter XOR pipeline so it fails, explain why, then fix it for Concentric Circles"_) recording task completion rate, time on task, validation errors encountered, and parameter changes made (using anonymised local interaction logs only if ethically approved).
3. **Usability & Cognitive Load Measures:** System Usability Scale (SUS) or NASA-TLX / Paas cognitive load rating + brief semi-structured debrief interviews identifying confusing terminology or UI friction.
4. **Optional Delayed Retention Check (1–2 weeks later):** Brief follow-up quiz to test whether conceptual gains persist beyond immediate exposure.

---

## 5. Defensible Research Contribution Framing

AI Playground should **not** be pitched as claiming proven learning gains or unprecedented novelty without a formal literature review comparing it to existing tools (such as TensorFlow Playground, Machine Learning for Kids, Scratch ML extensions, or Teachable Machine).

A **credible, defensible research framing** is:

- **Artefact / Systems Contribution:** A lightweight, privacy-preserving, browser-native architecture that bridges _typed block-based pipeline construction_ (safe AST compilation without `eval()`) with _transparent, analytically verified neural-network training_ and _two-track guided scaffolding_.
- **Research Opportunity:** Provides a clean, deterministic, zero-deployment experimental testbed for studying how visual pipeline manipulation and immediate decision-boundary feedback affect novice mental models of neural network training, overfitting, and non-linearity.
