/**
 * Safe, Typed Workflow Compiler for Blockly Workspaces.
 *
 * Traverses visual block structures to construct a clean, strongly typed
 * WorkflowConfig AST. Performs no unsafe runtime code generation (`eval` or `new Function`).
 */

import type { LayerArchitecture } from '../neural-network/types'
import type { ActivationFunctionName } from '../neural-network/activations'
import type { DatasetId, SplitRatios } from '../training/dataset-types'
import type { LossFunctionName, WeightInitStrategy } from '../training/training-types'
import type {
  WorkflowArchitectureConfig,
  WorkflowConfig,
  WorkflowDatasetConfig,
  WorkflowTrainingConfig,
} from './workflow-types'

/**
 * Structural interface for Blockly Block or mock block for compiler traversal.
 */
export interface CompilerBlock {
  id?: string
  type: string
  getFieldValue?: (name: string) => unknown
  getInputTargetBlock?: (name: string) => CompilerBlock | null
  getNextBlock?: () => CompilerBlock | null
  fields?: Record<string, unknown>
  inputs?: Record<string, { block?: CompilerBlock | null }>
  next?: { block?: CompilerBlock | null }
}

/**
 * Structural interface for Blockly Workspace or mock workspace.
 */
export interface CompilerWorkspace {
  getAllBlocks?: (ordered?: boolean) => CompilerBlock[]
  getTopBlocks?: (ordered?: boolean) => CompilerBlock[]
}

/**
 * Helper to safely extract a field value from a Blockly Block or POJO representation.
 */
function getFieldValue(
  block: CompilerBlock,
  fieldName: string,
  defaultValue: unknown = undefined
): unknown {
  if (typeof block.getFieldValue === 'function') {
    const val = block.getFieldValue(fieldName)
    if (val !== undefined && val !== null) return val
  }
  if (block.fields && fieldName in block.fields) {
    const val = block.fields[fieldName]
    if (val !== undefined && val !== null) {
      return typeof val === 'object' && val !== null && 'value' in val
        ? (val as { value: unknown }).value
        : val
    }
  }
  return defaultValue
}

/**
 * Helper to safely extract a target block connected to an input slot.
 */
function getInputTargetBlock(block: CompilerBlock, inputName: string): CompilerBlock | null {
  if (typeof block.getInputTargetBlock === 'function') {
    return block.getInputTargetBlock(inputName)
  }
  if (block.inputs && block.inputs[inputName]?.block) {
    return block.inputs[inputName].block!
  }
  return null
}

/**
 * Helper to safely get the next block in a statement stack.
 */
function getNextBlock(block: CompilerBlock): CompilerBlock | null {
  if (typeof block.getNextBlock === 'function') {
    return block.getNextBlock()
  }
  if (block.next?.block) {
    return block.next.block
  }
  return null
}

/**
 * Compiles a dataset block into a WorkflowDatasetConfig.
 */
export function compileDatasetBlock(block: CompilerBlock | null): WorkflowDatasetConfig | null {
  if (!block) return null

  let datasetId: DatasetId
  let sampleCount: number
  let noise: number
  let trainPct = 70

  switch (block.type) {
    case 'ml_dataset_select': {
      datasetId = (getFieldValue(block, 'DATASET_ID', 'xor') as DatasetId) ?? 'xor'
      sampleCount = Number(getFieldValue(block, 'SAMPLE_COUNT', 200))
      noise = Number(getFieldValue(block, 'NOISE', 0.15))
      trainPct = Number(getFieldValue(block, 'TRAIN_SPLIT', 70))
      break
    }
    case 'ml_dataset_xor': {
      datasetId = 'xor'
      sampleCount = Number(getFieldValue(block, 'SAMPLE_COUNT', 200))
      noise = Number(getFieldValue(block, 'NOISE', 0.15))
      break
    }
    case 'ml_dataset_linear': {
      datasetId = 'linearly-separable'
      sampleCount = Number(getFieldValue(block, 'SAMPLE_COUNT', 200))
      noise = Number(getFieldValue(block, 'NOISE', 0.15))
      break
    }
    case 'ml_dataset_circle': {
      datasetId = 'circle'
      sampleCount = Number(getFieldValue(block, 'SAMPLE_COUNT', 200))
      noise = Number(getFieldValue(block, 'NOISE', 0.15))
      break
    }
    case 'ml_dataset_spiral': {
      datasetId = 'spiral'
      sampleCount = Number(getFieldValue(block, 'SAMPLE_COUNT', 240))
      noise = Number(getFieldValue(block, 'NOISE', 0.12))
      break
    }
    default:
      return null
  }

  // Calculate split ratios: train = trainPct%, remaining split evenly between validation and test
  const trainRatio = Math.max(0.4, Math.min(0.9, trainPct / 100))
  const remaining = 1.0 - trainRatio
  const valRatio = Number((remaining / 2).toFixed(2))
  const testRatio = Number((1.0 - trainRatio - valRatio).toFixed(2))

  const splitRatios: SplitRatios = {
    train: Number(trainRatio.toFixed(2)),
    validation: valRatio,
    test: testRatio,
  }

  return {
    datasetId,
    sampleCount: Math.round(sampleCount),
    noise: Number(noise),
    splitRatios,
  }
}

/**
 * Compiles a neural network container block and its layer statement stack.
 */
