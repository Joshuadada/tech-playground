import { describe, it, expect } from 'vitest'
import { compileWorkflow, compileDatasetBlock } from './workflow-compiler'
import { validateWorkflow } from './workflow-validator'
import { executeWorkflow } from './workflow-executor'
import type { WorkflowConfig } from './workflow-types'

describe('Workflow Compiler', () => {
  it('compiles a complete visual pipeline with mock block hierarchy', () => {
    const outputBlock = {
      type: 'ml_output_layer',
      getFieldValue: (f: string) => (f === 'NEURONS' ? 1 : 'sigmoid'),
      getNextBlock: () => null,
    }

    const hiddenBlock = {
      type: 'ml_hidden_layer',
      getFieldValue: (f: string) => (f === 'NEURONS' ? 4 : 'relu'),
      getNextBlock: () => outputBlock,
    }

    const inputBlock = {
      type: 'ml_input_layer',
      getFieldValue: (f: string) => (f === 'NEURONS' ? 2 : undefined),
      getNextBlock: () => hiddenBlock,
    }

    const networkBlock = {
      type: 'ml_create_network',
      getInputTargetBlock: (name: string) => (name === 'LAYERS' ? inputBlock : null),
    }

    const datasetBlock = {
      type: 'ml_dataset_xor',
      getFieldValue: (f: string) => (f === 'SAMPLE_COUNT' ? 160 : 0.1),
    }

    const trainingBlock = {
      type: 'ml_training_config',
      getFieldValue: (f: string) => {
        switch (f) {
          case 'LEARNING_RATE':
            return 0.25
          case 'EPOCHS':
            return 50
          case 'LOSS_FUNCTION':
            return 'binary-cross-entropy'
          case 'INIT_STRATEGY':
            return 'xavier'
          case 'SEED':
            return 123
          default:
            return undefined
        }
      },
    }

    const pipelineBlock = {
      id: 'pipeline_123',
      type: 'ml_pipeline',
      getFieldValue: (f: string) => (f === 'PIPELINE_NAME' ? 'XOR Solver' : 'TRUE'),
      getInputTargetBlock: (name: string) => {
        if (name === 'DATASET') return datasetBlock
        if (name === 'NETWORK') return networkBlock
        if (name === 'TRAINING') return trainingBlock
        return null
      },
    }

    const config = compileWorkflow(pipelineBlock)
    expect(config).not.toBeNull()
    expect(config?.id).toBe('pipeline_123')
    expect(config?.name).toBe('XOR Solver')
    expect(config?.evaluateOnTest).toBe(true)

    // Dataset
    expect(config?.dataset.datasetId).toBe('xor')
    expect(config?.dataset.sampleCount).toBe(160)
    expect(config?.dataset.noise).toBe(0.1)
    expect(config?.dataset.splitRatios.train).toBe(0.7)

    // Architecture
    expect(config?.architecture.layers).toHaveLength(3)
    expect(config?.architecture.layers[0]?.neuronCount).toBe(2)
    expect(config?.architecture.layers[0]?.type).toBe('input')
    expect(config?.architecture.layers[1]?.neuronCount).toBe(4)
    expect(config?.architecture.layers[1]?.activation).toBe('relu')
    expect(config?.architecture.layers[2]?.neuronCount).toBe(1)
    expect(config?.architecture.layers[2]?.activation).toBe('sigmoid')

    // Training
    expect(config?.training.learningRate).toBe(0.25)
    expect(config?.training.epochs).toBe(50)
    expect(config?.training.lossFunction).toBe('binary-cross-entropy')
    expect(config?.training.initStrategy).toBe('xavier')
    expect(config?.training.seed).toBe(123)
  })

  it('compiles different dataset block types correctly', () => {
    const linearBlock = {
      type: 'ml_dataset_linear',
      getFieldValue: (f: string) => (f === 'SAMPLE_COUNT' ? 120 : 0.05),
    }
    const linearCfg = compileDatasetBlock(linearBlock)
    expect(linearCfg?.datasetId).toBe('linearly-separable')
    expect(linearCfg?.sampleCount).toBe(120)

    const circleBlock = {
      type: 'ml_dataset_circle',
      getFieldValue: (f: string) => (f === 'SAMPLE_COUNT' ? 220 : 0.2),
    }
    const circleCfg = compileDatasetBlock(circleBlock)
    expect(circleCfg?.datasetId).toBe('circle')

    const spiralBlock = {
      type: 'ml_dataset_spiral',
      getFieldValue: (f: string) => (f === 'SAMPLE_COUNT' ? 300 : 0.12),
    }
    const spiralCfg = compileDatasetBlock(spiralBlock)
    expect(spiralCfg?.datasetId).toBe('spiral')

    const selectBlock = {
      type: 'ml_dataset_select',
      getFieldValue: (f: string) => {
        if (f === 'DATASET_ID') return 'circle'
        if (f === 'SAMPLE_COUNT') return 180
        if (f === 'NOISE') return 0.1
        if (f === 'TRAIN_SPLIT') return 80
        return undefined
      },
    }
    const selectCfg = compileDatasetBlock(selectBlock)
    expect(selectCfg?.datasetId).toBe('circle')
    expect(selectCfg?.splitRatios.train).toBe(0.8)
    expect(selectCfg?.splitRatios.validation).toBe(0.1)
    expect(selectCfg?.splitRatios.test).toBe(0.1)
  })

  it('compiles beginner-friendly ml_training_simple block with deterministic defaults', () => {
    const simpleTrainingBlock = {
      type: 'ml_training_simple',
      getFieldValue: (f: string) =>
        f === 'LEARNING_RATE' ? 0.4 : f === 'EPOCHS' ? 120 : undefined,
    }

    const pipelineBlock = {
      id: 'simple_wf',
      type: 'ml_pipeline',
      getFieldValue: (f: string) => (f === 'PIPELINE_NAME' ? 'Beginner XOR' : 'TRUE'),
      getInputTargetBlock: (name: string) => {
        if (name === 'DATASET') {
          return {
            type: 'ml_dataset_xor',
            getFieldValue: (f: string) => (f === 'SAMPLE_COUNT' ? 200 : 0.15),
          }
        }
        if (name === 'NETWORK') {
          return {
            type: 'ml_input_layer',
            getFieldValue: () => 2,
            getNextBlock: () => ({
              type: 'ml_hidden_layer',
              getFieldValue: (f: string) => (f === 'NEURONS' ? 4 : 'relu'),
              getNextBlock: () => ({
                type: 'ml_output_layer',
                getFieldValue: (f: string) => (f === 'NEURONS' ? 1 : 'sigmoid'),
                getNextBlock: () => null,
              }),
            }),
          }
        }
        if (name === 'TRAINING') return simpleTrainingBlock
        return null
      },
    }

    const config = compileWorkflow(pipelineBlock)
    expect(config).not.toBeNull()
    expect(config?.training.learningRate).toBe(0.4)
    expect(config?.training.epochs).toBe(120)
    expect(config?.training.lossFunction).toBe('binary-cross-entropy')
    expect(config?.training.initStrategy).toBe('xavier')
    expect(config?.training.seed).toBe(42)
  })

  it('returns null when pipeline block is absent', () => {
    expect(compileWorkflow(null)).toBeNull()
    expect(compileWorkflow({ getAllBlocks: () => [] })).toBeNull()
  })
})

