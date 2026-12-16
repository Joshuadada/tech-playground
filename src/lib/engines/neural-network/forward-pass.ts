import { computeActivation } from './activations'
import type {
  ForwardPassResult,
  ForwardPassStep,
  LayerArchitecture,
  NeuralNetworkState,
  ProductTerm,
} from './types'

/**
 * Validates input vector for finite numbers and dimension match.
 */
export function validateInputs(
  inputs: number[],
  expectedCount: number
): { isValid: boolean; error?: string } {
  if (!Array.isArray(inputs)) {
    return { isValid: false, error: 'Inputs must be an array of numbers.' }
  }
  if (inputs.length !== expectedCount) {
    return {
      isValid: false,
      error: `Input dimension mismatch: expected ${expectedCount} values, received ${inputs.length}.`,
    }
  }
  for (let i = 0; i < inputs.length; i++) {
    const val = inputs[i]
    if (typeof val !== 'number' || !Number.isFinite(val)) {
      return {
        isValid: false,
        error: `Input at index ${i} is not a finite number (${String(val)}).`,
      }
    }
  }
  return { isValid: true }
}

/**
 * Calculates a single neuron's weighted sum:
 * z = sum(weight_i * input_i) + bias
 */
export function calculateWeightedSum(inputs: number[], weights: number[], bias: number): number {
  if (inputs.length !== weights.length) {
    throw new Error(
      `Dimension mismatch in weighted sum: ${inputs.length} inputs vs ${weights.length} weights.`
    )
  }

  let sum = Number.isFinite(bias) ? bias : 0
  for (let i = 0; i < inputs.length; i++) {
    const inputVal = inputs[i] ?? 0
    const weightVal = weights[i] ?? 0
    const term = inputVal * weightVal
    if (Number.isFinite(term)) {
      sum += term
    }
  }

  return Number.isFinite(sum) ? sum : 0
}

/**
 * Pure forward propagation through an arbitrary dense feedforward neural network.
 */
