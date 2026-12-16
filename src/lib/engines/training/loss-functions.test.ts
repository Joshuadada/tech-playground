import { describe, it, expect } from 'vitest'
import { binaryCrossEntropy, meanSquaredError, evaluateDataset } from './loss-functions'
import type { NeuralNetworkState } from '../neural-network/types'
import type { DataPoint } from './dataset-types'

describe('Loss Functions & Evaluation Engine', () => {
  describe('Binary Cross-Entropy (BCE)', () => {
    it('calculates BCE loss accurately for confident correct predictions', () => {
      // y = 1, p = 0.99 => loss ≈ -ln(0.99) ≈ 0.01005
      const loss = binaryCrossEntropy(1, 0.99)
      expect(loss).toBeCloseTo(0.01005, 3)
    })

    it('calculates BCE loss accurately for incorrect predictions', () => {
      // y = 1, p = 0.01 => loss ≈ -ln(0.01) ≈ 4.605
      const loss = binaryCrossEntropy(1, 0.01)
      expect(loss).toBeCloseTo(4.605, 2)
    })

    it('prevents NaN or Infinity at boundary values (p=0 and p=1)', () => {
      const lossZero = binaryCrossEntropy(1, 0.0)
      const lossOne = binaryCrossEntropy(0, 1.0)

      expect(Number.isFinite(lossZero)).toBe(true)
      expect(Number.isFinite(lossOne)).toBe(true)
      expect(Number.isNaN(lossZero)).toBe(false)
      expect(Number.isNaN(lossOne)).toBe(false)
    })
  })

  describe('Mean Squared Error (MSE)', () => {
    it('calculates 0.5 * (p - y)^2 correctly', () => {
      // y = 1, p = 0.5 => 0.5 * (0.5 - 1)^2 = 0.5 * 0.25 = 0.125
      expect(meanSquaredError(1, 0.5)).toBeCloseTo(0.125, 4)
      expect(meanSquaredError(0, 0.0)).toBe(0)
    })
  })

  describe('Dataset Evaluation', () => {
    const dummyState: NeuralNetworkState = {
      layers: [
        { id: 'l0', type: 'input', neuronCount: 2, activation: 'linear', label: 'In' },
        { id: 'l1', type: 'output', neuronCount: 1, activation: 'sigmoid', label: 'Out' },
      ],
      // Positive weights for x1 and x2
      weights: [[[1.0, 1.0]]],
      biases: [[0.0]],
      inputs: [0, 0],
    }

    const testData: DataPoint[] = [
      { id: 'pt-1', features: [2.0, 2.0], label: 1 }, // z = 4, p > 0.98, class = 1 (correct)
      { id: 'pt-2', features: [-2.0, -2.0], label: 0 }, // z = -4, p < 0.02, class = 0 (correct)
      { id: 'pt-3', features: [3.0, 3.0], label: 0 }, // z = 6, p > 0.99, class = 1 (incorrect)
    ]

    it('computes dataset accuracy and average loss across samples', () => {
      const evalResult = evaluateDataset(dummyState, testData, 'binary-cross-entropy')

      expect(evalResult.predictions).toHaveLength(3)
      // 2 out of 3 correct => 66.67%
      expect(evalResult.accuracy).toBeCloseTo(0.6667, 3)
      expect(evalResult.loss).toBeGreaterThan(0)
    })

    it('handles empty dataset safely', () => {
      const evalResult = evaluateDataset(dummyState, [], 'binary-cross-entropy')
      expect(evalResult.loss).toBe(0)
      expect(evalResult.accuracy).toBe(0)
      expect(evalResult.predictions).toHaveLength(0)
    })
  })
})
