/**
 * Pure Mathematical Backpropagation Engine.
 *
 * Implements analytical gradient calculation via the chain rule:
 * - Output layer error: dL / dz^[L] = p - y (for Sigmoid + BCE) or (p - y) * f'(z) (for MSE)
 * - Hidden layer error: delta^[l] = (W^[l]^T * delta^[l+1]) ⊙ f'^[l](z^[l])
 * - Weight gradients: dL / dW^[l] = delta^[l+1] * (a^[l])^T
 * - Bias gradients: dL / db^[l] = delta^[l+1]
 *
 * Also provides a finite-difference numerical gradient evaluator for test validation.
 */

import { computeActivationDerivative } from '../neural-network/activations'
import { computeForwardPass } from '../neural-network/forward-pass'
import type { NeuralNetworkState } from '../neural-network/types'
import type { DataPoint } from './dataset-types'
import { computeSampleLoss } from './loss-functions'
import type { LossFunctionName, NetworkGradients } from './training-types'

/**
 * Creates an empty zero-initialized gradient structure matching the network architecture.
 */
export function createZeroGradients(state: NeuralNetworkState): NetworkGradients {
  const weightGradients: number[][][] = []
  const biasGradients: number[][] = []

  for (let l = 0; l < state.weights.length; l++) {
    const layerW = state.weights[l]!
    const layerB = state.biases[l]!

    const wGrad: number[][] = []
    for (let j = 0; j < layerW.length; j++) {
      const neuronW = layerW[j]!
      wGrad.push(new Array<number>(neuronW.length).fill(0))
    }
    weightGradients.push(wGrad)
    biasGradients.push(new Array<number>(layerB.length).fill(0))
  }

  return { weightGradients, biasGradients }
}

/**
 * Computes analytical gradients for a single training sample.
 *
 * @param state Current weights, biases, and layer architectures
 * @param sample Single 2D data point
 * @param lossFn 'binary-cross-entropy' or 'mean-squared-error'
 */
export function computeSampleGradients(
  state: NeuralNetworkState,
  sample: DataPoint,
  lossFn: LossFunctionName = 'binary-cross-entropy'
): NetworkGradients {
  const { layers, weights } = state
  const L = layers.length - 1 // Last layer index

  // 1. Forward Pass to capture activations (A) and weighted sums (Z)
  const forwardResult = computeForwardPass({
    ...state,
    inputs: [sample.features[0], sample.features[1]],
  })

  const { layerOutputs, layerWeightedSums } = forwardResult
  const deltas: number[][] = new Array(layers.length)

  // 2. Output Layer Error (delta^[L])
  const outputLayer = layers[L]!
  const outputActivations = layerOutputs[L]!
  const outputSums = layerWeightedSums[L]!
  const outputDelta: number[] = []

  for (let j = 0; j < outputLayer.neuronCount; j++) {
    const a = outputActivations[j] ?? 0.5
    const z = outputSums[j] ?? 0
    const y = sample.label

    if (lossFn === 'binary-cross-entropy' && outputLayer.activation === 'sigmoid') {
      // Elegant simplification of Sigmoid + Binary Cross-Entropy:
      // dL/dp = (p - y) / (p(1 - p)) and dp/dz = p(1 - p) => delta = p - y
      outputDelta.push(a - y)
    } else {
      // General MSE or other activation:
      // dL/da = a - y, delta = (a - y) * f'(z)
      const dAct = computeActivationDerivative(outputLayer.activation, z, a)
      outputDelta.push((a - y) * dAct)
    }
  }
  deltas[L] = outputDelta

  // 3. Hidden Layer Errors Backpropagation (from L - 1 down to 1)
  for (let l = L - 1; l >= 1; l--) {
    const currentLayer = layers[l]!
    const nextDelta = deltas[l + 1]!
    const weightsToNext = weights[l]! // weights connecting layer l to layer l+1
    const currentSums = layerWeightedSums[l]!
    const currentActivations = layerOutputs[l]!

    const currentDelta: number[] = []

    for (let i = 0; i < currentLayer.neuronCount; i++) {
      let sumErr = 0
      // Sum over target neurons j in layer l+1
      for (let j = 0; j < nextDelta.length; j++) {
        const w = weightsToNext[j]?.[i] ?? 0
        const d = nextDelta[j] ?? 0
        sumErr += w * d
      }

      const z = currentSums[i] ?? 0
      const a = currentActivations[i] ?? 0
      const dAct = computeActivationDerivative(currentLayer.activation, z, a)
      currentDelta.push(sumErr * dAct)
    }

    deltas[l] = currentDelta
  }

  // 4. Compute Gradients for each layer connection l (from 0 to L - 1)
  const gradients = createZeroGradients(state)

  for (let l = 0; l < L; l++) {
    const nextDelta = deltas[l + 1]! // error of target layer
    const srcActivations = layerOutputs[l]! // activations of source layer

    const layerWGrad = gradients.weightGradients[l]!
    const layerBGrad = gradients.biasGradients[l]!

    for (let j = 0; j < nextDelta.length; j++) {
      const d = nextDelta[j] ?? 0
      // Bias gradient: dL / db = delta
      layerBGrad[j] = d

      // Weight gradient: dL / dW_ji = delta_j * a_i
      const neuronWGrad = layerWGrad[j]!
      for (let i = 0; i < srcActivations.length; i++) {
        const a = srcActivations[i] ?? 0
        neuronWGrad[i] = d * a
      }
    }
  }

  return gradients
}