export function computeForwardPass(state: NeuralNetworkState): ForwardPassResult {
  const { layers, weights, biases, inputs } = state

  // Basic architecture validation
  if (!layers || layers.length < 2) {
    return {
      inputs: inputs ?? [],
      layerOutputs: [],
      layerWeightedSums: [],
      steps: [],
      finalPrediction: [],
      isValid: false,
      error: 'Network must contain at least an input layer and an output layer.',
    }
  }

  const inputLayer = layers[0]
  if (!inputLayer) {
    return {
      inputs: inputs ?? [],
      layerOutputs: [],
      layerWeightedSums: [],
      steps: [],
      finalPrediction: [],
      isValid: false,
      error: 'Input layer is missing.',
    }
  }

  const inputValidation = validateInputs(inputs, inputLayer.neuronCount)
  if (!inputValidation.isValid) {
    return {
      inputs: inputs ?? [],
      layerOutputs: [],
      layerWeightedSums: [],
      steps: [],
      finalPrediction: [],
      isValid: false,
      error: inputValidation.error,
    }
  }

  // Layer 0 (Input layer) outputs are the normalized/clamped input values
  const layerOutputs: number[][] = [inputs.map((val) => (Number.isFinite(val) ? val : 0))]
  const layerWeightedSums: (number[] | null)[] = [null] // input layer has no weighted sums
  const steps: ForwardPassStep[] = []
  let globalStepCounter = 0

  // Iterate layer by layer
  for (let l = 1; l < layers.length; l++) {
    const currentLayer = layers[l]
    if (!currentLayer) continue

    const prevLayerOutputs = layerOutputs[l - 1] ?? []
    const layerWeights = weights[l - 1] // weights connecting layer l-1 to layer l
    const layerBiases = biases[l - 1] // biases for layer l

    if (!layerWeights || !layerBiases) {
      return {
        inputs,
        layerOutputs,
        layerWeightedSums,
        steps,
        finalPrediction: [],
        isValid: false,
        error: `Weight or bias configuration missing for layer ${l}.`,
      }
    }

    const currentLayerOutputs: number[] = []
    const currentLayerWeightedSums: number[] = []

    for (let j = 0; j < currentLayer.neuronCount; j++) {
      const neuronWeights = layerWeights[j]
      const neuronBias = layerBiases[j] ?? 0

      if (!neuronWeights || neuronWeights.length !== prevLayerOutputs.length) {
        return {
          inputs,
          layerOutputs,
          layerWeightedSums,
          steps,
          finalPrediction: [],
          isValid: false,
          error: `Weight dimension mismatch at layer ${l}, neuron ${j}.`,
        }
      }

      // Compute weighted sum: z = sum(w * x) + b
      const productTerms: ProductTerm[] = []
      let zSum = Number.isFinite(neuronBias) ? neuronBias : 0

      for (let i = 0; i < prevLayerOutputs.length; i++) {
        const inp = prevLayerOutputs[i] ?? 0
        const wt = neuronWeights[i] ?? 0
        const prod = inp * wt
        if (Number.isFinite(prod)) {
          zSum += prod
        }

        const prevLayer = layers[l - 1]
        const sourceLabel = prevLayer?.type === 'input' ? `x${i + 1}` : `h${l - 1},${i + 1}`

        productTerms.push({
          input: inp,
          weight: wt,
          product: Number.isFinite(prod) ? prod : 0,
          sourceNeuronLabel: sourceLabel,
        })
      }

      const z = Number.isFinite(zSum) ? zSum : 0
      const a = computeActivation(currentLayer.activation, z)

      currentLayerWeightedSums.push(z)
      currentLayerOutputs.push(a)

      // Step trace for step-by-step educational visualization
      const neuronLabel = currentLayer.type === 'output' ? `y${j + 1}` : `h${l},${j + 1}`
      const neuronId = `layer-${l}-neuron-${j}`

      steps.push({
        stepIndex: globalStepCounter++,
        layerIndex: l,
        neuronIndex: j,
        neuronId,
        neuronLabel,
        layerLabel: currentLayer.label,
        inputs: [...prevLayerOutputs],
        weights: [...neuronWeights],
        bias: neuronBias,
        productTerms,
        weightedSum: z,
        activationFunction: currentLayer.activation,
        activationOutput: a,
      })
    }

    layerOutputs.push(currentLayerOutputs)
    layerWeightedSums.push(currentLayerWeightedSums)
  }

  const outputLayerIndex = layers.length - 1
  const finalPrediction = layerOutputs[outputLayerIndex] ?? []

  return {
    inputs,
    layerOutputs,
    layerWeightedSums,
    steps,
    finalPrediction,
    isValid: true,
  }
}

/**
 * Generate sensible default initial weights and biases for a given architecture.
 * Uses normalized weights (e.g. between -1.0 and 1.0) with clean rounding.
 */
export function createDefaultWeightsAndBiases(layers: LayerArchitecture[]): {
  weights: number[][][]
  biases: number[][]
} {
  const weights: number[][][] = []
  const biases: number[][] = []

  for (let l = 1; l < layers.length; l++) {
    const prevCount = layers[l - 1]?.neuronCount ?? 1
    const currentCount = layers[l]?.neuronCount ?? 1

    const layerWeights: number[][] = []
    const layerBiases: number[] = []

    for (let j = 0; j < currentCount; j++) {
      const neuronWeights: number[] = []
      for (let i = 0; i < prevCount; i++) {
        // Deterministic, diverse default weights for educational legibility
        const val = ((i + 1) * 0.4 - (j + 1) * 0.3) % 1.2
        neuronWeights.push(Number(val.toFixed(2)))
      }
      layerWeights.push(neuronWeights)
      // Small bias default
      layerBiases.push(Number((j * 0.1 - 0.1).toFixed(2)))
    }

    weights.push(layerWeights)
    biases.push(layerBiases)
  }

  return { weights, biases }
}
