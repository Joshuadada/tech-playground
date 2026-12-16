# 08 — Meeting Preparation Handbook: Dr. Anton Ragni

> Practical preparation guide for discussing, demonstrating, and defending AI Playground with Dr. Anton Ragni (University of Sheffield) or another experienced ML/CS researcher.

---

## 1. Credible, Natural Project Pitches

### 30-Second Introduction

> "AI Playground is a browser-based educational platform I built to help beginners—roughly ages 13 to 18 or early undergraduates—understand how neural networks actually compute and learn. Instead of jumping straight into Python or showing canned animations, it combines five short guided interactive modules with a Blockly visual builder backed by a pure TypeScript neural network and backpropagation engine running locally in the browser."

### 1-Minute Introduction

> "When beginners try to learn neural networks, they usually hit one of two walls: either conceptual articles that stay too abstract, or Python notebooks where syntax and library setup get in the way of understanding the core math. I built AI Playground to sit in between. It has two tracks: Track 1 is five guided modules covering single neurons, 2D datasets and train/val/test splits, loss and gradient descent, hidden layers, and full pipelines. Track 2 is a Blockly workspace where learners snap together datasets, neural layers, and training settings to train real models—like a 2–4–1 network on XOR—and inspect live loss curves, decision boundaries, and unseen test predictions. Everything runs client-side with zero external APIs, and the analytical backpropagation is verified against finite-difference numerical gradients."

### 3-Minute Project Explanation (Demo + Architecture)

1. **Motivation (30s):** Explain the gap between opaque demos and code-heavy notebooks; emphasise deterministic, zero-setup, privacy-preserving browser execution.
2. **Product Walk (60s):** Show Dashboard → Track 1 (5 tabbed modules: `Learn` / `Try It` / `Quick Check`) → Track 2 (Blockly starter XOR workflow → click **Run Pipeline** → inspect Summary, Decision Boundary, Learning Curves, and unseen Test Predictions).
3. **Engineering Core (60s):** Explain the strict separation between Svelte 5 UI and pure TypeScript engines (`src/lib/engines/`), and highlight the **typed AST workflow compiler** (no `eval()`), **analytical backpropagation + finite-difference tests**, and **strict train/val/test isolation**.
4. **Honest Framing & AI-Assisted Development (30s):** Explain transparently that you used AI-assisted development tools (including Google Antigravity) to accelerate implementation, while owning the architectural decisions, milestone scoping, mathematical verification, browser audits, and testing—and that the platform is currently an engineering prototype ready for empirical student evaluation.

### 5-Minute Technical Explanation

Walk through the 4 layers in order:

1. **Frontend & State:** Svelte 5 runes (`$state`, `$derived`, `$effect`), fixed two-track shell, `SafeStorageService` with schema versioning and corrupt-JSON recovery.
2. **Blockly & Safe Compiler:** Lazy-loaded `blockly` v13 (`756 kB` chunk loaded only on Track 2), 12 typed custom blocks, `compileWorkflow()` → `WorkflowConfig` AST → `validateWorkflow()` → `executeWorkflow()` with cooperative `setTimeout(0)` yielding and cancellation.
3. **Mathematical Engines:** Mulberry32 seeded PRNG + Box-Muller Gaussian noise; 4 synthetic 2D datasets; Fisher-Yates disjoint splitting; forward pass recording `ForwardPassStep[]`; Xavier/He initialisation; BCE (with $\varepsilon=10^{-15}$ clamping) & MSE; analytical chain-rule backprop with Sigmoid+BCE simplification ($\delta^{[L]} = a - y$); batch GD with component-wise clipping ($\pm 15$).
4. **Verification & Known Limits:** 160 Vitest tests (including 5 finite-difference gradient checks with relative error $< 10^{-4}$), 9 Playwright E2E tests, strict TS + ESLint; honest acknowledgment of current limits (main-thread execution, 2D binary classification only, batch GD only, no student evaluation yet).

---

## 2. 30+ Likely Technical & Research Questions (with Grounded Answers)

### A. Product Motivation & Educational Problem

1. **What specific problem does AI Playground solve?**
   - _Testing:_ Problem clarity vs. hype.
   - _Answer:_ Bridges the gap between abstract conceptual AI literacy and code-heavy Python frameworks by letting beginners manipulate genuine neural network math (weights, splits, activations, learning rates) visually with immediate geometric feedback.
   - _Acknowledge:_ Empirical learning gains have not yet been tested with students.