/**
 * Computes average gradients across an entire batch of training samples (Batch Gradient Descent).
 */
export function computeBatchGradients(
  state: NeuralNetworkState,
  batch: DataPoint[],
  lossFn: LossFunctionName = 'binary-cross-entropy'
): NetworkGradients {
  const batchSize = batch.length
  if (batchSize === 0) {
    return createZeroGradients(state)
  }

  const accumulated = createZeroGradients(state)

  // Accumulate gradients across all samples
  for (let s = 0; s < batchSize; s++) {
    const sample = batch[s]!
    const sampleGrad = computeSampleGradients(state, sample, lossFn)

    for (let l = 0; l < accumulated.weightGradients.length; l++) {
      const layerW = accumulated.weightGradients[l]!
      const sampleW = sampleGrad.weightGradients[l]!
      const layerB = accumulated.biasGradients[l]!
      const sampleB = sampleGrad.biasGradients[l]!

      for (let j = 0; j < layerW.length; j++) {
        const neuronW = layerW[j]!
        const sNeuronW = sampleW[j]!
        for (let i = 0; i < neuronW.length; i++) {
          neuronW[i] = (neuronW[i] ?? 0) + (sNeuronW[i] ?? 0)
        }
        layerB[j] = (layerB[j] ?? 0) + (sampleB[j] ?? 0)
      }
    }
  }

  // Average over batch size
  for (let l = 0; l < accumulated.weightGradients.length; l++) {
    const layerW = accumulated.weightGradients[l]!
    const layerB = accumulated.biasGradients[l]!

    for (let j = 0; j < layerW.length; j++) {
      const neuronW = layerW[j]!
      for (let i = 0; i < neuronW.length; i++) {
        neuronW[i] = (neuronW[i] ?? 0) / batchSize
      }
      layerB[j] = (layerB[j] ?? 0) / batchSize
    }
  }

  return accumulated
}

/**
 * Evaluates dataset loss given a parameter state. Used for numerical gradient checking.
 */
function evaluateBatchLoss(
  state: NeuralNetworkState,
  batch: DataPoint[],
  lossFn: LossFunctionName
): number {
  if (batch.length === 0) return 0
  let totalLoss = 0
  for (const pt of batch) {
    const res = computeForwardPass({
      ...state,
      inputs: [pt.features[0], pt.features[1]],
    })
    const pred = res.finalPrediction[0] ?? 0.5
    totalLoss += computeSampleLoss(pt.label, pred, lossFn)
  }
  return totalLoss / batch.length
}

/**
 * Computes numerical gradients using two-sided finite differences:
 * g_approx = (J(theta + eps) - J(theta - eps)) / (2 * eps)
 *
 * Essential for verifying the mathematical correctness of analytical backpropagation!
 */
export function computeNumericalGradients(
  state: NeuralNetworkState,
  batch: DataPoint[],
  lossFn: LossFunctionName = 'binary-cross-entropy',
  epsilon = 1e-5
): NetworkGradients {
  const numGrads = createZeroGradients(state)

  // 1. Numerical gradients for weights
  for (let l = 0; l < state.weights.length; l++) {
    const layerW = state.weights[l]!
    const gradLayerW = numGrads.weightGradients[l]!

    for (let j = 0; j < layerW.length; j++) {
      const neuronW = layerW[j]!
      const gradNeuronW = gradLayerW[j]!

      for (let i = 0; i < neuronW.length; i++) {
        const originalW = neuronW[i]!

        // J(w + eps)
        neuronW[i] = originalW + epsilon
        const lossPlus = evaluateBatchLoss(state, batch, lossFn)

        // J(w - eps)
        neuronW[i] = originalW - epsilon
        const lossMinus = evaluateBatchLoss(state, batch, lossFn)

        // Restore original
        neuronW[i] = originalW

        gradNeuronW[i] = (lossPlus - lossMinus) / (2 * epsilon)
      }
    }
  }

  // 2. Numerical gradients for biases
  for (let l = 0; l < state.biases.length; l++) {
    const layerB = state.biases[l]!
    const gradLayerB = numGrads.biasGradients[l]!

    for (let j = 0; j < layerB.length; j++) {
      const originalB = layerB[j]!

      // J(b + eps)
      layerB[j] = originalB + epsilon
      const lossPlus = evaluateBatchLoss(state, batch, lossFn)

      // J(b - eps)
      layerB[j] = originalB - epsilon
      const lossMinus = evaluateBatchLoss(state, batch, lossFn)

      // Restore original
      layerB[j] = originalB

      gradLayerB[j] = (lossPlus - lossMinus) / (2 * epsilon)
    }
  }

  return numGrads
}
