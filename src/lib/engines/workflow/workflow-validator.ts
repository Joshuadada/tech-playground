/**
 * Workflow Semantic Validator.
 *
 * Verifies that a compiled workflow configuration adheres to mathematical,
 * dimensionality, and architectural rules. Provides student-friendly explanations
 * for validation errors and pedagogical guidance on how to fix them.
 */

import type {
  WorkflowConfig,
  WorkflowValidationError,
  WorkflowValidationResult,
} from './workflow-types'
import { DATASET_METADATA_REGISTRY } from '../training/dataset-generators'

/**
 * Validates a WorkflowConfig object against educational ML rules.
 */
export function validateWorkflow(
  config: WorkflowConfig | null | undefined
): WorkflowValidationResult {
  const errors: WorkflowValidationError[] = []
  const warnings: string[] = []

  if (!config) {
    return {
      isValid: false,
      errors: [
        {
          code: 'MISSING_WORKFLOW',
          message: 'No workflow configuration was found in the workspace.',
          explanation:
            'Start by dragging a "Machine Learning Pipeline" block from the Workflows toolbox category.',
        },
      ],
      warnings: [],
    }
  }

  // 1. Validate Dataset Configuration
  if (!config.dataset) {
    errors.push({
      code: 'MISSING_DATASET',
      message: 'Workflow does not have a dataset specified.',
      explanation:
        'Connect a dataset block (such as "XOR Dataset" or "Select Dataset") to the Dataset input slot.',
      field: 'dataset',
    })
  } else {
    const { datasetId, sampleCount, noise, splitRatios } = config.dataset

    if (!DATASET_METADATA_REGISTRY[datasetId]) {
      errors.push({
        code: 'INVALID_DATASET_ID',
        message: `Unknown dataset identifier "${datasetId}".`,
        explanation:
          'Select one of the supported 2D benchmark datasets (XOR, Linearly Separable, Concentric Circles, or Two Spirals).',
        field: 'dataset.datasetId',
      })
    }

    if (!Number.isInteger(sampleCount) || sampleCount < 20 || sampleCount > 600) {
      errors.push({
        code: 'INVALID_SAMPLE_COUNT',
        message: `Sample count must be between 20 and 600. Received: ${sampleCount}.`,
        explanation:
          'Small sample sizes fail to represent data distributions, while very large sizes slow down in-browser training.',
        field: 'dataset.sampleCount',
      })
    }

    if (!Number.isFinite(noise) || noise < 0 || noise > 1.0) {
      errors.push({
        code: 'INVALID_NOISE',
        message: `Noise level must be between 0.0 and 1.0. Received: ${noise}.`,
        explanation:
          'Noise simulates real-world measurement error. A value between 0.1 and 0.4 works best for learning.',
        field: 'dataset.noise',
      })
    }

    if (splitRatios) {
      const sum = splitRatios.train + splitRatios.validation + splitRatios.test
      if (Math.abs(sum - 1.0) > 0.01) {
        errors.push({
          code: 'INVALID_SPLIT_RATIOS',
          message: `Partition ratios must sum to 1.0 (100%). Received sum: ${sum.toFixed(2)}.`,
          explanation:
            'Every data point must belong to either the Train, Validation, or Test subset.',
          field: 'dataset.splitRatios',
        })
      }
    }
  }

  // 2. Validate Neural Network Architecture
  if (
    !config.architecture ||
    !Array.isArray(config.architecture.layers) ||
    config.architecture.layers.length < 2
  ) {
    errors.push({
      code: 'INCOMPLETE_ARCHITECTURE',
      message: 'Neural network must have at least an Input Layer and an Output Layer.',
      explanation:
        'A neural network needs an input layer to receive coordinates and an output layer to emit classification predictions.',
      field: 'architecture',
    })
  } else {
    const layers = config.architecture.layers
    const inputLayer = layers[0]
    const outputLayer = layers[layers.length - 1]

    // Verify Input Layer
    if (!inputLayer || inputLayer.type !== 'input') {
      errors.push({
        code: 'MISSING_INPUT_LAYER',
        message: 'First layer of the network must be an Input Layer.',
        explanation: 'Attach an "Input Layer" block to the top of your neural network.',
        field: 'architecture.layers[0]',
      })
    } else if (inputLayer.neuronCount !== 2) {
      errors.push({
        code: 'INPUT_DIMENSION_MISMATCH',
        message: `Input layer has ${inputLayer.neuronCount} neurons, but the dataset has 2 features (x₁, x₂).`,
        explanation:
          'In supervised learning, the number of input neurons must exactly equal the number of features in your dataset.',
        field: 'architecture.layers[0].neuronCount',
      })
    }

    // Verify Output Layer
    if (!outputLayer || outputLayer.type !== 'output') {
      errors.push({
        code: 'MISSING_OUTPUT_LAYER',
        message: 'Final layer of the network must be an Output Layer.',
        explanation: 'Attach an "Output Layer" block to the end of your neural network.',
        field: `architecture.layers[${layers.length - 1}]`,
      })
    } else {
      if (outputLayer.neuronCount !== 1) {
        errors.push({
          code: 'OUTPUT_DIMENSION_MISMATCH',
          message: `Binary classification requires 1 output neuron. Found: ${outputLayer.neuronCount}.`,
          explanation:
            'A single output neuron produces the probability P(y=1) between 0 and 1 for binary classification.',
          field: `architecture.layers[${layers.length - 1}].neuronCount`,
        })
      }
      if (outputLayer.activation !== 'sigmoid') {
        warnings.push(
          `Output activation is set to "${outputLayer.activation}". Sigmoid is strongly recommended for binary classification probabilities.`
        )
      }
    }

    // Verify Hidden Layers
    for (let l = 1; l < layers.length - 1; l++) {
      const hLayer = layers[l]!
      if (hLayer.neuronCount < 1 || hLayer.neuronCount > 16) {
        errors.push({
          code: 'INVALID_HIDDEN_NEURONS',
          message: `Hidden layer ${l} has ${hLayer.neuronCount} neurons (must be between 1 and 16).`,
          explanation:
            'Too few neurons cannot learn complex shapes; too many can overfit small 2D datasets.',
          field: `architecture.layers[${l}].neuronCount`,
        })
      }
    }

    // Pedagogical warning for XOR without hidden layers
    if (config.dataset?.datasetId === 'xor' && layers.length === 2) {
      warnings.push(
        'XOR is non-linearly separable. A network with no hidden layers (Single-Layer Perceptron) cannot solve XOR. Add at least 1 hidden layer with 3–4 neurons.'
      )
    }
  }

  // 3. Validate Training Hyperparameters
  if (!config.training) {
    errors.push({
      code: 'MISSING_TRAINING_CONFIG',
      message: 'Workflow does not specify training parameters.',
      explanation:
        'Attach a "Training Setup" block to configure learning rate, epochs, and loss function.',
      field: 'training',
    })
  } else {
    const { learningRate, epochs, lossFunction, seed } = config.training

    if (!Number.isFinite(learningRate) || learningRate <= 0) {
      errors.push({
        code: 'INVALID_LEARNING_RATE',
        message: `Learning rate must be a positive number. Received: ${learningRate}.`,
        explanation:
          'The learning rate controls the step size down the gradient. Values between 0.05 and 1.2 are typical.',
        field: 'training.learningRate',
      })
    } else if (learningRate > 2.0) {
      warnings.push(
        `Learning rate (${learningRate}) is very high. Gradient descent may overshoot or diverge.`
      )
    }

    if (!Number.isInteger(epochs) || epochs < 10 || epochs > 1000) {
      errors.push({
        code: 'INVALID_EPOCHS',
        message: `Training epochs must be between 10 and 1000. Received: ${epochs}.`,
        explanation:
          'An epoch is one full pass through the training data. 100–300 epochs give good results on 2D datasets.',
        field: 'training.epochs',
      })
    }

    if (lossFunction !== 'binary-cross-entropy' && lossFunction !== 'mean-squared-error') {
      errors.push({
        code: 'INVALID_LOSS_FUNCTION',
        message: `Unsupported loss function: "${lossFunction}".`,
        explanation:
          'Choose either Binary Cross-Entropy (for classification) or Mean Squared Error.',
        field: 'training.lossFunction',
      })
    }

    if (!Number.isFinite(seed)) {
      errors.push({
        code: 'INVALID_SEED',
        message: `Random seed must be a valid number.`,
        explanation: 'The seed ensures reproducible parameter initialisation and data shuffling.',
        field: 'training.seed',
      })
    }
  }

  return {
    isValid: errors.length === 0,
    errors,
    warnings,
    config: errors.length === 0 ? config : undefined,
  }
}
