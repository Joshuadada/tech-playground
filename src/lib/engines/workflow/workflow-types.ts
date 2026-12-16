/**
 * Workflow Engine Type Definitions and Mathematical Contracts.
 *
 * Defines the framework-agnostic AST representation for visual AI pipelines,
 * validation results, execution configurations, and progress reporting.
 */

import type { LayerArchitecture, NeuralNetworkState } from '../neural-network/types'
import type { DatasetId, DatasetSplit, SplitRatios } from '../training/dataset-types'
import type {
  DecisionBoundaryGrid,
  EpochMetrics,
  LossFunctionName,
  SamplePrediction,
  TrainingHistory,
  WeightInitStrategy,
} from '../training/training-types'

/**
 * Dataset configuration extracted from workflow blocks.
 */
export interface WorkflowDatasetConfig {
  datasetId: DatasetId
  sampleCount: number
  noise: number
  splitRatios: SplitRatios
}

/**
 * Neural network architecture configuration.
 */
export interface WorkflowArchitectureConfig {
  layers: LayerArchitecture[]
}

/**
 * Hyperparameters and optimization configuration.
 */
export interface WorkflowTrainingConfig {
  learningRate: number
  epochs: number
  lossFunction: LossFunctionName
  initStrategy: WeightInitStrategy
  seed: number
}

/**
 * Complete, compiled, framework-independent machine learning workflow configuration.
 */
export interface WorkflowConfig {
  id: string
  name: string
  dataset: WorkflowDatasetConfig
  architecture: WorkflowArchitectureConfig
  training: WorkflowTrainingConfig
  evaluateOnTest: boolean
}

/**
 * Human-readable validation error with pedagogical guidance for students.
 */
export interface WorkflowValidationError {
  code: string
  message: string
  explanation: string
  field?: string
  blockId?: string
}

/**
 * Output of the workflow validation phase.
 */
export interface WorkflowValidationResult {
  isValid: boolean
  errors: WorkflowValidationError[]
  warnings: string[]
  config?: WorkflowConfig
}

/**
 * Real-time progress update delivered during workflow execution.
 */
export interface WorkflowProgressUpdate {
  epoch: number
  totalEpochs: number
  progressPercent: number
  metrics: EpochMetrics
  currentState: NeuralNetworkState
}

/**
 * Comprehensive result of an executed workflow.
 */
export interface WorkflowExecutionResult {
  status: 'success' | 'failed' | 'cancelled'
  config: WorkflowConfig
  finalState: NeuralNetworkState
  history: TrainingHistory
  datasetSplit: DatasetSplit
  testEvaluation?: {
    loss: number
    accuracy: number
    predictions: SamplePrediction[]
  }
  decisionGrid: DecisionBoundaryGrid
  executionTimeMs: number
  error?: string
}
