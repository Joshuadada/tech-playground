import type { ActivationFunctionName } from './activations'

export type LayerType = 'input' | 'hidden' | 'output'

export interface LayerArchitecture {
  id: string
  type: LayerType
  neuronCount: number
  activation: ActivationFunctionName
  label: string
}

export interface ProductTerm {
  input: number
  weight: number
  product: number
  sourceNeuronLabel: string
}

export interface ForwardPassStep {
  stepIndex: number
  layerIndex: number
  neuronIndex: number
  neuronId: string
  neuronLabel: string
  layerLabel: string
  inputs: number[]
  weights: number[]
  bias: number
  productTerms: ProductTerm[]
  weightedSum: number
  activationFunction: ActivationFunctionName
  activationOutput: number
}

export interface ForwardPassResult {
  inputs: number[]
  layerOutputs: number[][]
  layerWeightedSums: (number[] | null)[]
  steps: ForwardPassStep[]
  finalPrediction: number[]
  isValid: boolean
  error?: string
}

export interface NeuralNetworkState {
  layers: LayerArchitecture[]
  // weights[layerIndex][targetNeuronIndex][sourceNeuronIndex]
  // layerIndex 0 is connection between Layer 0 and Layer 1
  weights: number[][][]
  // biases[layerIndex - 1][neuronIndex]
  // layerIndex 1 (first hidden or output layer) is index 0
  biases: number[][]
  inputs: number[]
}

export interface NetworkPreset {
  id: string
  name: string
  description: string
  layers: LayerArchitecture[]
  inputs: number[]
  weights: number[][][]
  biases: number[][]
}
