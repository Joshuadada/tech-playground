/**
 * Reactive State Management for Neural Network Training (Svelte 5 Runes).
 *
 * Coordinates:
 * - Dataset integration from datasetExplorerStore
 * - Architecture & hyperparameter configuration
 * - Training lifecycle (idle, running, paused, completed)
 * - Animated multi-epoch loop or step-by-step single epoch execution
 * - Real-time metrics collection (train/val loss, train/val accuracy)
 * - 2D Decision boundary spatial field calculation
 * - Sample prediction inspection and parameter change diffs
 */

import { datasetExplorerStore } from './dataset-explorer-state.svelte'
import {
  initializeNetworkParameters,
  stepEpoch,
  evaluateDataset,
  computeDecisionBoundaryGrid,
  type EpochMetrics,
  type LossFunctionName,
  type NeuralNetworkState,
  type SamplePrediction,
  type TrainingHyperparameters,
  type DecisionBoundaryGrid,
} from '../../engines/training'
import type { LayerArchitecture } from '../../engines/neural-network/types'

export type TrainingStatus = 'idle' | 'running' | 'paused' | 'completed'
export type TrainingSpeed = 'slow' | 'normal' | 'fast'

export interface ArchitecturePreset {
  id: string
  name: string
  description: string
  layers: LayerArchitecture[]
  defaultLearningRate: number
  defaultEpochs: number
}

export const TRAINING_ARCHITECTURE_PRESETS: ArchitecturePreset[] = [
  {
    id: 'xor-mlp-sigmoid',
    name: 'XOR Benchmark Solver (2-4-1 Sigmoid)',
    description:
      '1 hidden layer with 4 sigmoid neurons. Proven to reliably solve XOR non-linear separation.',
    defaultLearningRate: 0.8,
    defaultEpochs: 250,
    layers: [
      { id: 'l0', type: 'input', neuronCount: 2, activation: 'linear', label: 'Inputs' },
      { id: 'l1', type: 'hidden', neuronCount: 4, activation: 'sigmoid', label: 'Hidden Layer' },
      { id: 'l2', type: 'output', neuronCount: 1, activation: 'sigmoid', label: 'Output' },
    ],
  },
  {
    id: 'xor-mlp-relu',
    name: 'Fast ReLU Learner (2-4-1 ReLU)',
    description:
      'Uses ReLU activations in the hidden layer with He initialisation for faster gradient flow.',
    defaultLearningRate: 0.2,
    defaultEpochs: 200,
    layers: [
      { id: 'l0', type: 'input', neuronCount: 2, activation: 'linear', label: 'Inputs' },
      { id: 'l1', type: 'hidden', neuronCount: 4, activation: 'relu', label: 'Hidden Layer' },
      { id: 'l2', type: 'output', neuronCount: 1, activation: 'sigmoid', label: 'Output' },
    ],
  },
  {
    id: 'deep-mlp',
    name: 'Deep Two-Layer Network (2-4-3-1)',
    description:
      'Two dense hidden layers for highly complex non-linear geometry like concentric circles and spirals.',
    defaultLearningRate: 0.5,
    defaultEpochs: 300,
    layers: [
      { id: 'l0', type: 'input', neuronCount: 2, activation: 'linear', label: 'Inputs' },
      { id: 'l1', type: 'hidden', neuronCount: 4, activation: 'sigmoid', label: 'Hidden 1' },
      { id: 'l2', type: 'hidden', neuronCount: 3, activation: 'sigmoid', label: 'Hidden 2' },
      { id: 'l3', type: 'output', neuronCount: 1, activation: 'sigmoid', label: 'Output' },
    ],
  },
  {
    id: 'linear-perceptron',
    name: 'Single Linear Neuron (2-1 Perceptron)',
    description:
      'No hidden layers. Demonstrates linear decision boundaries. Solves linearly separable data but cannot solve XOR.',
    defaultLearningRate: 0.3,
    defaultEpochs: 100,
    layers: [
      { id: 'l0', type: 'input', neuronCount: 2, activation: 'linear', label: 'Inputs' },
      { id: 'l1', type: 'output', neuronCount: 1, activation: 'sigmoid', label: 'Output' },
    ],
  },
]

