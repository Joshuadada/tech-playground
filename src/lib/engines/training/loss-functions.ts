/**
 * Pure Mathematical Loss Functions and Evaluation Engine.
 *
 * Implements:
 * 1. Binary Cross-Entropy (BCE) Loss with numerical epsilon stabilization
 * 2. Mean Squared Error (MSE) Loss
 * 3. Batch loss and accuracy evaluation across dataset partitions
 */

import { computeForwardPass } from '../neural-network/forward-pass'
import type { NeuralNetworkState } from '../neural-network/types'
import type { DataPoint } from './dataset-types'
import type { LossFunctionName, SamplePrediction } from './training-types'

const EPSILON = 1e-15

/**
 * Calculates Binary Cross-Entropy loss for a single binary classification target.
 *
 * L = - [y * ln(p) + (1 - y) * ln(1 - p)]
 *
 * @param actual Ground truth label (0 or 1)
 * @param predicted Model probability output in (0, 1)
 */
export function binaryCrossEntropy(actual: number, predicted: number): number {
  if (Number.isNaN(predicted) || Number.isNaN(actual)) return 0

  // Numerical stabilization: Clamp p to [EPSILON, 1 - EPSILON]
  const p = Math.max(EPSILON, Math.min(1.0 - EPSILON, predicted))
  const y = actual === 1 ? 1 : 0

  const loss = -(y * Math.log(p) + (1 - y) * Math.log(1 - p))
  return Number.isFinite(loss) ? loss : 0
}

/**
 * Calculates Mean Squared Error loss for a single sample.
 *
 * L = 0.5 * (p - y)^2
 *
 * @param actual Ground truth label
 * @param predicted Model prediction output
 */
export function meanSquaredError(actual: number, predicted: number): number {
  if (Number.isNaN(predicted) || Number.isNaN(actual)) return 0
  const diff = predicted - actual
  return 0.5 * diff * diff
}

/**
 * Computes single sample loss according to selected loss function.
 */
export function computeSampleLoss(
  actual: number,
  predicted: number,
  lossFn: LossFunctionName
): number {
  if (lossFn === 'binary-cross-entropy') {
    return binaryCrossEntropy(actual, predicted)
  }
  return meanSquaredError(actual, predicted)
}

/**
 * Evaluates full dataset partition through the current neural network state.
 * Returns aggregate loss, classification accuracy, and detailed sample predictions.
 */
export function evaluateDataset(
  state: NeuralNetworkState,
  data: DataPoint[],
  lossFn: LossFunctionName = 'binary-cross-entropy'
): {
  loss: number
  accuracy: number
  predictions: SamplePrediction[]
} {
  const total = data.length
  if (total === 0) {
    return { loss: 0, accuracy: 0, predictions: [] }
  }

  let totalLoss = 0
  let correctCount = 0
  const predictions: SamplePrediction[] = []

  for (let i = 0; i < total; i++) {
    const pt = data[i]!
    const forwardResult = computeForwardPass({
      ...state,
      inputs: [pt.features[0], pt.features[1]],
    })

    const predProb = forwardResult.finalPrediction[0] ?? 0.5
    const predClass = predProb >= 0.5 ? 1 : 0
    const isCorrect = predClass === pt.label
    if (isCorrect) correctCount++

    const loss = computeSampleLoss(pt.label, predProb, lossFn)
    totalLoss += loss

    predictions.push({
      id: pt.id,
      features: [pt.features[0], pt.features[1]],
      actualLabel: pt.label,
      predictedProbability: Math.round(predProb * 10000) / 10000,
      predictedClass: predClass,
      isCorrect,
      loss: Math.round(loss * 10000) / 10000,
    })
  }

  const averageLoss = Math.round((totalLoss / total) * 10000) / 10000
  const accuracy = Math.round((correctCount / total) * 10000) / 10000 // In [0, 1]

  return {
    loss: averageLoss,
    accuracy,
    predictions,
  }
}