2. **How is this different from TensorFlow Playground?**
   - _Testing:_ Awareness of prior art.
   - _Answer:_ TensorFlow Playground is an open-ended sandbox with no guided curriculum or block-based pipeline composition. AI Playground pairs a structured 5-module curriculum (`Learn → Try It → Quick Check`) with a Blockly pipeline builder that makes data splitting, test-set isolation, and workflow validation explicit.
   - _Acknowledge:_ TensorFlow Playground supports richer feature engineering ($x_1^2, \sin(x_1)$), regularisation (L1/L2), and faster WebGL/canvas rendering.

3. **Why choose XOR as the central starter demonstration?**
   - _Testing:_ ML fundamentals & pedagogical reasoning.
   - _Answer:_ XOR is the simplest non-linearly separable 2D problem (historically central since Minsky & Papert, 1969). A single neuron fails (~50%), making the necessity of hidden layers and non-linear activations visually unmistakable on a 2D decision boundary (`dataset-generators.ts:157–189`, `starter-workflows.ts`).

4. **How did you use AI tools during development, and what did you own?**
   - _Testing:_ Academic integrity and genuine understanding.
   - _Answer:_ I used AI-assisted coding tools (including Google Antigravity) to accelerate boilerplate and iterative implementation across structured milestones, while directing architecture, enforcing pure engine boundaries, auditing the backpropagation math and gradient checks, fixing UX flow bugs, and verifying everything via unit/E2E tests and manual browser inspection.

5. **Why keep this 100% client-side with no backend or LLM tutor?**
   - _Testing:_ Architectural restraint and privacy awareness.
   - _Answer:_ Secondary schools have strict safeguarding, privacy, and firewall constraints. Client-side execution means zero student PII collection, zero API costs, instant offline-capable determinism, and no risk of LLM hallucinations giving wrong math explanations.

### B. Visual Programming & Blockly Architecture

6. **Why Blockly instead of Scratch or a node-graph editor (like Rete/React Flow)?**
   - _Testing:_ Tool selection rationale.
   - _Answer:_ Blockly is a lightweight, embeddable library designed for custom domain-specific block languages with built-in typed connection checks (`Dataset`, `Layer`, `TrainingConfig`), JSON serialisation, and zero Scratch sprite/stage baggage. Compared to freeform node graphs, vertical statement stacking maps naturally onto sequential neural network layers.
   - _Acknowledge:_ Node-graph editors can represent branching/skip connections (e.g., ResNets) better if the curriculum later expands beyond sequential MLPs.

7. **How is Blockly loaded so it doesn't slow down the whole app?**
   - _Testing:_ Performance engineering.
   - _Answer:_ `BlocklyWorkspaceService.mount()` (`blockly-service.ts:138`) dynamically imports `blockly` (`await import('blockly')`) only when Track 2 opens. Vite splits it into a separate `756 kB` (`205 kB` gzip) chunk so Dashboard and Guided Learning never download it.

8. **How do you prevent Blockly memory leaks or duplicate block registrations in Svelte?**
   - _Testing:_ Frontend lifecycle discipline.
   - _Answer:_ `blocks/index.ts:17–34` guards `defineBlocksWithJsonArray` with a module-level `registered` boolean. `BlocklyWorkspace.svelte:37–42` calls `service.dispose()` in `onDestroy`, which disconnects `ResizeObserver`, removes the change listener, and calls `workspace.dispose()` (`blockly-service.ts:305–323`).

9. **What happens when a learner tries to connect incompatible blocks?**
   - _Testing:_ Type safety in visual UI.
   - _Answer:_ Two layers of defence: (1) Blockly's typed connection checks (`'Dataset'`, `'Layer'`, `'TrainingConfig'`) physically reject mismatched snaps on the canvas; (2) semantic mistakes (e.g., missing output layer, XOR without hidden layer, invalid epoch count) are caught by `validateWorkflow()` (`workflow-validator.ts`) and displayed with plain-language explanations in `VisualBuilderValidationAlert.svelte`.