describe('Workflow Validator', () => {
  const validConfig: WorkflowConfig = {
    id: 'test_wf',
    name: 'Valid Workflow',
    dataset: {
      datasetId: 'xor',
      sampleCount: 150,
      noise: 0.15,
      splitRatios: { train: 0.7, validation: 0.15, test: 0.15 },
    },
    architecture: {
      layers: [
        { id: 'l0', type: 'input', neuronCount: 2, activation: 'linear', label: 'Input' },
        { id: 'l1', type: 'hidden', neuronCount: 4, activation: 'relu', label: 'Hidden 1' },
        { id: 'l2', type: 'output', neuronCount: 1, activation: 'sigmoid', label: 'Output' },
      ],
    },
    training: {
      learningRate: 0.4,
      epochs: 80,
      lossFunction: 'binary-cross-entropy',
      initStrategy: 'xavier',
      seed: 42,
    },
    evaluateOnTest: true,
  }

  it('validates a compliant workflow configuration with zero errors', () => {
    const res = validateWorkflow(validConfig)
    expect(res.isValid).toBe(true)
    expect(res.errors).toHaveLength(0)
    expect(res.config).toBeDefined()
  })

  it('rejects input layers that do not match the 2D dataset coordinates (x1, x2)', () => {
    const invalidInputCfg: WorkflowConfig = {
      ...validConfig,
      architecture: {
        layers: [
          { id: 'l0', type: 'input', neuronCount: 3, activation: 'linear', label: 'Input' },
          { id: 'l1', type: 'hidden', neuronCount: 4, activation: 'relu', label: 'Hidden 1' },
          { id: 'l2', type: 'output', neuronCount: 1, activation: 'sigmoid', label: 'Output' },
        ],
      },
    }

    const res = validateWorkflow(invalidInputCfg)
    expect(res.isValid).toBe(false)
    expect(res.errors.some((e) => e.code === 'INPUT_DIMENSION_MISMATCH')).toBe(true)
  })

  it('rejects binary classification output layers with != 1 neuron', () => {
    const invalidOutputCfg: WorkflowConfig = {
      ...validConfig,
      architecture: {
        layers: [
          { id: 'l0', type: 'input', neuronCount: 2, activation: 'linear', label: 'Input' },
          { id: 'l1', type: 'output', neuronCount: 2, activation: 'sigmoid', label: 'Output' },
        ],
      },
    }

    const res = validateWorkflow(invalidOutputCfg)
    expect(res.isValid).toBe(false)
    expect(res.errors.some((e) => e.code === 'OUTPUT_DIMENSION_MISMATCH')).toBe(true)
  })

  it('warns when attempting to solve XOR without hidden layers (Perceptron limitation)', () => {
    const singleLayerXorCfg: WorkflowConfig = {
      ...validConfig,
      architecture: {
        layers: [
          { id: 'l0', type: 'input', neuronCount: 2, activation: 'linear', label: 'Input' },
          { id: 'l1', type: 'output', neuronCount: 1, activation: 'sigmoid', label: 'Output' },
        ],
      },
    }

    const res = validateWorkflow(singleLayerXorCfg)
    expect(res.warnings.some((w) => w.includes('XOR is non-linearly separable'))).toBe(true)
  })

  it('validates training hyperparameter bounds', () => {
    const badParamsCfg: WorkflowConfig = {
      ...validConfig,
      training: {
        ...validConfig.training,
        learningRate: -0.1,
        epochs: 5,
      },
    }

    const res = validateWorkflow(badParamsCfg)
    expect(res.isValid).toBe(false)
    expect(res.errors.some((e) => e.code === 'INVALID_LEARNING_RATE')).toBe(true)
    expect(res.errors.some((e) => e.code === 'INVALID_EPOCHS')).toBe(true)
  })
})

