# 10 — Glossary & Pre-Meeting Learning Roadmap

> Plain-language + mathematical glossary of every core concept in AI Playground, followed by a focused study sequence to master before meeting Dr. Anton Ragni.

---

## 1. Core Technical & Machine Learning Glossary

| Term                                 | Beginner Explanation                                                                                | Mathematical / Engineering Definition in AI Playground                                                                                      |
| ------------------------------------ | --------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| **Feature ($x_1, x_2$)**             | An input clue or measurement fed into a model.                                                      | 2D numeric tuple `[number, number]` in `DataPoint.features` (`dataset-types.ts`).                                                           |
| **Label ($y$)**                      | The correct answer or category for a supervised example.                                            | Binary integer `0` or `1` in `DataPoint.label`.                                                                                             |
| **Weight ($w\_{ji}$)**               | How strongly one input or neuron influences the next neuron.                                        | Scalar in `weights[l][j][i]` connecting neuron $i$ in layer $l$ to neuron $j$ in layer $l+1$.                                               |
| **Bias ($b_j$)**                     | A neuron's built-in offset that shifts how easily it activates.                                     | Scalar added before activation: $z_j = \sum_i w_{ji} a_i + b_j$.                                                                            |
| **Weighted Sum ($z$)**               | The raw combined score before squashing or thresholding.                                            | Pre-activation $z^{[l]} = W^{[l-1]} a^{[l-1]} + b^{[l-1]}$ (`forward-pass.ts:153–176`).                                                     |
| **Activation Function ($g$)**        | A rule turning $z$ into a neuron's output $a$; non-linear activations let networks bend boundaries. | `relu` ($\max(0,z)$), `sigmoid` ($\frac{1}{1+e^{-z}}$), `linear` ($z$) (`activations.ts`).                                                  |
| **Forward Propagation**              | Computing predictions layer by layer from inputs to output.                                         | `computeForwardPass(state)` emitting `layerOutputs`, `layerWeightedSums`, and `steps`.                                                      |
| **Loss Function ($L$)**              | A score measuring how wrong the model's predictions are (lower is better).                          | **BCE:** $-[y\ln p + (1-y)\ln(1-p)]$; **MSE:** $\frac{1}{2}(p-y)^2$ (`loss-functions.ts`).                                                  |
| **Gradient ($\nabla\_\theta J$)**    | The slope showing which direction and how strongly each weight affects loss.                        | Partial derivatives $\partial J/\partial W$ and $\partial J/\partial b$ averaged over the training batch.                                   |
| **Backpropagation**                  | Working backward from the output error to compute every weight's gradient using the chain rule.     | `computeSampleGradients` / `computeBatchGradients` (`backpropagation.ts`).                                                                  |
| **Finite-Difference Gradient Check** | Independently checking analytical backprop by nudging each parameter by $\pm\varepsilon$.           | $(J(\theta+\varepsilon) - J(\theta-\varepsilon))/(2\varepsilon)$ with $\varepsilon=10^{-5}$, `relError < 1e-4` (`backpropagation.test.ts`). |
| **Batch Gradient Descent**           | Updating weights downhill using the average gradient of all training samples.                       | $w \leftarrow w - \eta \cdot \text{clip}(\partial J/\partial w, -15, 15)$ (`gradient-descent.ts`).                                          |
| **Learning Rate ($\eta$)**           | Step size for each gradient descent update.                                                         | Positive scalar (`0.01–2.0` in blocks). Too small = slow; too large = overshooting.                                                         |
| **Epoch**                            | One complete pass through the entire training set.                                                  | One call to `stepEpoch()` (`training-engine.ts:37`).                                                                                        |
| **Xavier / He Initialisation**       | Smart random starting weights scaled by layer size to break symmetry and keep signals stable.       | Xavier: $\sigma=\sqrt{2/(n_{\text{in}}+n_{\text{out}})}$; He: $\sigma=\sqrt{2/n_{\text{in}}}$ (`parameter-init.ts`).                        |
| **Train / Validation / Test Split**  | Study guide / practice quiz / unseen final exam.                                                    | Disjoint Fisher-Yates partitions (`dataset-splitting.ts`); only Train updates weights.                                                      |
| **Overfitting**                      | Memorising training noise instead of generalising to unseen data.                                   | Diagnosed when `trainLoss` drops while `valLoss` stalls or rises.                                                                           |
| **Decision Boundary**                | The 2D map showing which class the trained model predicts across space.                             | $28 \times 28$ grid evaluated via `computeDecisionBoundaryGrid()` (`training-engine.ts:126–162`).                                           |
| **AST (Typed Workflow Config)**      | A structured data tree representing a visual program without raw executable code.                   | `WorkflowConfig` compiled by `compileWorkflow()` (`workflow-compiler.ts`).                                                                  |
| **Svelte 5 Runes**                   | Compiler primitives (`$state`, `$derived`, `$effect`, `$props`) for fine-grained reactivity.        | Used in `src/lib/stores/*.svelte.ts` and feature state classes.                                                                             |