10. **Are there any unused blocks in the Blockly toolbox?**
    - _Testing:_ Codebase honesty.
    - _Answer:_ Yes—`DEFAULT_AI_TOOLBOX` (`blockly-service.ts:90–103`) still lists a `Control & Logic` category with `controls_if` and `logic_compare` from Milestone 1. Because `ml_pipeline` enforces typed connections, they cannot attach to a pipeline and are ignored by the compiler. Removing or wiring them is an identified cleanup item.

### C. Workflow Compiler & Security

11. **How does a Blockly workspace become an executable ML workflow?**
    - _Answer:_ `BlocklyWorkspaceService.compile()` passes the workspace to `compileWorkflow()` (`workflow-compiler.ts:272`), which locates the root `ml_pipeline` block, reads its `DATASET`, `NETWORK` (traversing `getNextBlock()` down the layer stack), and `TRAINING` slots into a plain typed `WorkflowConfig` object, validates it via `validateWorkflow()`, and passes it to `executeWorkflow()`.

12. **Why build a custom workflow compiler instead of using Blockly's JavaScript generator?**
    - _Answer:_ Generating JS strings and running `eval()` or `new Function()` creates code-injection risks, produces unhelpful JS stack traces for beginners, and tightly couples execution to Blockly. Compiling to a typed `WorkflowConfig` AST eliminates arbitrary code execution, enables clean domain validation, and lets the compiler and executor be unit-tested in Node.js without a browser DOM.

13. **How do you guarantee no arbitrary code execution occurs?**
    - _Answer:_ `workflow-compiler.ts` only reads whitelisted block `type` strings (`switch` statements) and converts fields to bounded numbers/enums. No `eval`, `new Function`, or dynamic script injection exists anywhere in the workflow pipeline.

14. **How do progressive-disclosure Advanced Settings stay in sync with Blockly?**
    - _Answer:_ `VisualBuilderState` (`visual-builder-state.svelte.ts:72–137`) checks `hasExplicitAdvancedTrainingBlock()`. If the learner uses `ml_training_simple`, panel overrides apply cleanly; if they drop in `ml_training_config`, Blockly fields take precedence and edits in the panel write back via `updateAdvancedTrainingBlockFields()`.

### D. Neural Network Mathematics & Backpropagation

15. **How does forward propagation work internally?**
    - _Answer:_ `computeForwardPass()` (`forward-pass.ts:65–218`) iterates layers $1 \dots L$, computing $z_j^{[l]} = \sum_i w_{ji}^{[l-1]} a_i^{[l-1]} + b_j^{[l-1]}$ and $a_j^{[l]} = g^{[l]}(z_j^{[l]})$, while recording every `ProductTerm` and `ForwardPassStep` for step-by-step UI inspection.

16. **How does your engine compute gradients during backpropagation?**
    - _Answer:_ Analytically via the chain rule in `computeSampleGradients()` (`backpropagation.ts:50–144`): output error $\delta^{[L]}$, backward recursion $\delta_i^{[l]} = (\sum_j w_{ji}^{[l]} \delta_j^{[l+1]}) g'(z_i^{[l]})$, parameter gradients $\partial L/\partial w_{ji}^{[l]} = \delta_j^{[l+1]} a_i^{[l]}$ and $\partial L/\partial b_j^{[l]} = \delta_j^{[l+1]}$, then averaged across the full training batch in `computeBatchGradients()`.

17. **How do you know your backpropagation implementation is actually correct?**
    - _Answer:_ `backpropagation.test.ts:70–237` runs two-sided finite-difference numerical gradient checking ($g_{\text{num}} = (J(\theta+\varepsilon) - J(\theta-\varepsilon))/(2\varepsilon)$ with $\varepsilon = 10^{-5}$) and asserts relative error $< 10^{-4}$ for every weight and bias across 5 architectures: single-layer logistic, Sigmoid MLP, MSE linear-output MLP, ReLU MLP, and 2-hidden-layer deep MLP.

18. **Why does Sigmoid + Binary Cross-Entropy simplify to $\delta^{[L]} = a - y$?**
    - _Answer:_ $\frac{\partial L_{\text{BCE}}}{\partial a} = \frac{a - y}{a(1-a)}$ and $\frac{\partial a}{\partial z} = a(1-a)$; multiplying them cancels $a(1-a)$, yielding $a - y$ (`backpropagation.ts:78–81`). This also avoids dividing by near-zero values when $a \approx 0$ or $1$.