export class TrainingLabStore {
  // Configuration State
  selectedPresetId = $state<string>('xor-mlp-sigmoid')
  layers = $state<LayerArchitecture[]>(TRAINING_ARCHITECTURE_PRESETS[0]!.layers)
  learningRate = $state<number>(0.8)
  totalEpochs = $state<number>(250)
  lossFunction = $state<LossFunctionName>('binary-cross-entropy')
  seed = $state<number>(101)
  speed = $state<TrainingSpeed>('normal')

  // Runtime Training State
  currentEpoch = $state<number>(0)
  status = $state<TrainingStatus>('idle')
  history = $state<EpochMetrics[]>([])
  private selectedPredictionId = $state<string | null>(null)

  // Parameters
  initialState = $state<NeuralNetworkState>({
    layers: TRAINING_ARCHITECTURE_PRESETS[0]!.layers,
    weights: [],
    biases: [],
    inputs: [0, 0],
  })

  currentState = $state<NeuralNetworkState>({
    layers: TRAINING_ARCHITECTURE_PRESETS[0]!.layers,
    weights: [],
    biases: [],
    inputs: [0, 0],
  })

  // Decision Boundary Grid cache
  decisionGrid = $state<DecisionBoundaryGrid | null>(null)

  // Timer reference for animation
  private animationTimer: number | null = null

  constructor() {
    this.resetParameters()
    datasetExplorerStore.onDatasetChange(() => {
      this.resetParameters()
    })
  }

  // Derived training dataset partitions
  trainData = $derived(datasetExplorerStore.split.train)
  valData = $derived(datasetExplorerStore.split.validation)
  testData = $derived(datasetExplorerStore.split.test)

  // Current metric summaries
  latestMetrics = $derived.by<EpochMetrics>(() => {
    if (this.history.length === 0) {
      return {
        epoch: 0,
        trainLoss: 0,
        valLoss: 0,
        trainAccuracy: 0,
        valAccuracy: 0,
        learningRate: this.learningRate,
      }
    }
    return this.history[this.history.length - 1]!
  })

  // Live predictions on the current training partition
  predictions = $derived.by<SamplePrediction[]>(() => {
    if (this.currentState.weights.length === 0 || this.trainData.length === 0) {
      return []
    }
    const evalRes = evaluateDataset(this.currentState, this.trainData, this.lossFunction)
    return evalRes.predictions
  })

  // Live predictions on the validation partition
  valPredictions = $derived.by<SamplePrediction[]>(() => {
    if (this.currentState.weights.length === 0 || this.valData.length === 0) {
      return []
    }
    const evalRes = evaluateDataset(this.currentState, this.valData, this.lossFunction)
    return evalRes.predictions
  })

  // Combined train + validation predictions for interactive decision boundary inspection
  allPredictions = $derived.by<SamplePrediction[]>(() => [
    ...this.predictions,
    ...this.valPredictions,
  ])

  // Currently selected sample prediction (updates live as weights change during training)
  selectedPrediction = $derived.by<SamplePrediction | null>(() => {
    if (!this.selectedPredictionId) return null
    return this.allPredictions.find((p) => p.id === this.selectedPredictionId) ?? null
  })

  /**
   * Resets network weights and biases to initial values using current seed.
   */
  resetParameters(): void {
    this.stopAnimation()
    const { weights, biases } = initializeNetworkParameters(this.layers, this.seed)

    const baseState: NeuralNetworkState = {
      layers: this.layers,
      weights,
      biases,
      inputs: [0, 0],
    }

    this.initialState = JSON.parse(JSON.stringify(baseState))
    this.currentState = JSON.parse(JSON.stringify(baseState))
    this.currentEpoch = 0
    this.status = 'idle'
    this.history = []
    this.selectedPredictionId = null

    // Compute initial pre-training evaluation
    if (this.trainData.length > 0) {
      const trainEval = evaluateDataset(this.currentState, this.trainData, this.lossFunction)
      const valEval = evaluateDataset(this.currentState, this.valData, this.lossFunction)
      this.history = [
        {
          epoch: 0,
          trainLoss: trainEval.loss,
          valLoss: valEval.loss,
          trainAccuracy: trainEval.accuracy,
          valAccuracy: valEval.accuracy,
          learningRate: this.learningRate,
        },
      ]
      this.decisionGrid = computeDecisionBoundaryGrid(this.currentState, 26)
    }
  }

