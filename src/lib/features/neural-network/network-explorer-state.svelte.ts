import {
  computeForwardPass,
  createDefaultWeightsAndBiases,
} from '../../engines/neural-network/forward-pass'
import { PRESET_NETWORKS } from '../../engines/neural-network/presets'
import type { ActivationFunctionName } from '../../engines/neural-network/activations'
import type {
  ForwardPassResult,
  ForwardPassStep,
  LayerArchitecture,
  NeuralNetworkState,
} from '../../engines/neural-network/types'

export type PlaybackSpeed = 'slow' | 'normal' | 'fast'

const SPEED_INTERVALS: Record<PlaybackSpeed, number> = {
  slow: 1400,
  normal: 700,
  fast: 300,
}

class NetworkExplorerStore {
  // Network configuration state
  layers = $state<LayerArchitecture[]>(JSON.parse(JSON.stringify(PRESET_NETWORKS[1]!.layers)))
  inputs = $state<number[]>([...PRESET_NETWORKS[1]!.inputs])
  weights = $state<number[][][]>(JSON.parse(JSON.stringify(PRESET_NETWORKS[1]!.weights)))
  biases = $state<number[][]>(JSON.parse(JSON.stringify(PRESET_NETWORKS[1]!.biases)))
  selectedPresetId = $state<string>('feature-extractor')

  // Interactive selection state
  selectedNeuron = $state<{ layerIndex: number; neuronIndex: number } | null>(null)
  selectedConnection = $state<{
    layerIndex: number
    targetNeuronIndex: number
    sourceNeuronIndex: number
  } | null>(null)

  // Simulation playback state
  activeStepIndex = $state<number>(-1) // -1 means finished/full network output view
  isPlaying = $state<boolean>(false)
  playbackSpeed = $state<PlaybackSpeed>('normal')
  private playbackTimer: ReturnType<typeof setInterval> | null = null

  // Active view tab in the explorer: 'visual' | 'table' | 'guide' | 'challenge'
  activeTab = $state<'visual' | 'table' | 'guide' | 'challenge'>('visual')

  // Real-time pure mathematical simulation computation
  forwardPass = $derived.by<ForwardPassResult>(() => {
    const state: NeuralNetworkState = {
      layers: $state.snapshot(this.layers),
      weights: $state.snapshot(this.weights),
      biases: $state.snapshot(this.biases),
      inputs: $state.snapshot(this.inputs),
    }
    return computeForwardPass(state)
  })

  // The step currently being animated or highlighted
  currentStep = $derived.by<ForwardPassStep | null>(() => {
    if (this.activeStepIndex < 0 || !this.forwardPass.steps.length) return null
    return this.forwardPass.steps[this.activeStepIndex] ?? null
  })

  /**
   * Load a preset architecture.
   */
  loadPreset(presetId: string): void {
    const preset = PRESET_NETWORKS.find((p) => p.id === presetId)
    if (!preset) return

    this.stopPlayback()
    this.layers = JSON.parse(JSON.stringify(preset.layers))
    this.inputs = [...preset.inputs]
    this.weights = JSON.parse(JSON.stringify(preset.weights))
    this.biases = JSON.parse(JSON.stringify(preset.biases))
    this.selectedPresetId = preset.id
    this.selectedNeuron = null
    this.selectedConnection = null
    this.activeStepIndex = -1
  }

  /**
   * Add a hidden layer (maximum 3 hidden layers for educational clarity).
   */
  addHiddenLayer(): void {
    const hiddenCount = this.layers.filter((l) => l.type === 'hidden').length
    if (hiddenCount >= 3) return

    this.stopPlayback()
    const newLayerId = `layer-hidden-${Date.now()}`
    const newLayer: LayerArchitecture = {
      id: newLayerId,
      type: 'hidden',
      neuronCount: 3,
      activation: 'relu',
      label: `Hidden Layer ${hiddenCount + 1}`,
    }

    // Insert before output layer
    const outputIdx = this.layers.length - 1
    const newLayers = [...this.layers]
    newLayers.splice(outputIdx, 0, newLayer)

    // Re-label hidden layers
    let hIdx = 1
    for (const layer of newLayers) {
      if (layer.type === 'hidden') {
        layer.label = `Hidden Layer ${hIdx++}`
      }
    }

    this.layers = newLayers
    const defaultParams = createDefaultWeightsAndBiases(newLayers)
    this.weights = defaultParams.weights
    this.biases = defaultParams.biases
    this.selectedPresetId = 'custom'
  }

  /**
   * Remove a hidden layer.
   */
  removeHiddenLayer(layerIndex: number): void {
    const targetLayer = this.layers[layerIndex]
    if (!targetLayer || targetLayer.type !== 'hidden') return

    this.stopPlayback()
    const newLayers = this.layers.filter((_, idx) => idx !== layerIndex)

    // Re-label
    let hIdx = 1
    for (const layer of newLayers) {
      if (layer.type === 'hidden') {
        layer.label = `Hidden Layer ${hIdx++}`
      }
    }

    this.layers = newLayers
    const defaultParams = createDefaultWeightsAndBiases(newLayers)
    this.weights = defaultParams.weights
    this.biases = defaultParams.biases
    this.selectedPresetId = 'custom'
    this.clearSelection()
  }

