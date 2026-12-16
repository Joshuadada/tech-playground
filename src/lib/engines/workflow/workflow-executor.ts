/**
 * Pure Mathematical Workflow Execution Engine.
 *
 * Connects the compiled visual workflow configuration to the underlying
 * dataset generation, neural network simulation, analytical backpropagation,
 * and 2D decision boundary spatial evaluation engines.
 */

import { generateDataset } from '../training/dataset-generators'
import { splitDataset } from '../training/dataset-splitting'
import { initializeNetworkParameters } from '../training/parameter-init'
import { evaluateDataset } from '../training/loss-functions'
import { stepEpoch, computeDecisionBoundaryGrid } from '../training/training-engine'
import type { NeuralNetworkState } from '../neural-network/types'
import type { EpochMetrics, SamplePrediction, TrainingHistory } from '../training/training-types'
import type {
  WorkflowConfig,
  WorkflowExecutionResult,
  WorkflowProgressUpdate,
} from './workflow-types'
import { validateWorkflow } from './workflow-validator'

export interface WorkflowExecutionOptions {
  onProgress?: (update: WorkflowProgressUpdate) => void
  shouldCancel?: () => boolean
  yieldInterval?: number // Allow UI thread cooperation during loop
}

/**
 * Executes a machine learning workflow end-to-end using authentic mathematical engines.
 */
export async function executeWorkflow(
  config: WorkflowConfig,
  options: WorkflowExecutionOptions = {}
): Promise<WorkflowExecutionResult> {
  const startTime = Date.now()

  // 1. Validate configuration first
  const validation = validateWorkflow(config)
  if (!validation.isValid) {
    const errorDetails = validation.errors.map((e) => e.message).join('; ')
    return {
      status: 'failed',
      config,
      finalState: {
        layers: config.architecture?.layers ?? [],
        weights: [],
        biases: [],
        inputs: [0, 0],
      },
      history: {
        epochs: [],
        finalTrainLoss: 0,
        finalValLoss: 0,
        finalTrainAccuracy: 0,
        finalValAccuracy: 0,
        converged: false,
        totalTimeMs: Date.now() - startTime,
      },
      datasetSplit: {
        train: [],
        validation: [],
        test: [],
        counts: { total: 0, train: 0, validation: 0, test: 0 },
        ratios: config.dataset?.splitRatios ?? { train: 0.7, validation: 0.15, test: 0.15 },
      },
      decisionGrid: {
        resolution: 0,
        bounds: { xMin: -5.5, xMax: 5.5, yMin: -5.5, yMax: 5.5 },
        points: [],
      },
      executionTimeMs: Date.now() - startTime,
      error: `Workflow validation failed: ${errorDetails}`,
    }
  }

  // 2. Generate and partition data
  const { datasetId, sampleCount, noise, splitRatios } = config.dataset
  const seed = config.training.seed

  const rawPoints = generateDataset(datasetId, {
    sampleCount,
    noise,
    seed,
  })

  const datasetSplit = splitDataset(rawPoints, splitRatios, seed)

  // 3. Initialize parameters
  const { weights, biases } = initializeNetworkParameters(
    config.architecture.layers,
    seed,
    config.training.initStrategy
  )

  let currentState: NeuralNetworkState = {
    layers: config.architecture.layers,
    weights,
    biases,
    inputs: [0, 0],
  }

  // 4. Initial pre-training evaluation (Epoch 0)
  const initialTrainEval = evaluateDataset(
    currentState,
    datasetSplit.train,
    config.training.lossFunction
  )
  const initialValEval = evaluateDataset(
    currentState,
    datasetSplit.validation,
    config.training.lossFunction
  )

  const epochMetrics: EpochMetrics[] = [
    {
      epoch: 0,
      trainLoss: initialTrainEval.loss,
      valLoss: initialValEval.loss,
      trainAccuracy: initialTrainEval.accuracy,
      valAccuracy: initialValEval.accuracy,
      learningRate: config.training.learningRate,
    },
  ]

  if (options.onProgress) {
    options.onProgress({
      epoch: 0,
      totalEpochs: config.training.epochs,
      progressPercent: 0,
      metrics: epochMetrics[0]!,
      currentState,
    })
  }

  // 5. Training Epochs Loop
  const totalEpochs = config.training.epochs
  const stepConfig = {
    learningRate: config.training.learningRate,
    epochs: 1,
    lossFunction: config.training.lossFunction,
    seed,
    initStrategy: config.training.initStrategy,
  }

  const yieldInterval = options.yieldInterval ?? 5

  for (let e = 1; e <= totalEpochs; e++) {
    if (options.shouldCancel && options.shouldCancel()) {
      return {
        status: 'cancelled',
        config,
        finalState: currentState,
        history: {
          epochs: epochMetrics,
          finalTrainLoss: epochMetrics[epochMetrics.length - 1]?.trainLoss ?? 0,
          finalValLoss: epochMetrics[epochMetrics.length - 1]?.valLoss ?? 0,
          finalTrainAccuracy: epochMetrics[epochMetrics.length - 1]?.trainAccuracy ?? 0,
          finalValAccuracy: epochMetrics[epochMetrics.length - 1]?.valAccuracy ?? 0,
          converged: (epochMetrics[epochMetrics.length - 1]?.trainAccuracy ?? 0) >= 0.95,
          totalTimeMs: Date.now() - startTime,
        },
        datasetSplit,
        decisionGrid: computeDecisionBoundaryGrid(currentState, 24),
        executionTimeMs: Date.now() - startTime,
        error: 'Execution cancelled by user.',
      }
    }

    const stepResult = stepEpoch(
      currentState,
      datasetSplit.train,
      datasetSplit.validation,
      stepConfig,
      e
    )
    currentState = stepResult.nextState
    epochMetrics.push(stepResult.metrics)

    if (options.onProgress && (e % yieldInterval === 0 || e === totalEpochs)) {
      options.onProgress({
        epoch: e,
        totalEpochs,
        progressPercent: Math.round((e / totalEpochs) * 100),
        metrics: stepResult.metrics,
        currentState,
      })
      // Yield to event loop to keep UI thread responsive
      await new Promise((resolve) => setTimeout(resolve, 0))
    }
  }

  const lastMetric = epochMetrics[epochMetrics.length - 1]!

  const history: TrainingHistory = {
    epochs: epochMetrics,
    finalTrainLoss: lastMetric.trainLoss,
    finalValLoss: lastMetric.valLoss,
    finalTrainAccuracy: lastMetric.trainAccuracy,
    finalValAccuracy: lastMetric.valAccuracy,
    converged: lastMetric.trainAccuracy >= 0.95,
    totalTimeMs: Date.now() - startTime,
  }

  // 6. Final Test Evaluation (Isolated strictly after training)
  let testEvaluation:
    { loss: number; accuracy: number; predictions: SamplePrediction[] } | undefined
  if (config.evaluateOnTest && datasetSplit.test.length > 0) {
    testEvaluation = evaluateDataset(currentState, datasetSplit.test, config.training.lossFunction)
  }

  // 7. Calculate continuous 2D decision boundary grid
  const decisionGrid = computeDecisionBoundaryGrid(currentState, 28)

  return {
    status: 'success',
    config,
    finalState: currentState,
    history,
    datasetSplit,
    testEvaluation,
    decisionGrid,
    executionTimeMs: Date.now() - startTime,
  }
}
