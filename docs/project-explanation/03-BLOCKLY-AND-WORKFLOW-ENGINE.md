# 03 — Blockly Integration & Safe Workflow Engine

> Complete technical explanation of how AI Playground integrates **Google Blockly v13**, defines 12 custom educational AI blocks, compiles workspaces into a typed AST without `eval()`, validates ML semantics, and executes real training pipelines.

---

## 1. Why Blockly & How It Is Loaded

**Google Blockly** (`blockly@^13.5.0`) is a client-side visual programming library that renders typed, snap-together SVG blocks. In AI Playground, Blockly provides:

- **Syntax-error prevention:** Typed connection checks (`'Dataset'`, `'Layer'`, `'TrainingConfig'`) prevent learners from snapping a dataset block into a layer stack.
- **Constrained pedagogy:** Learners manipulate meaningful ML concepts (dataset, hidden layers, activation, learning rate, epochs) rather than raw JavaScript/Python syntax.

### Lazy Loading & Browser Safety (`src/lib/features/builder/blockly-service.ts`)

Blockly (~756 kB minified, ~205 kB gzipped) is **never statically imported** at the top of `App.svelte` or `blockly-service.ts`. Instead:

- `BlocklyWorkspaceService.mount()` (line 138) executes `const Blockly = await import('blockly')` dynamically only when the learner opens the **Visual AI Builder**.
- Vite automatically code-splits Blockly into its own chunk (`dist/assets/blockly-*.js`), keeping Dashboard and Guided Learning loads fast.
- `isBrowserEnvironment()` (lines 117–119) checks `typeof window !== 'undefined' && typeof document !== 'undefined'` before touching the DOM, so importing `blockly-service.ts` in Node.js unit tests never crashes.

### Workspace Lifecycle (`BlocklyWorkspace.svelte` & `blockly-service.ts`)

1. **Mount (`onMount`, `BlocklyWorkspace.svelte:21–35`):** Instantiates `BlocklyWorkspaceService`, dynamically imports `blockly`, calls `registerAIBlocks(Blockly)` (guarded by a module-level `let registered = false` flag in `blocks/index.ts:17–34` to prevent duplicate registration across remounts), and calls `Blockly.inject(container, { toolbox: DEFAULT_AI_TOOLBOX, renderer: 'geras', grid, zoom, trashcan: true, sounds: false })`.
2. **Event Filtering (`blockly-service.ts:170–184`):** Attaches a change listener that fires `onChange()` _only_ for semantic edits (`BLOCK_CHANGE`, `BLOCK_CREATE`, `BLOCK_DELETE`, `BLOCK_MOVE`), ignoring noisy viewport pan/zoom/flyout events.
3. **Responsive Resizing (`blockly-service.ts:187–192`):** A `ResizeObserver` watches the canvas container and invokes `Blockly.svgResize(workspace)` automatically when the viewport or sidebar changes.
4. **Starter Workflow Loading (`VisualBuilderView.svelte:21–25`):** Immediately after mount, `builderState.loadStarter()` deserialises `STARTER_XOR_WORKFLOW_STATE` via `Blockly.serialization.workspaces.load(state, workspace)`.
5. **Clean Disposal (`onDestroy`, `BlocklyWorkspace.svelte:37–42` & `blockly-service.ts:305–323`):** Disconnects the `ResizeObserver`, removes the change listener, calls `workspace.dispose()`, and nulls references to prevent memory leaks.

---

## 2. Custom Educational AI Block Catalog (12 Blocks)

All 12 custom blocks are registered via `Blockly.common.defineBlocksWithJsonArray(ALL_AI_BLOCK_DEFINITIONS)` (`src/lib/features/builder/blocks/index.ts`).