  loadPreset(presetId: string): void {
    const preset = TRAINING_ARCHITECTURE_PRESETS.find((p) => p.id === presetId)
    if (!preset) return

    this.selectedPresetId = preset.id
    this.layers = JSON.parse(JSON.stringify(preset.layers))
    this.learningRate = preset.defaultLearningRate
    this.totalEpochs = preset.defaultEpochs
    this.resetParameters()
  }

  setLearningRate(lr: number): void {
    if (Number.isFinite(lr) && lr > 0) {
      this.learningRate = Math.round(lr * 100) / 100
    }
  }

  setTotalEpochs(epochs: number): void {
    if (Number.isInteger(epochs)) {
      this.totalEpochs = Math.min(1000, Math.max(10, epochs))
    }
  }

  setSeed(newSeed: number): void {
    if (Number.isFinite(newSeed)) {
      this.seed = Math.floor(Math.abs(newSeed)) || 1
      this.resetParameters()
    }
  }

  shuffleSeed(): void {
    this.seed = Math.floor(Math.random() * 90000) + 100
    this.resetParameters()
  }

  /**
   * Performs exactly one epoch step of gradient descent.
   */
  stepOnce(): void {
    if (this.currentEpoch >= this.totalEpochs) {
      this.status = 'completed'
      return
    }

    if (this.trainData.length === 0) return

    const nextEpoch = this.currentEpoch + 1
    const config: TrainingHyperparameters = {
      learningRate: this.learningRate,
      epochs: 1,
      lossFunction: this.lossFunction,
      seed: this.seed,
    }

    const stepResult = stepEpoch(this.currentState, this.trainData, this.valData, config, nextEpoch)

    this.currentState = stepResult.nextState
    this.currentEpoch = nextEpoch
    this.history = [...this.history, stepResult.metrics]

    // Recalculate decision boundary grid
    this.decisionGrid = computeDecisionBoundaryGrid(this.currentState, 26)

    if (this.currentEpoch >= this.totalEpochs) {
      this.status = 'completed'
      this.stopAnimation()
    }
  }

  /**
   * Starts or resumes training loop.
   */
  startTraining(): void {
    if (this.currentEpoch >= this.totalEpochs) {
      this.resetParameters()
    }

    this.status = 'running'
    this.runAnimationLoop()
  }

  pauseTraining(): void {
    this.status = 'paused'
    this.stopAnimation()
    this.decisionGrid = computeDecisionBoundaryGrid(this.currentState, 28)
  }

  private stopAnimation(): void {
    if (this.animationTimer !== null) {
      clearInterval(this.animationTimer)
      this.animationTimer = null
    }
  }

  private runAnimationLoop(): void {
    this.stopAnimation()

    // Determine interval and steps per frame based on speed
    let intervalMs = 20
    let stepsPerTick = 1

    if (this.speed === 'slow') {
      intervalMs = 120
      stepsPerTick = 1
    } else if (this.speed === 'normal') {
      intervalMs = 30
      stepsPerTick = 2
    } else if (this.speed === 'fast') {
      intervalMs = 16
      stepsPerTick = 5
    }

    this.animationTimer = window.setInterval(() => {
      if (this.status !== 'running') {
        this.stopAnimation()
        return
      }

      for (let s = 0; s < stepsPerTick; s++) {
        if (this.currentEpoch >= this.totalEpochs) {
          this.status = 'completed'
          this.stopAnimation()
          this.decisionGrid = computeDecisionBoundaryGrid(this.currentState, 28)
          return
        }

        const nextEpoch = this.currentEpoch + 1
        const config: TrainingHyperparameters = {
          learningRate: this.learningRate,
          epochs: 1,
          lossFunction: this.lossFunction,
          seed: this.seed,
        }

        const stepResult = stepEpoch(
          this.currentState,
          this.trainData,
          this.valData,
          config,
          nextEpoch
        )

        this.currentState = stepResult.nextState
        this.currentEpoch = nextEpoch
        this.history = [...this.history, stepResult.metrics]
      }

      // Periodically update decision boundary grid (every ~5 epochs to optimize rendering)
      if (this.currentEpoch % 6 === 0 || this.currentEpoch >= this.totalEpochs) {
        this.decisionGrid = computeDecisionBoundaryGrid(this.currentState, 24)
      }
    }, intervalMs)
  }

  selectPrediction(prediction: SamplePrediction | null): void {
    this.selectedPredictionId = prediction?.id ?? null
  }
}

export const trainingLabStore = new TrainingLabStore()