  /**
   * Increase or decrease neuron count in a specific layer.
   */
  updateNeuronCount(layerIndex: number, delta: number): void {
    const layer = this.layers[layerIndex]
    if (!layer) return

    const minNeurons = 1
    const maxNeurons = layer.type === 'input' ? 4 : layer.type === 'hidden' ? 5 : 3
    const newCount = Math.max(minNeurons, Math.min(maxNeurons, layer.neuronCount + delta))

    if (newCount === layer.neuronCount) return

    this.stopPlayback()
    layer.neuronCount = newCount

    // If input layer changed, adjust inputs array
    if (layer.type === 'input') {
      if (newCount > this.inputs.length) {
        this.inputs = [...this.inputs, 0.5]
      } else {
        this.inputs = this.inputs.slice(0, newCount)
      }
    }

    // Regenerate weights & biases cleanly
    const defaultParams = createDefaultWeightsAndBiases(this.layers)
    this.weights = defaultParams.weights
    this.biases = defaultParams.biases
    this.selectedPresetId = 'custom'
    this.clearSelection()
  }

  /**
   * Change layer activation function.
   */
  updateLayerActivation(layerIndex: number, activation: ActivationFunctionName): void {
    const layer = this.layers[layerIndex]
    if (!layer) return
    layer.activation = activation
    this.selectedPresetId = 'custom'
  }

  /**
   * Update an input value.
   */
  updateInput(index: number, value: number): void {
    if (index >= 0 && index < this.inputs.length) {
      this.inputs[index] = Number(value.toFixed(2))
    }
  }

  /**
   * Update a specific connection weight: weights[layerIndex][targetNeuronIndex][sourceNeuronIndex].
   */
  updateWeight(layerIndex: number, targetIdx: number, sourceIdx: number, value: number): void {
    const layerWeights = this.weights[layerIndex]
    if (!layerWeights) return
    const neuronWeights = layerWeights[targetIdx]
    if (!neuronWeights || sourceIdx >= neuronWeights.length) return

    neuronWeights[sourceIdx] = Number(value.toFixed(2))
    this.selectedPresetId = 'custom'
  }

  /**
   * Update a specific neuron bias: biases[layerIndex - 1][neuronIdx].
   */
  updateBias(layerIndex: number, neuronIdx: number, value: number): void {
    const biasIdx = layerIndex - 1
    const layerBiases = this.biases[biasIdx]
    if (!layerBiases || neuronIdx >= layerBiases.length) return

    layerBiases[neuronIdx] = Number(value.toFixed(2))
    this.selectedPresetId = 'custom'
  }

  /**
   * Randomize all weights and biases.
   */
  randomizeWeightsAndBiases(): void {
    this.stopPlayback()
    for (let l = 0; l < this.weights.length; l++) {
      const layerW = this.weights[l]!
      for (let j = 0; j < layerW.length; j++) {
        const neuronW = layerW[j]!
        for (let i = 0; i < neuronW.length; i++) {
          neuronW[i] = Number((Math.random() * 2 - 1).toFixed(2))
        }
      }
    }

    for (let l = 0; l < this.biases.length; l++) {
      const layerB = this.biases[l]!
      for (let j = 0; j < layerB.length; j++) {
        layerB[j] = Number((Math.random() * 0.8 - 0.4).toFixed(2))
      }
    }
    this.selectedPresetId = 'custom'
  }

  /**
   * Selection helpers.
   */
  selectNeuron(layerIndex: number, neuronIndex: number): void {
    this.selectedNeuron = { layerIndex, neuronIndex }
    this.selectedConnection = null
  }

  selectConnection(layerIndex: number, targetNeuronIndex: number, sourceNeuronIndex: number): void {
    this.selectedConnection = { layerIndex, targetNeuronIndex, sourceNeuronIndex }
    this.selectedNeuron = null
  }

  clearSelection(): void {
    this.selectedNeuron = null
    this.selectedConnection = null
  }

  /**
   * Simulation Playback controls.
   */
  play(): void {
    if (this.isPlaying) return

    const totalSteps = this.forwardPass.steps.length
    if (totalSteps === 0) return

    if (this.activeStepIndex >= totalSteps - 1 || this.activeStepIndex < 0) {
      this.activeStepIndex = 0
    }

    this.isPlaying = true
    this.startTimer()
  }

  pause(): void {
    this.stopPlayback()
  }

  stopPlayback(): void {
    this.isPlaying = false
    if (this.playbackTimer) {
      clearInterval(this.playbackTimer)
      this.playbackTimer = null
    }
  }

  stepForward(): void {
    this.stopPlayback()
    const totalSteps = this.forwardPass.steps.length
    if (this.activeStepIndex < totalSteps - 1) {
      this.activeStepIndex++
    } else {
      this.activeStepIndex = -1 // Full network overview
    }
  }

  stepBackward(): void {
    this.stopPlayback()
    if (this.activeStepIndex > 0) {
      this.activeStepIndex--
    } else if (this.activeStepIndex === -1) {
      this.activeStepIndex = this.forwardPass.steps.length - 1
    }
  }

  resetPlayback(): void {
    this.stopPlayback()
    this.activeStepIndex = -1
  }

  setPlaybackSpeed(speed: PlaybackSpeed): void {
    this.playbackSpeed = speed
    if (this.isPlaying) {
      this.stopPlayback()
      this.isPlaying = true
      this.startTimer()
    }
  }

  private startTimer(): void {
    const interval = SPEED_INTERVALS[this.playbackSpeed]
    this.playbackTimer = setInterval(() => {
      const totalSteps = this.forwardPass.steps.length
      if (this.activeStepIndex < totalSteps - 1) {
        this.activeStepIndex++
      } else {
        // Finished simulation walk-through
        this.activeStepIndex = -1
        this.stopPlayback()
      }
    }, interval)
  }
}

export const networkExplorerStore = new NetworkExplorerStore()
