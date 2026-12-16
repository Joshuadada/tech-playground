import { describe, it, expect } from 'vitest'
import { stepEpoch, trainNetwork, computeDecisionBoundaryGrid } from './training-engine'
import { generateLinearlySeparable, generateXOR } from './dataset-generators'
import { initializeNetworkParameters } from './parameter-init'
import { splitDataset } from './dataset-splitting'
import type { LayerArchitecture, NeuralNetworkState } from '../neural-network/types'
import type { TrainingHyperparameters } from './training-types'

describe('Training Engine Orchestration & Convergence', () => {
  describe('Single Epoch Step', () => {
    const linearArch: LayerArchitecture[] = [
      { id: 'l0', type: 'input', neuronCount: 2, activation: 'linear', label: 'In' },
      { id: 'l1', type: 'output', neuronCount: 1, activation: 'sigmoid', label: 'Out' },
    ]

    const dataset = generateLinearlySeparable({ sampleCount: 60, seed: 42 })
    const split = splitDataset(dataset, { train: 0.7, validation: 0.3, test: 0.0 }, 42)

    const initParams = initializeNetworkParameters(linearArch, 123)
    const initialState: NeuralNetworkState = {
      layers: linearArch,
      weights: initParams.weights,
      biases: initParams.biases,
      inputs: [0, 0],
    }

    const config: TrainingHyperparameters = {
      learningRate: 0.1,
      epochs: 1,
      lossFunction: 'binary-cross-entropy',
      seed: 123,
    }

    it('updates parameters and returns valid epoch metrics', () => {
      const result = stepEpoch(initialState, split.train, split.validation, config, 1)

      expect(result.nextState.weights).not.toEqual(initialState.weights)
      expect(result.metrics.epoch).toBe(1)
      expect(result.metrics.trainLoss).toBeGreaterThan(0)
      expect(result.metrics.trainAccuracy).toBeGreaterThanOrEqual(0)
      expect(result.metrics.trainAccuracy).toBeLessThanOrEqual(1)
    })
  })

  describe('Linearly Separable Benchmark Convergence', () => {
    it('successfully trains a linear classifier to >= 95% accuracy on Linearly Separable data', () => {
      const arch: LayerArchitecture[] = [
        { id: 'l0', type: 'input', neuronCount: 2, activation: 'linear', label: 'In' },
        { id: 'l1', type: 'output', neuronCount: 1, activation: 'sigmoid', label: 'Out' },
      ]

      const dataset = generateLinearlySeparable({ sampleCount: 100, seed: 42, noise: 0.3 })
      const split = splitDataset(dataset, { train: 0.7, validation: 0.3, test: 0.0 }, 42)

      const initParams = initializeNetworkParameters(arch, 42)
      const initialState: NeuralNetworkState = {
        layers: arch,
        weights: initParams.weights,
        biases: initParams.biases,
        inputs: [0, 0],
      }

      const config: TrainingHyperparameters = {
        learningRate: 0.3,
        epochs: 60,
        lossFunction: 'binary-cross-entropy',
        seed: 42,
      }

      const { history } = trainNetwork(initialState, split.train, split.validation, config)

      // Loss should strictly decrease
      const firstLoss = history.epochs[0]!.trainLoss
      const finalLoss = history.finalTrainLoss
      expect(finalLoss).toBeLessThan(firstLoss)

      // Accuracy should reach >= 95%
      expect(history.finalTrainAccuracy).toBeGreaterThanOrEqual(0.95)
      expect(history.finalValAccuracy).toBeGreaterThanOrEqual(0.9)
    })
  })

  describe('XOR Benchmark Convergence (The Classic Non-Linear Test)', () => {
    it('successfully trains a Multi-Layer Perceptron (2-4-1) to learn XOR (>= 95% accuracy)', () => {
      // 2 inputs -> 1 hidden layer with 4 sigmoid neurons -> 1 sigmoid output neuron
      const xorArch: LayerArchitecture[] = [
        { id: 'l0', type: 'input', neuronCount: 2, activation: 'linear', label: 'Inputs' },
        { id: 'l1', type: 'hidden', neuronCount: 4, activation: 'sigmoid', label: 'Hidden Layer' },
        { id: 'l2', type: 'output', neuronCount: 1, activation: 'sigmoid', label: 'Output' },
      ]

      const dataset = generateXOR({ sampleCount: 120, seed: 101, noise: 0.25 })
      const split = splitDataset(dataset, { train: 0.75, validation: 0.25, test: 0.0 }, 101)

      const initParams = initializeNetworkParameters(xorArch, 101, 'xavier')
      const initialState: NeuralNetworkState = {
        layers: xorArch,
        weights: initParams.weights,
        biases: initParams.biases,
        inputs: [0, 0],
      }

      const config: TrainingHyperparameters = {
        learningRate: 0.8,
        epochs: 250,
        lossFunction: 'binary-cross-entropy',
        seed: 101,
      }

      const { history, finalState } = trainNetwork(
        initialState,
        split.train,
        split.validation,
        config
      )

      // Final train accuracy must solve XOR
      expect(history.finalTrainAccuracy).toBeGreaterThanOrEqual(0.95)
      expect(history.finalTrainLoss).toBeLessThan(0.3)

      // Ensure weights genuinely changed from initial state
      expect(finalState.weights).not.toEqual(initialState.weights)
    })
  })

  describe('Dataset Partition Isolation & Immutability', () => {
    it('never mutates training or validation datasets during training', () => {
      const arch: LayerArchitecture[] = [
        { id: 'l0', type: 'input', neuronCount: 2, activation: 'linear', label: 'In' },
        { id: 'l1', type: 'output', neuronCount: 1, activation: 'sigmoid', label: 'Out' },
      ]
      const dataset = generateLinearlySeparable({ sampleCount: 40, seed: 7 })
      const split = splitDataset(dataset, { train: 0.7, validation: 0.3, test: 0.0 }, 7)

      const valCopy = JSON.parse(JSON.stringify(split.validation))
      const trainCopy = JSON.parse(JSON.stringify(split.train))

      const initParams = initializeNetworkParameters(arch, 7)
      const initialState: NeuralNetworkState = {
        layers: arch,
        weights: initParams.weights,
        biases: initParams.biases,
        inputs: [0, 0],
      }

      trainNetwork(initialState, split.train, split.validation, {
        learningRate: 0.1,
        epochs: 10,
        lossFunction: 'binary-cross-entropy',
        seed: 7,
      })

      expect(split.validation).toEqual(valCopy)
      expect(split.train).toEqual(trainCopy)
    })
  })

  describe('Decision Boundary Grid Evaluation', () => {
    it('evaluates a regular Cartesian grid across spatial bounds', () => {
      const arch: LayerArchitecture[] = [
        { id: 'l0', type: 'input', neuronCount: 2, activation: 'linear', label: 'In' },
        { id: 'l1', type: 'output', neuronCount: 1, activation: 'sigmoid', label: 'Out' },
      ]
      const state: NeuralNetworkState = {
        layers: arch,
        weights: [[[1.0, 1.0]]],
        biases: [[0.0]],
        inputs: [0, 0],
      }

      const grid = computeDecisionBoundaryGrid(state, 10, {
        xMin: -2,
        xMax: 2,
        yMin: -2,
        yMax: 2,
      })

      // 10x10 resolution = 100 points
      expect(grid.points).toHaveLength(100)
      for (const pt of grid.points) {
        expect(pt.probability).toBeGreaterThanOrEqual(0)
        expect(pt.probability).toBeLessThanOrEqual(1)
        expect([0, 1]).toContain(pt.predictedClass)
      }
    })
  })
})