| Category (Colour)                     | Block Type           | Connection Rules                                                                                                                                                            | Fields & Ranges                                                                                                                   | Consumed Downstream By                                                                                                                       |
| ------------------------------------- | -------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| **Pipelines & Workflows** (`#2563eb`) | `ml_pipeline`        | Root container. Inputs: `DATASET` (`input_value`, check `'Dataset'`), `NETWORK` (`input_statement`, check `'Layer'`), `TRAINING` (`input_value`, check `'TrainingConfig'`). | `PIPELINE_NAME` (text, default `'XOR Classifier'`), `EVALUATE_TEST` (checkbox, default `true`)                                    | `compileWorkflow()` (`workflow-compiler.ts:272–316`)                                                                                         |
| **Inputs & Data** (`#0284c7`)         | `ml_dataset_select`  | `output: 'Dataset'`                                                                                                                                                         | `DATASET_ID` (dropdown: 4 datasets), `SAMPLE_COUNT` (20–600, step 10), `NOISE` (0–0.8, step 0.05), `TRAIN_SPLIT` (40–90%, step 5) | `compileDatasetBlock()`                                                                                                                      |
| **Inputs & Data**                     | `ml_dataset_xor`     | `output: 'Dataset'`                                                                                                                                                         | `SAMPLE_COUNT` (default 200), `NOISE` (default 0.15)                                                                              | `compileDatasetBlock()` → `datasetId: 'xor'`                                                                                                 |
| **Inputs & Data**                     | `ml_dataset_linear`  | `output: 'Dataset'`                                                                                                                                                         | `SAMPLE_COUNT` (default 200), `NOISE` (default 0.15)                                                                              | `compileDatasetBlock()` → `datasetId: 'linearly-separable'`                                                                                  |
| **Inputs & Data**                     | `ml_dataset_circle`  | `output: 'Dataset'`                                                                                                                                                         | `SAMPLE_COUNT` (default 200), `NOISE` (default 0.15)                                                                              | `compileDatasetBlock()` → `datasetId: 'circle'`                                                                                              |
| **Inputs & Data**                     | `ml_dataset_spiral`  | `output: 'Dataset'`                                                                                                                                                         | `SAMPLE_COUNT` (default 240), `NOISE` (default 0.12)                                                                              | `compileDatasetBlock()` → `datasetId: 'spiral'`                                                                                              |
| **Network Layers** (`#7c3aed`)        | `ml_create_network`  | `output: 'NeuralNetwork'`, `input_statement` `LAYERS` (check `'Layer'`)                                                                                                     | _(Optional container wrapper)_                                                                                                    | `compileArchitectureBlock()`                                                                                                                 |
| **Network Layers**                    | `ml_input_layer`     | `previousStatement: 'Layer'`, `nextStatement: 'Layer'`                                                                                                                      | `NEURONS` (locked `min: 2, max: 2`)                                                                                               | `layers[0]` (`type: 'input'`, `activation: 'linear'`)                                                                                        |
| **Network Layers**                    | `ml_hidden_layer`    | `previousStatement: 'Layer'`, `nextStatement: 'Layer'`                                                                                                                      | `NEURONS` (1–16, default 4), `ACTIVATION` (`relu` / `sigmoid` / `linear`)                                                         | `layers[idx]` (`type: 'hidden'`)                                                                                                             |
| **Network Layers**                    | `ml_output_layer`    | `previousStatement: 'Layer'` (terminal — no `nextStatement`)                                                                                                                | `NEURONS` (locked `min: 1, max: 1`), `ACTIVATION` (`sigmoid` / `linear` / `relu`)                                                 | Final layer (`type: 'output'`)                                                                                                               |
| **Training & Loss** (`#0d9488`)       | `ml_training_simple` | `output: 'TrainingConfig'`                                                                                                                                                  | `LEARNING_RATE` (0.01–2.0, default 0.5), `EPOCHS` (10–1000, default 100)                                                          | `compileTrainingBlock()` + defaults (`binary-cross-entropy`, `xavier`, seed `42`, overridable via Advanced Settings panel)                   |
| **Training & Loss**                   | `ml_training_config` | `output: 'TrainingConfig'`                                                                                                                                                  | `LEARNING_RATE`, `EPOCHS`, `LOSS_FUNCTION`, `INIT_STRATEGY`, `SEED` (0–999999)                                                    | `compileTrainingBlock()` (takes explicit precedence over progressive-disclosure panel; 2-way synced via `updateAdvancedTrainingBlockFields`) |

> **Honest Audit Finding on `Control & Logic` Category:** `DEFAULT_AI_TOOLBOX` (`blockly-service.ts:90–103`) still exposes two built-in Blockly blocks (`controls_if`, `logic_compare`) retained from the Milestone 1 starter toolbox. Because `ml_pipeline` enforces typed connection checks and `compileWorkflow()` only traverses `ml_pipeline`, those two logic blocks cannot attach to a pipeline and have no runtime effect.

---

## 3. Safe Typed Workflow Architecture (No `eval()`)

Traditional Blockly tutorials generate JavaScript strings and run `eval(code)` or `new Function(code)`. **AI Playground deliberately avoids dynamic code generation and execution.**

### Why a Typed AST Is Safer & Better for Education

1. **Security (Zero Code Injection):** Even if a user types malicious strings into `PIPELINE_NAME` or loads a tampered Blockly JSON file, no string is ever parsed or executed as JavaScript. Only whitelisted block types, bounded numeric fields, and enum strings are read into a plain data object (`WorkflowConfig`).
2. **Deterministic Semantic Validation:** Before a single neuron computes, `validateWorkflow()` inspects the typed AST and returns structured, plain-language errors (`code`, `message`, `explanation`, `field`)—something raw `eval()` stack traces cannot provide to 14-year-olds.
3. **Framework-Independent Testability:** `CompilerBlock` and `CompilerWorkspace` (`workflow-compiler.ts:22–39`) are minimal structural interfaces, allowing unit tests to verify compilation in Node.js using plain JS objects without loading Blockly's DOM runtime.

### Execution Pipeline Sequence Diagram

