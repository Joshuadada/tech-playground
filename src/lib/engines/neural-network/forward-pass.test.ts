import { describe, it, expect } from 'vitest'
import { relu, sigmoid, linear, computeActivation } from './activations'
import { calculateWeightedSum, computeForwardPass, validateInputs } from './forward-pass'
import type { LayerArchitecture, NeuralNetworkState } from './types'

describe('Activation Functions', () => {
  describe('ReLU', () => {
    it('returns positive numbers unaltered', () => {
      expect(relu(5.2)).toBe(5.2)
      expect(relu(0.001)).toBe(0.001)
      expect(relu(100)).toBe(100)
    })

    it('returns zero for zero or negative numbers', () => {
      expect(relu(0)).toBe(0)
      expect(relu(-0.5)).toBe(0)
      expect(relu(-100)).toBe(0)
    })

    it('handles NaN gracefully', () => {
      expect(relu(NaN)).toBe(0)
    })
  })

  describe('Sigmoid', () => {
    it('outputs exactly 0.5 at z = 0', () => {
      expect(sigmoid(0)).toBe(0.5)
    })

    it('calculates mathematically verified positive and negative values', () => {
      // 1 / (1 + e^-1) = 0.7310585786300049
      expect(sigmoid(1)).toBeCloseTo(0.731058, 5)
      // 1 / (1 + e^-2) = 0.8807970779778823
      expect(sigmoid(2)).toBeCloseTo(0.880797, 5)
      // 1 / (1 + e^1) = 0.2689414213699951
      expect(sigmoid(-1)).toBeCloseTo(0.268941, 5)
    })

    it('remains numerically stable with extreme inputs without throwing', () => {
      expect(sigmoid(100)).toBe(1)
      expect(sigmoid(-100)).toBe(0)
      expect(sigmoid(NaN)).toBe(0.5)
    })
  })

  describe('Linear', () => {
    it('passes values through directly', () => {
      expect(linear(4.5)).toBe(4.5)
      expect(linear(-7.8)).toBe(-7.8)
      expect(linear(0)).toBe(0)
    })

    it('handles NaN', () => {
      expect(linear(NaN)).toBe(0)
    })
  })

  it('correctly resolves computeActivation by name', () => {
    expect(computeActivation('relu', -2)).toBe(0)
    expect(computeActivation('sigmoid', 0)).toBe(0.5)
    expect(computeActivation('linear', 42)).toBe(42)
  })
})

describe('Weighted Sum Calculation', () => {
  it('correctly calculates dot product + bias: z = sum(w * x) + b', () => {
    // Inputs: [2, 3], Weights: [0.5, -0.4], Bias: 1.0
    // z = (2 * 0.5) + (3 * -0.4) + 1.0 = 1.0 - 1.2 + 1.0 = 0.8
    const z = calculateWeightedSum([2, 3], [0.5, -0.4], 1.0)
    expect(z).toBeCloseTo(0.8, 5)
  })

  it('throws error when dimension of inputs does not match weights', () => {
    expect(() => calculateWeightedSum([1, 2], [0.5], 0)).toThrow(/Dimension mismatch/)
  })

  it('handles zero weights and negative bias', () => {
    // z = (4 * 0) + (5 * 0) - 2 = -2
    const z = calculateWeightedSum([4, 5], [0, 0], -2)
    expect(z).toBe(-2)
  })
})

describe('Input Validation', () => {
  it('validates matching finite numbers', () => {
    const res = validateInputs([1.0, -0.5, 3.2], 3)
    expect(res.isValid).toBe(true)
  })

  it('flags dimension mismatch', () => {
    const res = validateInputs([1.0, 2.0], 3)
    expect(res.isValid).toBe(false)
    expect(res.error).toMatch(/dimension mismatch/i)
  })

  it('flags NaN or Infinity values', () => {
    expect(validateInputs([1.0, NaN], 2).isValid).toBe(false)
    expect(validateInputs([Infinity, 2.0], 2).isValid).toBe(false)
  })
})