19. **What happens if someone chooses BCE with a Linear or ReLU output layer?**
    - _Testing:_ Edge-case awareness.
    - _Answer:_ `validateWorkflow()` warns that Sigmoid is strongly recommended for binary classification (`workflow-validator.ts:150–154`). In `backpropagation.ts:82–87`, the `else` branch falls back to `(a - y) * f'(z)`, which is exact for MSE rather than BCE+non-sigmoid—an edge case we should acknowledge and could either block in validation or implement explicitly.

20. **What numerical safeguards are implemented?**
    - _Answer:_ Sigmoid clamps $z \in [-45, 45]$ (`activations.ts:44–45`); BCE clamps $p \in [10^{-15}, 1 - 10^{-15}]$ (`loss-functions.ts:15, 29`); Box-Muller avoids `Math.log(0)` (`prng.ts:43`); `applyGradientDescent` applies component-wise gradient clipping to `[-15.0, +15.0]` and guards against non-finite updates (`gradient-descent.ts:14, 49–58`).

21. **Is your gradient clipping global L2 norm clipping or component-wise?**
    - _Answer:_ Component-wise clipping to `[-15.0, +15.0]` per weight and bias gradient (`gradient-descent.ts:53–54, 69–70`). Global norm clipping preserves gradient direction whereas component-wise clipping can slightly rotate the step vector—acceptable for small 2D educational networks, and explicitly documented after our Milestone 3B audit (`903d64e`).

22. **Why did you implement Batch Gradient Descent instead of SGD or Adam?**
    - _Answer:_ Pedagogical clarity and determinism. With 20–600 2D points, full-batch GD produces smooth, predictable loss curves without mini-batch noise or momentum hyperparameters that distract beginners from the core rule $w \leftarrow w - \eta \nabla L$.
    - _Acknowledge:_ Plain batch GD converges slowly on harder benchmarks like Two Spirals compared to Adam/momentum.

### E. Datasets, Training, Evaluation & Overfitting

23. **How do you prevent data leakage between train, validation, and test sets?**
    - _Answer:_ `splitDataset()` (`dataset-splitting.ts`) produces strictly disjoint subsets via seeded Fisher-Yates shuffle. `stepEpoch()` only passes `trainData` to `computeBatchGradients()`; `valData` is evaluated read-only for monitoring; `testData` is never passed to `stepEpoch()` and is evaluated once strictly after training finishes (`workflow-executor.ts:206–210`). No dataset-wide normalisation is performed.

24. **How do you ensure deterministic reproducibility across runs?**
    - _Answer:_ Custom Mulberry32 PRNG (`prng.ts`) drives dataset generation, Fisher-Yates shuffling, and Xavier/He weight initialisation from the same integer seed. Identical workflow + seed produces bit-for-bit identical trajectories.

25. **How do you explain overfitting to a beginner using AI Playground?**
    - _Answer:_ Have them compare Train vs. Validation/Test accuracy in **Learning Curves** and **Summary**, especially when increasing noise or hidden neurons: when training loss keeps dropping while validation loss flattens or rises, the network is memorising training noise rather than learning the underlying pattern.

26. **Are your dataset splits stratified by class?**
    - _Testing:_ Statistical rigor.
    - _Answer:_ No—currently `splitDataset()` uses a uniform Fisher-Yates shuffle. On small sample counts (e.g., 20–40 points), class balance in the 15% test split can fluctuate slightly. Stratified splitting is a straightforward future improvement.

### F. Software Engineering, Performance, Accessibility & Research

27. **Why Svelte 5 instead of React?**
    - _Answer:_ Svelte 5 compiles reactive runes (`$state`, `$derived`) to minimal fine-grained DOM updates without a virtual DOM, keeping SVG scatter plots, live training curves, and decision boundary updates snappy with very few runtime dependencies (`package.json` has only 4 runtime deps).

28. **Does training run in a Web Worker? What happens on large configurations?**
    - _Answer:_ No Web Worker yet. `executeWorkflow()` yields cooperatively via `setTimeout(0)` every 4 epochs, and `TrainingLabStore` uses `setInterval`. This stays responsive for 2D educational networks ($\le 16$ neurons/layer), but very large networks or higher-resolution boundaries would benefit from a Web Worker.