```mermaid
sequenceDiagram
  actor Learner
  participant UI as VisualBuilderView / State
  participant SVC as BlocklyWorkspaceService
  participant COMP as workflow-compiler.ts
  participant VAL as workflow-validator.ts
  participant EXEC as workflow-executor.ts
  participant DATA as Dataset Engine
  participant TRAIN as Training Engine

  Learner->>SVC: Edits blocks on canvas
  SVC-->>UI: onChange() (filtered semantic event)
  UI->>SVC: compile()
  SVC->>COMP: compileWorkflow(workspace)
  COMP-->>UI: WorkflowConfig (typed AST)
  UI->>VAL: validateWorkflow(config)
  VAL-->>UI: { isValid, errors, warnings }

  Learner->>UI: Clicks "Run Pipeline"
  UI->>EXEC: executeWorkflow(config, { onProgress, shouldCancel, yieldInterval: 4 })
  EXEC->>VAL: Re-validate config
  EXEC->>DATA: generateDataset() + splitDataset()
  EXEC->>TRAIN: initializeNetworkParameters(layers, seed, initStrategy)
  EXEC->>TRAIN: evaluateDataset() [Epoch 0]
  loop Epochs 1..N (yield every 4 epochs via setTimeout(0))
    EXEC->>TRAIN: stepEpoch(state, trainData, valData, config, e)
    EXEC-->>UI: onProgress({ epoch, progressPercent, metrics })
  end
  opt config.evaluateOnTest === true
    EXEC->>TRAIN: evaluateDataset(finalState, testData)
  end
  EXEC->>TRAIN: computeDecisionBoundaryGrid(finalState, 28)
  EXEC-->>UI: WorkflowExecutionResult
```

---

## 4. Concrete Example: Compiled Starter XOR `WorkflowConfig`

When `STARTER_XOR_WORKFLOW_STATE` is loaded and compiled by `compileWorkflow()`, it produces this exact typed configuration:

```json
{
  "id": "starter_xor_pipeline",
  "name": "XOR Non-Linear Classifier",
  "dataset": {
    "datasetId": "xor",
    "sampleCount": 200,
    "noise": 0.15,
    "splitRatios": { "train": 0.7, "validation": 0.15, "test": 0.15 }
  },
  "architecture": {
    "layers": [
      {
        "id": "layer_0",
        "type": "input",
        "neuronCount": 2,
        "activation": "linear",
        "label": "Input Layer"
      },
      {
        "id": "layer_1",
        "type": "hidden",
        "neuronCount": 4,
        "activation": "relu",
        "label": "Hidden Layer 1"
      },
      {
        "id": "layer_2",
        "type": "output",
        "neuronCount": 1,
        "activation": "sigmoid",
        "label": "Output Layer"
      }
    ]
  },
  "training": {
    "learningRate": 0.5,
    "epochs": 100,
    "lossFunction": "binary-cross-entropy",
    "initStrategy": "xavier",
    "seed": 42
  },
  "evaluateOnTest": true
}
```

---

## 5. Semantic Validation Rules (`src/lib/engines/workflow/workflow-validator.ts`)

| Validation Check         | Error Code / Severity                                        | Condition                                          |
| ------------------------ | ------------------------------------------------------------ | -------------------------------------------------- |
| Missing root block       | `MISSING_WORKFLOW` (Error)                                   | No `ml_pipeline` block in workspace                |
| Missing dataset          | `MISSING_DATASET` (Error)                                    | `DATASET` slot empty                               |
| Sample bounds            | `INVALID_SAMPLE_COUNT` (Error)                               | Not an integer in `[20, 600]`                      |
| Noise bounds             | `INVALID_NOISE` (Error)                                      | Not finite or outside `[0.0, 1.0]`                 |
| Split sum                | `INVALID_SPLIT_RATIOS` (Error)                               | $                                                  | (\text{train}+\text{val}+\text{test}) - 1.0 | > 0.01$ |
| Minimum layers           | `INCOMPLETE_ARCHITECTURE` (Error)                            | Fewer than 2 layers                                |
| Input layer & dimension  | `MISSING_INPUT_LAYER` / `INPUT_DIMENSION_MISMATCH` (Error)   | First layer not `'input'` or `neuronCount !== 2`   |
| Output layer & dimension | `MISSING_OUTPUT_LAYER` / `OUTPUT_DIMENSION_MISMATCH` (Error) | Last layer not `'output'` or `neuronCount !== 1`   |
| Hidden neuron bounds     | `INVALID_HIDDEN_NEURONS` (Error)                             | Any hidden layer outside `[1, 16]` neurons         |
| Learning rate & epochs   | `INVALID_LEARNING_RATE` / `INVALID_EPOCHS` (Error)           | $\eta \le 0$ or epochs not integer in `[10, 1000]` |
| Loss function & seed     | `INVALID_LOSS_FUNCTION` / `INVALID_SEED` (Error)             | Unsupported loss or non-finite seed                |
| Non-sigmoid output       | Warning (non-blocking)                                       | Output activation is not `'sigmoid'`               |
| XOR without hidden layer | Warning (non-blocking)                                       | `datasetId === 'xor'` and `layers.length === 2`    |
| High learning rate       | Warning (non-blocking)                                       | $\eta > 2.0$                                       |
