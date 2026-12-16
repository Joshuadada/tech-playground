/**
 * Neural Network Parameter Initialisation Engine.
 *
 * Implements mathematically grounded, deterministic parameter initialisation:
 * - Xavier/Glorot initialisation: W ~ N(0, sqrt(2 / (n_in + n_out)))
 * - He/Kaiming initialisation: W ~ N(0, sqrt(2 / n_in)) for ReLU activations
 * - Seeded reproducibility via Mulberry32 PRNG
 */

import { SeededRandom } from './prng'
import type { LayerArchitecture } from '../neural-network/types'
import type { WeightInitStrategy } from './training-types'

export interface InitializedParameters {
  weights: number[][][]
  biases: number[][]
}

/**
 * Rounds a floating point parameter to 4 decimal places for clean inspection.
 */
function round4(val: number): number {
  return Math.round(val * 10000) / 10000
}

/**
 * Deterministically initialises weights and biases for a given network architecture.
 *
 * @param layers Array of LayerArchitectures (input, hidden..., output)
 * @param seed Random seed for PRNG
 * @param strategy Initialisation strategy ('xavier' | 'he' | 'uniform' | auto)
 */
export function initializeNetworkParameters(
  layers: LayerArchitecture[],
  seed: number,
  strategy?: WeightInitStrategy
): InitializedParameters {
  if (!layers || layers.length < 2) {
    throw new Error('Architecture must contain at least an input and an output layer.')
  }

  const rng = new SeededRandom(seed)
  const weights: number[][][] = []
  const biases: number[][] = []

  // Number of weight matrices is layers.length - 1
  for (let l = 0; l < layers.length - 1; l++) {
    const srcLayer = layers[l]!
    const targetLayer = layers[l + 1]!

    const nIn = srcLayer.neuronCount
    const nOut = targetLayer.neuronCount

    // Determine strategy per layer if not forced
    const layerStrategy = strategy ?? (targetLayer.activation === 'relu' ? 'he' : 'xavier')

    let stdDev: number

    if (layerStrategy === 'he') {
      stdDev = Math.sqrt(2.0 / Math.max(1, nIn))
    } else if (layerStrategy === 'xavier') {
      stdDev = Math.sqrt(2.0 / Math.max(1, nIn + nOut))
    } else {
      // Uniform fallback
      stdDev = 0.5
    }

    const layerWeights: number[][] = []
    const layerBiases: number[] = []

    for (let j = 0; j < nOut; j++) {
      const neuronWeights: number[] = []
      for (let i = 0; i < nIn; i++) {
        // Sample from Gaussian distribution or uniform
        const w = round4(rng.nextGaussian(0, stdDev))
        neuronWeights.push(w)
      }
      layerWeights.push(neuronWeights)

      // Biases: small positive constant for ReLU (0.01) to prevent dead neurons, or 0.0
      const b = targetLayer.activation === 'relu' ? 0.01 : 0.0
      layerBiases.push(b)
    }

    weights.push(layerWeights)
    biases.push(layerBiases)
  }

  return { weights, biases }
}
