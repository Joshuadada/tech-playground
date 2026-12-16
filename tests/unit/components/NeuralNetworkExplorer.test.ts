import { describe, it, expect, beforeEach } from 'vitest'
import { render, fireEvent } from '@testing-library/svelte'
import { networkExplorerStore } from '$lib/features/neural-network/network-explorer-state.svelte'
import PropagationPlayer from '$lib/features/neural-network/PropagationPlayer.svelte'
import NetworkSvgGraph from '$lib/features/neural-network/NetworkSvgGraph.svelte'

describe('Neural Network Explorer State Store', () => {
  beforeEach(() => {
    networkExplorerStore.loadPreset('single-neuron')
  })

  it('initializes with single-neuron preset correctly', () => {
    expect(networkExplorerStore.layers).toHaveLength(2)
    expect(networkExplorerStore.inputs).toEqual([1.0, 0.5])
    expect(networkExplorerStore.forwardPass.isValid).toBe(true)
    expect(networkExplorerStore.forwardPass.finalPrediction).toHaveLength(1)
    // z = 1.0 * 0.8 + 0.5 * -0.6 + 0.2 = 0.7 -> sigmoid(0.7) ≈ 0.668188
    expect(networkExplorerStore.forwardPass.finalPrediction[0]).toBeCloseTo(0.668188, 4)
  })

  it('dynamically recalculates when an input changes', () => {
    networkExplorerStore.updateInput(0, 0.0) // set x1 to 0
    // z = 0.0 * 0.8 + 0.5 * -0.6 + 0.2 = -0.1 -> sigmoid(-0.1) ≈ 0.47502
    expect(networkExplorerStore.forwardPass.finalPrediction[0]).toBeCloseTo(0.47502, 4)
  })

  it('dynamically recalculates when a weight changes', () => {
    networkExplorerStore.updateWeight(0, 0, 0, 1.2) // set w1 to 1.2
    // z = 1.0 * 1.2 + 0.5 * -0.6 + 0.2 = 1.1 -> sigmoid(1.1) ≈ 0.75026
    expect(networkExplorerStore.forwardPass.finalPrediction[0]).toBeCloseTo(0.75026, 4)
  })

  it('dynamically recalculates when a bias changes', () => {
    networkExplorerStore.updateBias(1, 0, 0.5) // change bias from 0.2 to 0.5
    // z = 1.0 * 0.8 + 0.5 * -0.6 + 0.5 = 1.0 -> sigmoid(1.0) ≈ 0.731059
    expect(networkExplorerStore.forwardPass.finalPrediction[0]).toBeCloseTo(0.731059, 4)
  })

  it('handles adding and removing hidden layers cleanly', () => {
    expect(networkExplorerStore.layers).toHaveLength(2)

    networkExplorerStore.addHiddenLayer()
    expect(networkExplorerStore.layers).toHaveLength(3)
    expect(networkExplorerStore.layers[1]?.type).toBe('hidden')
    expect(networkExplorerStore.forwardPass.isValid).toBe(true)

    // Remove the newly added hidden layer
    networkExplorerStore.removeHiddenLayer(1)
    expect(networkExplorerStore.layers).toHaveLength(2)
    expect(networkExplorerStore.forwardPass.isValid).toBe(true)
  })

  it('steps forward and resets simulation trace index', () => {
    expect(networkExplorerStore.activeStepIndex).toBe(-1)
    networkExplorerStore.stepForward()
    expect(networkExplorerStore.activeStepIndex).toBe(0)
    expect(networkExplorerStore.currentStep).not.toBeNull()

    networkExplorerStore.resetPlayback()
    expect(networkExplorerStore.activeStepIndex).toBe(-1)
    expect(networkExplorerStore.currentStep).toBeNull()
  })

  it('selects and deselects neurons and connections', () => {
    networkExplorerStore.selectNeuron(0, 1)
    expect(networkExplorerStore.selectedNeuron).toEqual({ layerIndex: 0, neuronIndex: 1 })
    expect(networkExplorerStore.selectedConnection).toBeNull()

    networkExplorerStore.selectConnection(0, 0, 1)
    expect(networkExplorerStore.selectedConnection).toEqual({
      layerIndex: 0,
      targetNeuronIndex: 0,
      sourceNeuronIndex: 1,
    })
    expect(networkExplorerStore.selectedNeuron).toBeNull()

    networkExplorerStore.clearSelection()
    expect(networkExplorerStore.selectedNeuron).toBeNull()
    expect(networkExplorerStore.selectedConnection).toBeNull()
  })
})

describe('Neural Network UI Components', () => {
  beforeEach(() => {
    networkExplorerStore.loadPreset('single-neuron')
  })

  it('renders PropagationPlayer with live prediction and step triggers', async () => {
    const { getByRole, getByText } = render(PropagationPlayer)

    expect(getByText(/Forward Propagation Tracer/i)).toBeInTheDocument()
    expect(getByRole('button', { name: /Run simulation/i })).toBeInTheDocument()
    expect(getByRole('button', { name: /Step forward/i })).toBeInTheDocument()

    // Step forward button triggers step mode
    const stepBtn = getByRole('button', { name: /Step forward/i })
    await fireEvent.click(stepBtn)

    expect(networkExplorerStore.activeStepIndex).toBe(0)
    expect(getByText(/Weighted Sum:/i)).toBeInTheDocument()
  })

  it('renders NetworkSvgGraph with SVG nodes and legend', () => {
    const { getByRole, getByText } = render(NetworkSvgGraph)

    expect(getByRole('img', { name: /Interactive Neural Network/i })).toBeInTheDocument()
    expect(getByText(/Positive Weight/i)).toBeInTheDocument()
    expect(getByText(/Negative Weight/i)).toBeInTheDocument()
    // Labels x1, x2, y1
    expect(getByText('x1')).toBeInTheDocument()
    expect(getByText('x2')).toBeInTheDocument()
    expect(getByText('y1')).toBeInTheDocument()
  })
})
