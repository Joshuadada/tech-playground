import { describe, it, expect } from 'vitest'
import { initializeNetworkParameters } from './parameter-init'
import type { LayerArchitecture } from '../neural-network/types'

describe('Parameter Initialisation Engine', () => {
  const sampleArchitecture: LayerArchitecture[] = [
    { id: 'l0', type: 'input', neuronCount: 2, activation: 'linear', label: 'Inputs' },
    { id: 'l1', type: 'hidden', neuronCount: 4, activation: 'relu', label: 'Hidden Layer 1' },
    { id: 'l2', type: 'output', neuronCount: 1, activation: 'sigmoid', label: 'Output' },
  ]

  it('generates weight and bias matrices matching layer dimensions', () => {
    const { weights, biases } = initializeNetworkParameters(sampleArchitecture, 42)

    // weights has L - 1 matrices
    expect(weights).toHaveLength(2)
    // weights[0]: connecting Layer 0 (2 neurons) to Layer 1 (4 neurons) => 4 x 2 matrix
    expect(weights[0]).toHaveLength(4)
    expect(weights[0]![0]).toHaveLength(2)

    // weights[1]: connecting Layer 1 (4 neurons) to Layer 2 (1 neuron) => 1 x 4 matrix
    expect(weights[1]).toHaveLength(1)
    expect(weights[1]![0]).toHaveLength(4)

    // biases has L - 1 vectors
    expect(biases).toHaveLength(2)
    expect(biases[0]).toHaveLength(4)
    expect(biases[1]).toHaveLength(1)
  })

  it('produces identical parameters when given the same seed', () => {
    const runA = initializeNetworkParameters(sampleArchitecture, 12345)
    const runB = initializeNetworkParameters(sampleArchitecture, 12345)

    expect(runA.weights).toEqual(runB.weights)
    expect(runA.biases).toEqual(runB.biases)
  })

  it('produces different parameters when given different seeds', () => {
    const runA = initializeNetworkParameters(sampleArchitecture, 111)
    const runB = initializeNetworkParameters(sampleArchitecture, 999)

    expect(runA.weights[0]![0]).not.toEqual(runB.weights[0]![0])
  })

  it('throws error for architectures with fewer than 2 layers', () => {
    const invalidArch: LayerArchitecture[] = [
      { id: 'l0', type: 'input', neuronCount: 2, activation: 'linear', label: 'Inputs' },
    ]
    expect(() => initializeNetworkParameters(invalidArch, 42)).toThrow(
      /at least an input and an output layer/i
    )
  })
})