29. **Why is routing state-based instead of URL-based?**
    - _Answer:_ Kept simple for an initial client-side SPA (`navigationStore.currentSection`). The trade-off is no browser Back/Forward history or deep-linkable URLs to specific modules—easy to add later via hash or History API sync.

30. **What evidence do you have that this platform improves student learning?**
    - _Answer:_ None yet—we have automated engineering verification (160 unit/component tests, 9 E2E tests), not empirical educational validation. That is exactly why a small ethics-approved pilot study (pre/post conceptual test + think-aloud task observation) would be the logical next research step.

31. **How would you evaluate AI Playground with students?**
    - _Answer:_ A small pilot ($N \approx 20\text{–}40$ GCSE/A-level or introductory CS students): 10-minute conceptual pre-test → 45-minute guided session (Modules 1–4 + Visual Builder XOR/Circle challenge) → identical post-test + SUS usability survey + brief debrief interviews.

32. **What would you improve first if given more research/development time?**
    - _Answer:_ (1) Run a small usability/learning pilot to let real learner misconceptions drive UX changes; (2) fix small technical rough edges (`'uniform'` init using true uniform sampling, removing unused `Control & Logic` toolbox blocks, URL hash sync, stratified splitting); (3) add interactive challenges (`ChallengesView`) with automated rubric feedback; (4) move heavy training/decision-grid computation to a Web Worker if larger architectures or mini-batch/Adam optimisers are added.

---

## 3. Technical Whiteboard Preparation

| Diagram                              | What to Draw                                                                                                                                                                                          | What to Say                                                                                                                                                            |
| ------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **1. System Architecture**           | 3 horizontal bands: **Svelte 5 UI** (Dashboard, Track 1 Modules, Track 2 Blockly) → **Rune Stores & SafeStorage** → **Pure TS Engines** (Workflow, Dataset, NN, Training).                            | "Zero ML math lives in Svelte components, and zero DOM imports exist in `src/lib/engines/`, so all math is independently testable in Node."                            |
| **2. Blockly → Execution Pipeline**  | `Blockly Canvas` → `compileWorkflow()` → `WorkflowConfig (JSON AST)` → `validateWorkflow()` → `executeWorkflow()` → `Results (5 Tabs)`.                                                               | "We never run `eval()`. Blocks compile into a typed JSON contract, get validated with student-friendly errors, then call the exact same pure engines used in Track 1." |
| **3. Simple 2–4–1 Network**          | 2 input circles ($x_1, x_2$) → 4 hidden ReLU circles → 1 output Sigmoid circle ($\hat{y}$). Label $W^{[0]}$ ($4 \times 2$), $W^{[1]}$ ($1 \times 4$).                                                 | "Each hidden neuron draws one linear crease; combining 4 creases lets the output neuron isolate opposite XOR quadrants."                                               |
| **4. Forward Propagation**           | Single neuron zoom-in: inputs $x_1, x_2$ multiplied by $w_1, w_2$, summed with $b$ into $z$, passed through $g(z)$ to output $a$.                                                                     | "Every neuron executes the exact same two-step formula: weighted sum plus bias, then non-linear activation."                                                           |
| **5. Backpropagation**               | Right-to-left arrows from Loss $L(\hat{y}, y)$ → $\delta^{[L]} = \hat{y} - y$ → multiply by $W^{[1]T}$ and $g'(z^{[1]})$ → $\delta^{[1]}$ → multiply by inputs $a^{[0]}$ for $\partial L/\partial W$. | "Backprop simply assigns credit for the error from output back to every weight via the chain rule, and we verify it with finite differences."                          |
| **6. Gradient Descent**              | U-shaped loss curve with a ball at $w_{\text{old}}$, tangent slope $\partial L/\partial w$, arrow stepping left by $-\eta \cdot \partial L/\partial w$ to $w_{\text{new}}$.                           | "Slope tells us which way is uphill; we step downhill scaled by learning rate $\eta$."                                                                                 |
| **7. Train / Val / Test Separation** | Full dataset → Mulberry32 Fisher-Yates shuffle → 3 boxes: **70% Train** (arrow into Backprop), **15% Val** (dashed arrow to Monitoring only), **15% Test** (locked box opened once after training).   | "Only Train touches gradients; Val watches for overfitting; Test acts as an unseen final exam."                                                                        |