describe('Forward Propagation Simulation Engine', () => {
  it('simulates a single artificial neuron with mathematical precision', () => {
    const layers: LayerArchitecture[] = [
      {
        id: 'l0',
        type: 'input',
        neuronCount: 2,
        activation: 'linear',
        label: 'Input Layer',
      },
      {
        id: 'l1',
        type: 'output',
        neuronCount: 1,
        activation: 'sigmoid',
        label: 'Output Layer',
      },
    ]

    const state: NeuralNetworkState = {
      layers,
      inputs: [1.0, 0.5],
      weights: [[[0.8, -0.6]]],
      biases: [[0.2]],
    }

    const result = computeForwardPass(state)

    expect(result.isValid).toBe(true)
    // Expected z: (1.0 * 0.8) + (0.5 * -0.6) + 0.2 = 0.8 - 0.3 + 0.2 = 0.7
    expect(result.steps).toHaveLength(1)
    const step = result.steps[0]!
    expect(step.weightedSum).toBeCloseTo(0.7, 5)
    // Expected sigmoid(0.7) = 1 / (1 + e^-0.7) = 0.66818777
    expect(step.activationOutput).toBeCloseTo(0.668188, 5)
    expect(result.finalPrediction[0]).toBeCloseTo(0.668188, 5)
  })

  it('accurately computes multi-layer network with ReLU and Linear activations', () => {
    const layers: LayerArchitecture[] = [
      {
        id: 'l0',
        type: 'input',
        neuronCount: 2,
        activation: 'linear',
        label: 'Inputs',
      },
      {
        id: 'l1',
        type: 'hidden',
        neuronCount: 2,
        activation: 'relu',
        label: 'Hidden Layer',
      },
      {
        id: 'l2',
        type: 'output',
        neuronCount: 1,
        activation: 'linear',
        label: 'Output',
      },
    ]

    // Layer 0: x1 = 1.0, x2 = -1.0
    // Layer 1 neuron 1: w = [0.5, 0.2], b = 0.1
    //   z = (1.0 * 0.5) + (-1.0 * 0.2) + 0.1 = 0.4 -> ReLU(0.4) = 0.4
    // Layer 1 neuron 2: w = [-0.8, 0.5], b = -0.1
    //   z = (1.0 * -0.8) + (-1.0 * 0.5) - 0.1 = -1.4 -> ReLU(-1.4) = 0.0
    // Layer 2 neuron 1: w = [2.0, -1.5], b = 0.5
    //   z = (0.4 * 2.0) + (0.0 * -1.5) + 0.5 = 0.8 + 0.0 + 0.5 = 1.3 -> Linear(1.3) = 1.3
    const state: NeuralNetworkState = {
      layers,
      inputs: [1.0, -1.0],
      weights: [
        [
          [0.5, 0.2],
          [-0.8, 0.5],
        ],
        [[2.0, -1.5]],
      ],
      biases: [[0.1, -0.1], [0.5]],
    }

    const result = computeForwardPass(state)

    expect(result.isValid).toBe(true)
    expect(result.layerOutputs[0]).toEqual([1.0, -1.0])
    expect(result.layerOutputs[1]?.[0]).toBeCloseTo(0.4, 5)
    expect(result.layerOutputs[1]?.[1]).toBe(0.0)
    expect(result.layerOutputs[2]?.[0]).toBeCloseTo(1.3, 5)
    expect(result.finalPrediction[0]).toBeCloseTo(1.3, 5)
    expect(result.steps).toHaveLength(3)
  })

  it('recalculates dynamically when weights or biases change', () => {
    const layers: LayerArchitecture[] = [
      {
        id: 'l0',
        type: 'input',
        neuronCount: 1,
        activation: 'linear',
        label: 'Inputs',
      },
      {
        id: 'l1',
        type: 'output',
        neuronCount: 1,
        activation: 'linear',
        label: 'Output',
      },
    ]

    const state: NeuralNetworkState = {
      layers,
      inputs: [2.0],
      weights: [[[3.0]]],
      biases: [[1.0]],
    }

    const run1 = computeForwardPass(state)
    // 2.0 * 3.0 + 1.0 = 7.0
    expect(run1.finalPrediction[0]).toBe(7.0)

    // Change weight to -2.0 and bias to 0.5
    state.weights[0]![0]![0] = -2.0
    state.biases[0]![0] = 0.5

    const run2 = computeForwardPass(state)
    // 2.0 * -2.0 + 0.5 = -3.5
    expect(run2.finalPrediction[0]).toBe(-3.5)
  })

  it('rejects invalid network with insufficient layers', () => {
    const state: NeuralNetworkState = {
      layers: [
        {
          id: 'l0',
          type: 'input',
          neuronCount: 1,
          activation: 'linear',
          label: 'Inputs',
        },
      ],
      inputs: [1.0],
      weights: [],
      biases: [],
    }

    const res = computeForwardPass(state)
    expect(res.isValid).toBe(false)
    expect(res.error).toMatch(/at least an input layer and an output layer/i)
  })
})
