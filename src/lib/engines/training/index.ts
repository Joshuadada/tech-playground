/**
 * Model Training and Optimisation Engine Foundation.
 * Pure mathematical logic for:
 * - Deterministic synthetic dataset generation (Linearly Separable, XOR, Circle, Spiral)
 * - Pure dataset descriptive statistics
 * - Reproducible dataset splitting (Train / Validation / Test)
 * - Analytical backpropagation and gradient descent optimization
 * - Model training orchestration and decision boundary generation
 */

export * from './prng'
export * from './dataset-types'
export * from './dataset-generators'
export * from './dataset-statistics'
export * from './dataset-splitting'
export * from './training-types'
export * from './parameter-init'
export * from './loss-functions'
export * from './backpropagation'
export * from './gradient-descent'
export * from './training-engine'
export type { NeuralNetworkState, LayerArchitecture } from '../neural-network/types'

export interface TrainingMetricPoint {
  epoch: number
  loss: number
  accuracy?: number
  currentLearningRate: number
}