describe('Workflow Executor', () => {
  it('executes a valid workflow end-to-end with real backpropagation and metrics', async () => {
    const config: WorkflowConfig = {
      id: 'exec_test',
      name: 'Integration Execution Test',
      dataset: {
        datasetId: 'linearly-separable',
        sampleCount: 60,
        noise: 0.1,
        splitRatios: { train: 0.7, validation: 0.15, test: 0.15 },
      },
      architecture: {
        layers: [
          { id: 'l0', type: 'input', neuronCount: 2, activation: 'linear', label: 'Input' },
          { id: 'l1', type: 'hidden', neuronCount: 3, activation: 'relu', label: 'Hidden 1' },
          { id: 'l2', type: 'output', neuronCount: 1, activation: 'sigmoid', label: 'Output' },
        ],
      },
      training: {
        learningRate: 0.5,
        epochs: 15,
        lossFunction: 'binary-cross-entropy',
        initStrategy: 'xavier',
        seed: 42,
      },
      evaluateOnTest: true,
    }

    const progressUpdates: number[] = []
    const result = await executeWorkflow(config, {
      onProgress: (p) => {
        progressUpdates.push(p.epoch)
      },
      yieldInterval: 5,
    })

    expect(result.status).toBe('success')
    expect(result.history.epochs.length).toBe(16)
    expect(progressUpdates.length).toBeGreaterThan(0)

    expect(result.finalState.weights.length).toBe(2)
    expect(result.finalState.weights[0]!.length).toBe(3)
    expect(result.finalState.weights[0]![0]!.length).toBe(2)
    expect(result.finalState.weights[1]!.length).toBe(1)
    expect(result.finalState.weights[1]![0]!.length).toBe(3)

    expect(result.testEvaluation).toBeDefined()
    expect(result.testEvaluation?.loss).toBeGreaterThan(0)
    expect(result.testEvaluation?.accuracy).toBeGreaterThanOrEqual(0)
    expect(result.testEvaluation?.predictions.length).toBe(result.datasetSplit.test.length)

    expect(result.decisionGrid.points.length).toBeGreaterThan(100)
    expect(result.decisionGrid.bounds).toBeDefined()
  })

  it('supports cancellation during execution', async () => {
    const config: WorkflowConfig = {
      id: 'cancel_test',
      name: 'Cancellation Test',
      dataset: {
        datasetId: 'xor',
        sampleCount: 60,
        noise: 0.1,
        splitRatios: { train: 0.7, validation: 0.15, test: 0.15 },
      },
      architecture: {
        layers: [
          { id: 'l0', type: 'input', neuronCount: 2, activation: 'linear', label: 'Input' },
          { id: 'l1', type: 'hidden', neuronCount: 3, activation: 'relu', label: 'Hidden 1' },
          { id: 'l2', type: 'output', neuronCount: 1, activation: 'sigmoid', label: 'Output' },
        ],
      },
      training: {
        learningRate: 0.2,
        epochs: 50,
        lossFunction: 'binary-cross-entropy',
        initStrategy: 'xavier',
        seed: 42,
      },
      evaluateOnTest: false,
    }

    let currentEpoch = 0
    const result = await executeWorkflow(config, {
      onProgress: (p) => {
        currentEpoch = p.epoch
      },
      shouldCancel: () => currentEpoch >= 5,
      yieldInterval: 1,
    })

    expect(result.status).toBe('cancelled')
    expect(result.error).toContain('cancelled')
  })
})