---

## 4. 16 Honest Limitations, Risks & Open Questions

| #   | Category               | Limitation                                                                                         | Why It Matters                                                               | Current Status & Realistic Improvement                                                  |
| --- | ---------------------- | -------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| 1   | **Research**           | Zero empirical student evaluation                                                                  | Cannot claim proven learning gains yet.                                      | Ready for an ethics-approved pre/post pilot study.                                      |
| 2   | **Technical (Math)**   | `'uniform'` init currently calls `nextGaussian(0, 0.5)` (`parameter-init.ts:65, 75`)               | Label mismatch vs. true $\mathcal{U}(-a, a)$ distribution.                   | 2-line fix to use `rng.nextInRange(-limit, limit)`.                                     |
| 3   | **Technical (Math)**   | BCE + non-sigmoid output falls back to `(a - y) * f'(z)` (`backpropagation.ts:82–87`)              | Exact for MSE, not exact for BCE with linear/ReLU output.                    | Validator warns; enforce Sigmoid for BCE or implement exact derivative.                 |
| 4   | **Technical (Math)**   | Plain Batch Gradient Descent only (no SGD/Momentum/Adam)                                           | Slow or difficult convergence on Two Spirals.                                | Pedagogically clean now; optionally add Momentum/Adam as an advanced toggle later.      |
| 5   | **Technical (Data)**   | Uniform (non-stratified) train/val/test splitting                                                  | Small datasets can have uneven class ratios in test split.                   | Implement stratified Fisher-Yates splitting per class.                                  |
| 6   | **Technical (Scope)**  | 2D binary classification only (2 inputs, 1 output)                                                 | Cannot demonstrate multi-class softmax, regression, or image/text inputs.    | Intentional initial scope; softmax/multi-class is a clean extension.                    |
| 7   | **Technical (Perf)**   | Main-thread training (no Web Worker)                                                               | Very deep/large configs can cause brief UI jank between ticks.               | Cooperative `setTimeout(0)` works for current bounds; move to Web Worker if scaling up. |
| 8   | **Technical (Bundle)** | Blockly chunk is `756 kB` (`205 kB` gzip)                                                          | Triggers Vite chunk-size warning.                                            | Already lazy-loaded only on Track 2; acceptable trade-off for Blockly v13.              |
| 9   | **UX / Code Hygiene**  | Unused `Control & Logic` blocks in Blockly toolbox (`controls_if`, `logic_compare`)                | Learners could drag blocks onto canvas that cannot connect to `ml_pipeline`. | Remove from toolbox until control-flow blocks are supported.                            |
| 10  | **UX / Routing**       | No URL / History API synchronisation                                                               | Browser Back button and shareable module links don't work.                   | Sync `navigationStore` with URL hash (`#/module/1`, `#/builder`).                       |
| 11  | **UX / Cleanup**       | 6 unused Milestone 1 dashboard sub-components & hidden `ChallengesView` placeholder remain in repo | Minor maintenance clutter; `Challenges` not yet implemented.                 | Clean up dead files or implement real auto-graded challenges.                           |
| 12  | **UX / Mobile**        | Blockly workspace is desktop-first                                                                 | Dragging/editing blocks on small phone screens is cramped.                   | Acceptable for classroom laptops/tablets; add explicit mobile notice if needed.         |
| 13  | **Accessibility**      | No automated `axe-core` audit or screen-reader user testing yet                                    | Blockly's own SVG keyboard navigation has known limitations.                 | Add `@axe-core/playwright` to E2E suite and test with NVDA/VoiceOver.                   |
| 14  | **Testing**            | No code-coverage threshold configured (`vitest --coverage`)                                        | Cannot quote exact line/branch coverage percentages.                         | Add `@vitest/coverage-v8` script.                                                       |
| 15  | **Educational**        | No automated learner misconception analytics or adaptive hints                                     | Cannot see where students get stuck across sessions.                         | Add optional anonymised local event export for research pilots.                         |
| 16  | **Scalability**        | Single-browser `localStorage` only (no classroom export/import)                                    | Students switching lab computers lose saved progress.                        | Add privacy-safe JSON export/import of progress and Blockly pipelines.                  |
