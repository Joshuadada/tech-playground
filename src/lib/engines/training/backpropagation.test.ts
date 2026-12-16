import { describe, it, expect } from 'vitest'
import {
  computeBatchGradients,
  computeNumericalGradients,
  createZeroGradients,
} from './backpropagation'
import type { NeuralNetworkState } from '../neural-network/types'
import type { DataPoint } from './dataset-types'

describe('Backpropagation Engine & Gradient Verification', () => {
  const sampleBatch: DataPoint[] = [
    { id: 'p1', features: [1.2, -0.8], label: 1 },
    { id: 'p2', features: [-0.5, 1.5], label: 0 },
    { id: 'p3', features: [0.3, 0.4], label: 1 },
    { id: 'p4', features: [-1.1, -1.2], label: 0 },
  ]

  describe('Gradient Structure & Dimensions', () => {
    const state: NeuralNetworkState = {
      layers: [
        { id: 'l0', type: 'input', neuronCount: 2, activation: 'linear', label: 'Inputs' },
        { id: 'l1', type: 'hidden', neuronCount: 3, activation: 'relu', label: 'Hidden' },
        { id: 'l2', type: 'output', neuronCount: 1, activation: 'sigmoid', label: 'Output' },
      ],
      weights: [
        [
          [0.2, -0.3],
          [0.4, 0.1],
          [-0.5, 0.6],
        ],
        [[0.7, -0.2, 0.5]],
      ],
      biases: [[0.1, -0.1, 0.05], [0.2]],
      inputs: [0, 0],
    }

    it('creates matching zero gradient dimensions', () => {
      const zeros = createZeroGradients(state)
      expect(zeros.weightGradients).toHaveLength(2)
      expect(zeros.weightGradients[0]).toHaveLength(3)
      expect(zeros.weightGradients[0]![0]).toHaveLength(2)
      expect(zeros.weightGradients[1]).toHaveLength(1)
      expect(zeros.weightGradients[1]![0]).toHaveLength(3)

      expect(zeros.biasGradients[0]).toHaveLength(3)
      expect(zeros.biasGradients[1]).toHaveLength(1)
    })

    it('computes batch gradients with finite non-NaN numbers', () => {
      const grads = computeBatchGradients(state, sampleBatch, 'binary-cross-entropy')

      for (const layerW of grads.weightGradients) {
        for (const neuronW of layerW) {
          for (const w of neuronW) {
            expect(Number.isFinite(w)).toBe(true)
            expect(Number.isNaN(w)).toBe(false)
          }
        }
      }

      for (const layerB of grads.biasGradients) {
        for (const b of layerB) {
          expect(Number.isFinite(b)).toBe(true)
          expect(Number.isNaN(b)).toBe(false)
        }
      }
    })
  })

  describe('Mathematical Gradient Checking (Finite-Difference Numerical Check)', () => {
    /**
     * Compares analytical backpropagation gradients against numerical gradients
     * computed via two-sided finite differences: (J(w+eps) - J(w-eps)) / (2*eps).
     *
     * Relative error formula: |analytical - numerical| / max(1e-7, |analytical| + |numerical|)
     * Must be < 1e-4 for all weights and biases.
     */
    function verifyGradients(
      state: NeuralNetworkState,
      batch: DataPoint[],
      lossFn: 'binary-cross-entropy' | 'mean-squared-error' = 'binary-cross-entropy',
      tolerance = 1e-4
    ) {
      const analytical = computeBatchGradients(state, batch, lossFn)
      const numerical = computeNumericalGradients(state, batch, lossFn, 1e-5)

      // 1. Check weight gradients
      for (let l = 0; l < state.weights.length; l++) {
        const anaLayerW = analytical.weightGradients[l]!
        const numLayerW = numerical.weightGradients[l]!

        for (let j = 0; j < anaLayerW.length; j++) {
          const anaNeuronW = anaLayerW[j]!
          const numNeuronW = numLayerW[j]!

          for (let i = 0; i < anaNeuronW.length; i++) {
            const ga = anaNeuronW[i]!
            const gn = numNeuronW[i]!
            const diff = Math.abs(ga - gn)
            const denom = Math.max(1e-7, Math.abs(ga) + Math.abs(gn))
            const relError = diff / denom

            expect(
              relError,
              `Weight gradient mismatch at L${l} N${j} W${i}: analytical=${ga}, numerical=${gn}, relError=${relError}`
            ).toBeLessThan(tolerance)
          }
        }
      }

      // 2. Check bias gradients
      for (let l = 0; l < state.biases.length; l++) {
        const anaLayerB = analytical.biasGradients[l]!
        const numLayerB = numerical.biasGradients[l]!

        for (let j = 0; j < anaLayerB.length; j++) {
          const ga = anaLayerB[j]!
          const gn = numLayerB[j]!
          const diff = Math.abs(ga - gn)
          const denom = Math.max(1e-7, Math.abs(ga) + Math.abs(gn))
          const relError = diff / denom

          expect(
            relError,
            `Bias gradient mismatch at L${l} B${j}: analytical=${ga}, numerical=${gn}, relError=${relError}`
          ).toBeLessThan(tolerance)
        }
      }
    }

    it('passes finite-difference gradient check on a Single-Layer network (Binary Logistic)', () => {
      const singleLayerState: NeuralNetworkState = {
        layers: [
          { id: 'l0', type: 'input', neuronCount: 2, activation: 'linear', label: 'Inputs' },
          { id: 'l1', type: 'output', neuronCount: 1, activation: 'sigmoid', label: 'Output' },
        ],
        weights: [[[0.85, -0.42]]],
        biases: [[0.15]],
        inputs: [0, 0],
      }

      verifyGradients(singleLayerState, sampleBatch, 'binary-cross-entropy')
    })

    it('passes finite-difference gradient check on a Multi-Layer network with Sigmoid hidden layer', () => {
      const multiLayerSigmoid: NeuralNetworkState = {
        layers: [
          { id: 'l0', type: 'input', neuronCount: 2, activation: 'linear', label: 'Inputs' },
          { id: 'l1', type: 'hidden', neuronCount: 3, activation: 'sigmoid', label: 'Hidden' },
          { id: 'l2', type: 'output', neuronCount: 1, activation: 'sigmoid', label: 'Output' },
        ],
        weights: [
          [
            [0.5, -0.6],
            [-0.3, 0.8],
            [0.4, 0.2],
          ],
          [[0.9, -0.7, 0.4]],
        ],
        biases: [[0.1, -0.2, 0.05], [0.3]],
        inputs: [0, 0],
      }

      verifyGradients(multiLayerSigmoid, sampleBatch, 'binary-cross-entropy')
    })

    it('passes finite-difference gradient check with Mean Squared Error (MSE)', () => {
      const multiLayerMSE: NeuralNetworkState = {
        layers: [
          { id: 'l0', type: 'input', neuronCount: 2, activation: 'linear', label: 'Inputs' },
          { id: 'l1', type: 'hidden', neuronCount: 2, activation: 'sigmoid', label: 'Hidden' },
          { id: 'l2', type: 'output', neuronCount: 1, activation: 'linear', label: 'Output' },
        ],
        weights: [
          [
            [0.3, 0.4],
            [-0.5, 0.2],
          ],
          [[0.6, -0.8]],
        ],
        biases: [[0.05, -0.1], [0.2]],
        inputs: [0, 0],
      }

      verifyGradients(multiLayerMSE, sampleBatch, 'mean-squared-error')
    })

    it('passes finite-difference gradient check on a Multi-Layer network with ReLU hidden layer', () => {
      const multiLayerReLU: NeuralNetworkState = {
        layers: [
          { id: 'l0', type: 'input', neuronCount: 2, activation: 'linear', label: 'Inputs' },
          { id: 'l1', type: 'hidden', neuronCount: 4, activation: 'relu', label: 'Hidden' },
          { id: 'l2', type: 'output', neuronCount: 1, activation: 'sigmoid', label: 'Output' },
        ],
        weights: [
          [
            [0.5, -0.6],
            [-0.3, 0.8],
            [0.4, 0.2],
            [-0.2, 0.5],
          ],
          [[0.9, -0.7, 0.4, 0.3]],
        ],
        biases: [[0.1, -0.2, 0.05, 0.1], [0.3]],
        inputs: [0, 0],
      }

      verifyGradients(multiLayerReLU, sampleBatch, 'binary-cross-entropy')
    })

    it('passes finite-difference gradient check on a Deep Multi-Layer network (2 hidden layers)', () => {
      const deepMLP: NeuralNetworkState = {
        layers: [
          { id: 'l0', type: 'input', neuronCount: 2, activation: 'linear', label: 'Inputs' },
          { id: 'l1', type: 'hidden', neuronCount: 3, activation: 'sigmoid', label: 'Hidden 1' },
          { id: 'l2', type: 'hidden', neuronCount: 2, activation: 'sigmoid', label: 'Hidden 2' },
          { id: 'l3', type: 'output', neuronCount: 1, activation: 'sigmoid', label: 'Output' },
        ],
        weights: [
          [
            [0.5, -0.6],
            [-0.3, 0.8],
            [0.4, 0.2],
          ],
          [
            [0.7, -0.4, 0.3],
            [-0.5, 0.6, -0.2],
          ],
          [[0.8, -0.9]],
        ],
        biases: [[0.1, -0.2, 0.05], [0.15, -0.1], [0.25]],
        inputs: [0, 0],
      }

      verifyGradients(deepMLP, sampleBatch, 'binary-cross-entropy')
    })
  })
})