export function compileArchitectureBlock(
  block: CompilerBlock | null
): WorkflowArchitectureConfig | null {
  if (!block) return null

  const rootBlock: CompilerBlock | null =
    block.type === 'ml_create_network'
      ? getInputTargetBlock(block, 'LAYERS')
      : block.type === 'ml_input_layer' ||
          block.type === 'ml_hidden_layer' ||
          block.type === 'ml_output_layer'
        ? block
        : null

  if (!rootBlock) return null

  let currentBlock: CompilerBlock | null = rootBlock
  const layers: LayerArchitecture[] = []

  while (currentBlock) {
    const idx = layers.length
    switch (currentBlock.type) {
      case 'ml_input_layer': {
        const neurons = Number(getFieldValue(currentBlock, 'NEURONS', 2))
        layers.push({
          id: `layer_${idx}`,
          type: 'input',
          neuronCount: neurons,
          activation: 'linear',
          label: 'Input Layer',
        })
        break
      }
      case 'ml_hidden_layer': {
        const neurons = Number(getFieldValue(currentBlock, 'NEURONS', 4))
        const activation =
          (getFieldValue(currentBlock, 'ACTIVATION', 'relu') as ActivationFunctionName) ?? 'relu'
        layers.push({
          id: `layer_${idx}`,
          type: 'hidden',
          neuronCount: neurons,
          activation,
          label: `Hidden Layer ${idx}`,
        })
        break
      }
      case 'ml_output_layer': {
        const neurons = Number(getFieldValue(currentBlock, 'NEURONS', 1))
        const activation =
          (getFieldValue(currentBlock, 'ACTIVATION', 'sigmoid') as ActivationFunctionName) ??
          'sigmoid'
        layers.push({
          id: `layer_${idx}`,
          type: 'output',
          neuronCount: neurons,
          activation,
          label: 'Output Layer',
        })
        break
      }
    }

    currentBlock = getNextBlock(currentBlock)
  }

  return { layers }
}

/**
 * Compiles a training configuration block into WorkflowTrainingConfig.
 * Supports both the beginner-friendly `ml_training_simple` block and the
 * full `ml_training_config` block.
 */
export function compileTrainingBlock(block: CompilerBlock | null): WorkflowTrainingConfig | null {
  if (!block) return null

  if (block.type === 'ml_training_simple') {
    const learningRate = Number(getFieldValue(block, 'LEARNING_RATE', 0.5))
    const epochs = Number(getFieldValue(block, 'EPOCHS', 100))

    return {
      learningRate,
      epochs: Math.round(epochs),
      lossFunction: 'binary-cross-entropy',
      initStrategy: 'xavier',
      seed: 42,
    }
  }

  if (block.type !== 'ml_training_config') return null

  const learningRate = Number(getFieldValue(block, 'LEARNING_RATE', 0.5))
  const epochs = Number(getFieldValue(block, 'EPOCHS', 100))
  const lossFunction =
    (getFieldValue(block, 'LOSS_FUNCTION', 'binary-cross-entropy') as LossFunctionName) ??
    'binary-cross-entropy'
  const initStrategy =
    (getFieldValue(block, 'INIT_STRATEGY', 'xavier') as WeightInitStrategy) ?? 'xavier'
  const seed = Number(getFieldValue(block, 'SEED', 42))

  return {
    learningRate,
    epochs: Math.round(epochs),
    lossFunction,
    initStrategy,
    seed,
  }
}

/**
 * Primary entrypoint: Compiles a Blockly workspace or root pipeline block into a WorkflowConfig.
 */
export function compileWorkflow(
  workspaceOrBlock: CompilerWorkspace | CompilerBlock | null | undefined
): WorkflowConfig | null {
  if (!workspaceOrBlock) return null

  let pipelineBlock: CompilerBlock | null = null

  const maybeWs = workspaceOrBlock as CompilerWorkspace
  if (typeof maybeWs.getTopBlocks === 'function') {
    const topBlocks = maybeWs.getTopBlocks(true)
    pipelineBlock = topBlocks.find((b) => b.type === 'ml_pipeline') ?? null
  } else if (typeof maybeWs.getAllBlocks === 'function') {
    const all = maybeWs.getAllBlocks(true)
    pipelineBlock = all.find((b) => b.type === 'ml_pipeline') ?? null
  } else {
    const maybeBlock = workspaceOrBlock as CompilerBlock
    if (maybeBlock.type === 'ml_pipeline') {
      pipelineBlock = maybeBlock
    }
  }

  if (!pipelineBlock) {
    return null
  }

  const name = String(getFieldValue(pipelineBlock, 'PIPELINE_NAME', 'Visual AI Pipeline'))
  const evalFieldVal = getFieldValue(pipelineBlock, 'EVALUATE_TEST', 'TRUE')
  const evaluateOnTest = evalFieldVal === true || evalFieldVal === 'TRUE' || evalFieldVal === 'true'

  const datasetBlock = getInputTargetBlock(pipelineBlock, 'DATASET')
  const networkBlock = getInputTargetBlock(pipelineBlock, 'NETWORK')
  const trainingBlock = getInputTargetBlock(pipelineBlock, 'TRAINING')

  const dataset = compileDatasetBlock(datasetBlock)
  const architecture = compileArchitectureBlock(networkBlock)
  const training = compileTrainingBlock(trainingBlock)

  return {
    id: pipelineBlock.id || `wf_${Date.now()}`,
    name,
    dataset: dataset as WorkflowDatasetConfig,
    architecture: architecture as WorkflowArchitectureConfig,
    training: training as WorkflowTrainingConfig,
    evaluateOnTest,
  }
}
