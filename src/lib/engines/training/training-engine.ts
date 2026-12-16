/**
 * Pure Neural Network Training and Evaluation Engine.
 *
 * Coordinates:
 * 1. Single epoch step: gradient calculation on train data, parameter update, and evaluation
 * 2. Multi-epoch training loop with metric recording
 * 3. 2D Decision boundary grid calculation for visualization
 */

import { computeForwardPass } from '../neural-network/forward-pass'
import type { NeuralNetworkState } from '../neural-network/types'
import { computeBatchGradients } from './backpropagation'
import type { DataPoint } from './dataset-types'
import { applyGradientDescent } from './gradient-descent'
import { evaluateDataset } from './loss-functions'
import type {
  DecisionBoundaryGrid,
  DecisionBoundaryPoint,
  EpochMetrics,
  NetworkGradients,
  TrainingHistory,
  TrainingHyperparameters,
} from './training-types'

export interface EpochStepResult {
  nextState: NeuralNetworkState
  metrics: EpochMetrics
  gradients: NetworkGradients
}

/**
 * Executes a single complete training epoch:
 * - Computes gradients on the training partition only
 * - Updates network weights and biases via gradient descent
 * - Computes train loss/accuracy and validation loss/accuracy
 */
export function stepEpoch(
  state: NeuralNetworkState,
  trainData: DataPoint[],
  valData: DataPoint[],
  config: TrainingHyperparameters,
  epochNumber: number
): EpochStepResult {
  // 1. Calculate analytical batch gradients on training partition
  const gradients = computeBatchGradients(state, trainData, config.lossFunction)

  // 2. Apply gradient descent parameter update
  const nextState = applyGradientDescent(state, gradients, config.learningRate)

  // 3. Evaluate training performance (without updating weights)
  const trainEval = evaluateDataset(nextState, trainData, config.lossFunction)

  // 4. Evaluate validation performance (monitoring generalization)
  const valEval = evaluateDataset(nextState, valData, config.lossFunction)

  const metrics: EpochMetrics = {
    epoch: epochNumber,
    trainLoss: trainEval.loss,
    valLoss: valEval.loss,
    trainAccuracy: trainEval.accuracy,
    valAccuracy: valEval.accuracy,
    learningRate: config.learningRate,
  }

  return {
    nextState,
    metrics,
    gradients,
  }
}

/**
 * Runs full training over specified epochs.
 */
export function trainNetwork(
  initialState: NeuralNetworkState,
  trainData: DataPoint[],
  valData: DataPoint[],
  config: TrainingHyperparameters,
  onEpoch?: (result: EpochStepResult) => void
): { finalState: NeuralNetworkState; history: TrainingHistory } {
  const startTime = Date.now()
  let currentState = initialState
  const epochMetrics: EpochMetrics[] = []

  for (let e = 1; e <= config.epochs; e++) {
    const stepResult = stepEpoch(currentState, trainData, valData, config, e)
    currentState = stepResult.nextState
    epochMetrics.push(stepResult.metrics)

    if (onEpoch) {
      onEpoch(stepResult)
    }
  }

  const lastMetric = epochMetrics[epochMetrics.length - 1] ?? {
    trainLoss: 0,
    valLoss: 0,
    trainAccuracy: 0,
    valAccuracy: 0,
  }

  const history: TrainingHistory = {
    epochs: epochMetrics,
    finalTrainLoss: lastMetric.trainLoss,
    finalValLoss: lastMetric.valLoss,
    finalTrainAccuracy: lastMetric.trainAccuracy,
    finalValAccuracy: lastMetric.valAccuracy,
    converged: lastMetric.trainAccuracy >= 0.95,
    totalTimeMs: Date.now() - startTime,
  }

  return {
    finalState: currentState,
    history,
  }
}

/**
 * Evaluates the 2D spatial prediction field across a regular Cartesian grid.
 *
 * @param state Trained neural network parameter state
 * @param resolution Number of grid subdivisions along each axis (e.g. 25-35)
 * @param bounds Spatial range bounds
 */
export function computeDecisionBoundaryGrid(
  state: NeuralNetworkState,
  resolution = 28,
  bounds = { xMin: -5.5, xMax: 5.5, yMin: -5.5, yMax: 5.5 }
): DecisionBoundaryGrid {
  const points: DecisionBoundaryPoint[] = []
  const xStep = (bounds.xMax - bounds.xMin) / (resolution - 1)
  const yStep = (bounds.yMax - bounds.yMin) / (resolution - 1)

  for (let yi = 0; yi < resolution; yi++) {
    const y = bounds.yMax - yi * yStep // Top to bottom
    for (let xi = 0; xi < resolution; xi++) {
      const x = bounds.xMin + xi * xStep

      const forwardRes = computeForwardPass({
        ...state,
        inputs: [x, y],
      })

      const prob = forwardRes.finalPrediction[0] ?? 0.5
      const predClass = prob >= 0.5 ? 1 : 0

      points.push({
        x: Math.round(x * 1000) / 1000,
        y: Math.round(y * 1000) / 1000,
        probability: Math.round(prob * 1000) / 1000,
        predictedClass: predClass,
      })
    }
  }

  return {
    resolution,
    bounds,
    points,
  }
}
