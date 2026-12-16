/**
 * Training Engine Type Definitions and Mathematical Contracts.
 *
 * Strongly-typed models for neural network parameter gradients, loss functions,
 * epoch metric collection, decision boundary grids, and evaluation records.
 */

export type LossFunctionName = 'binary-cross-entropy' | 'mean-squared-error'

export type WeightInitStrategy = 'xavier' | 'he' | 'uniform'

/**
 * Gradients computed via backpropagation across all layers.
 * Dimensions mirror NeuralNetworkState:
 * - weightGradients[layerIndex][targetNeuronIndex][sourceNeuronIndex] = dL / dW
 * - biasGradients[layerIndex][targetNeuronIndex] = dL / db
 */
export interface NetworkGradients {
  weightGradients: number[][][]
  biasGradients: number[][]
}

/**
 * Hyperparameter settings for a training run.
 */
export interface TrainingHyperparameters {
  learningRate: number
  epochs: number
  batchSize?: number
  lossFunction: LossFunctionName
  seed: number
  initStrategy?: WeightInitStrategy
}

/**
 * Metric snapshot computed at the end of each training epoch.
 */
export interface EpochMetrics {
  epoch: number
  trainLoss: number
  valLoss: number
  trainAccuracy: number
  valAccuracy: number
  learningRate: number
}

/**
 * Complete training run log containing epoch metrics and convergence results.
 */
export interface TrainingHistory {
  epochs: EpochMetrics[]
  finalTrainLoss: number
  finalValLoss: number
  finalTrainAccuracy: number
  finalValAccuracy: number
  converged: boolean
  totalTimeMs: number
}

/**
 * Prediction record for a single sample evaluated by the neural network.
 */
export interface SamplePrediction {
  id: string
  features: [number, number]
  actualLabel: number
  predictedProbability: number
  predictedClass: number
  isCorrect: boolean
  loss: number
}

/**
 * Spatial coordinate point for decision boundary rendering.
 */
export interface DecisionBoundaryPoint {
  x: number
  y: number
  probability: number
  predictedClass: number
}

/**
 * Regular 2D spatial grid representing the continuous decision field.
 */
export interface DecisionBoundaryGrid {
  resolution: number
  bounds: {
    xMin: number
    xMax: number
    yMin: number
    yMax: number
  }
  points: DecisionBoundaryPoint[]
}