---

## 2. Recommended Study Roadmap Before the Meeting

Follow this order (total ~3–4 hours of focused preparation):

1. **Stage 1 — Product & Live Demo Mastery (30 min):**
   - Read [00-EXECUTIVE-OVERVIEW.md](./00-EXECUTIVE-OVERVIEW.md) and [01-PRODUCT-AND-USER-GUIDE.md](./01-PRODUCT-AND-USER-GUIDE.md).
   - Run `npm run dev` and rehearse the 3-minute live demo: Dashboard → Module 1 (step forward) → Module 3 (train XOR live) → Track 2 Visual Builder (**Run Pipeline** → inspect all 5 result tabs → break XOR by setting hidden neurons to `1`).
2. **Stage 2 — Mathematical Core Mastery (60–90 min):**
   - Study [04-DATASET-AND-NEURAL-NETWORK-ENGINES.md](./04-DATASET-AND-NEURAL-NETWORK-ENGINES.md) and [05-TRAINING-AND-BACKPROPAGATION.md](./05-TRAINING-AND-BACKPROPAGATION.md).
   - Practice deriving on paper: (a) a single neuron forward pass, (b) why Sigmoid + BCE simplifies to $\delta^{[L]} = a - y$, (c) the hidden-layer chain rule $\delta^{[l]} = (W^{[l]T}\delta^{[l+1]}) \odot g'(z^{[l]})$, and (d) how two-sided finite differences verify backprop.
3. **Stage 3 — Compiler & Software Architecture Mastery (45 min):**
   - Study [02-SOFTWARE-ARCHITECTURE.md](./02-SOFTWARE-ARCHITECTURE.md) and [03-BLOCKLY-AND-WORKFLOW-ENGINE.md](./03-BLOCKLY-AND-WORKFLOW-ENGINE.md).
   - Open `workflow-compiler.ts`, `workflow-validator.ts`, and `workflow-executor.ts` side by side so you can explain the exact Blockly → AST → Validation → Execution chain without notes.
4. **Stage 4 — Research Framing, Honest Limits & Q&A Rehearsal (60 min):**
   - Study [07-EDUCATIONAL-DESIGN-AND-RESEARCH.md](./07-EDUCATIONAL-DESIGN-AND-RESEARCH.md), [08-DR-RAGNI-MEETING-PREPARATION.md](./08-DR-RAGNI-MEETING-PREPARATION.md), and [11-IMPLEMENTATION-VERIFICATION-AND-EVIDENCE.md](./11-IMPLEMENTATION-VERIFICATION-AND-EVIDENCE.md).
   - Rehearse answering the 10 hardest questions aloud—especially on AI-assisted development transparency, finite-difference verification, data-leakage prevention, and why empirical student evaluation is the next step.
