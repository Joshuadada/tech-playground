/**
 * Pure Mathematical Gradient Descent Optimization Engine.
 *
 * Implements parameter updates:
 * - w_new = w_old - eta * dL / dw
 * - b_new = b_old - eta * dL / db
 *
 * With numerical safeguards against exploding gradients and invalid values.
 */

import type { NeuralNetworkState } from '../neural-network/types'
import type { NetworkGradients } from './training-types'

const MAX_GRADIENT_CLIP = 15.0

/**
 * Applies a gradient descent step to neural network weights and biases.
 *
 * @param state Current network parameters
 * @param gradients Calculated batch gradients
 * @param learningRate Step size (eta > 0)
 * @returns New updated NeuralNetworkState (pure immutable update)
 */
export function applyGradientDescent(
  state: NeuralNetworkState,
  gradients: NetworkGradients,
  learningRate: number
): NeuralNetworkState {
  if (!Number.isFinite(learningRate) || learningRate <= 0) {
    throw new Error(`Learning rate must be a positive finite number. Received: ${learningRate}`)
  }

  const newWeights: number[][][] = []
  const newBiases: number[][] = []

  for (let l = 0; l < state.weights.length; l++) {
    const layerW = state.weights[l]!
    const gradLayerW = gradients.weightGradients[l]!
    const layerB = state.biases[l]!
    const gradLayerB = gradients.biasGradients[l]!

    const newLayerW: number[][] = []
    for (let j = 0; j < layerW.length; j++) {
      const neuronW = layerW[j]!
      const gradNeuronW = gradLayerW[j]!

      const newNeuronW: number[] = []
      for (let i = 0; i < neuronW.length; i++) {
        let grad = gradNeuronW[i] ?? 0
        if (!Number.isFinite(grad)) grad = 0

        // Gradient clipping for stability
        if (grad > MAX_GRADIENT_CLIP) grad = MAX_GRADIENT_CLIP
        if (grad < -MAX_GRADIENT_CLIP) grad = -MAX_GRADIENT_CLIP

        const oldW = neuronW[i] ?? 0
        const updatedW = oldW - learningRate * grad
        newNeuronW.push(Number.isFinite(updatedW) ? updatedW : oldW)
      }
      newLayerW.push(newNeuronW)
    }
    newWeights.push(newLayerW)

    const newLayerB: number[] = []
    for (let j = 0; j < layerB.length; j++) {
      let grad = gradLayerB[j] ?? 0
      if (!Number.isFinite(grad)) grad = 0

      if (grad > MAX_GRADIENT_CLIP) grad = MAX_GRADIENT_CLIP
      if (grad < -MAX_GRADIENT_CLIP) grad = -MAX_GRADIENT_CLIP

      const oldB = layerB[j] ?? 0
      const updatedB = oldB - learningRate * grad
      newLayerB.push(Number.isFinite(updatedB) ? updatedB : oldB)
    }
    newBiases.push(newLayerB)
  }

  return {
    ...state,
    weights: newWeights,
    biases: newBiases,
  }
}
