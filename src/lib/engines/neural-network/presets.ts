import type { NetworkPreset } from './types'

export const PRESET_NETWORKS: NetworkPreset[] = [
  {
    id: 'single-neuron',
    name: 'Single Artificial Neuron',
    description: 'Learn the core equation: z = (w₁ · x₁) + (w₂ · x₂) + b, then apply Sigmoid.',
    layers: [
      {
        id: 'layer-input',
        type: 'input',
        neuronCount: 2,
        activation: 'linear',
        label: 'Input Layer',
      },
      {
        id: 'layer-output',
        type: 'output',
        neuronCount: 1,
        activation: 'sigmoid',
        label: 'Output Layer',
      },
    ],
    inputs: [1.0, 0.5],
    weights: [
      // Layer 0 -> Layer 1 (2 inputs to 1 output)
      [[0.8, -0.6]],
    ],
    biases: [
      // Layer 1 biases
      [0.2],
    ],
  },
  {
    id: 'feature-extractor',
    name: 'Standard 2-3-1 Network (Default)',
    description: 'Two inputs, three hidden ReLU feature detectors, and one output decision node.',
    layers: [
      {
        id: 'layer-input',
        type: 'input',
        neuronCount: 2,
        activation: 'linear',
        label: 'Input Layer',
      },
      {
        id: 'layer-hidden-1',
        type: 'hidden',
        neuronCount: 3,
        activation: 'relu',
        label: 'Hidden Layer 1',
      },
      {
        id: 'layer-output',
        type: 'output',
        neuronCount: 1,
        activation: 'sigmoid',
        label: 'Output Layer',
      },
    ],
    inputs: [0.75, -0.4],
    weights: [
      // Layer 0 -> Layer 1 (2 inputs to 3 hidden neurons)
      [
        [0.6, -0.5], // h1,1
        [-0.8, 0.7], // h1,2
        [0.4, 0.9], // h1,3
      ],
      // Layer 1 -> Layer 2 (3 hidden neurons to 1 output)
      [
        [0.9, -1.2, 0.5], // y1
      ],
    ],
    biases: [
      // Layer 1 biases
      [0.1, -0.2, 0.0],
      // Layer 2 biases
      [0.15],
    ],
  },
  {
    id: 'deep-classifier',
    name: 'Deep Two-Hidden Layer Network',
    description: 'Hierarchical feature learning with two consecutive hidden layers.',
    layers: [
      {
        id: 'layer-input',
        type: 'input',
        neuronCount: 3,
        activation: 'linear',
        label: 'Input Layer',
      },
      {
        id: 'layer-hidden-1',
        type: 'hidden',
        neuronCount: 3,
        activation: 'relu',
        label: 'Hidden Layer 1',
      },
      {
        id: 'layer-hidden-2',
        type: 'hidden',
        neuronCount: 2,
        activation: 'relu',
        label: 'Hidden Layer 2',
      },
      {
        id: 'layer-output',
        type: 'output',
        neuronCount: 2,
        activation: 'sigmoid',
        label: 'Output Layer',
      },
    ],
    inputs: [1.2, -0.5, 0.8],
    weights: [
      // L0 (3) -> L1 (3)
      [
        [0.5, -0.3, 0.4],
        [-0.6, 0.8, -0.2],
        [0.7, 0.1, -0.5],
      ],
      // L1 (3) -> L2 (2)
      [
        [0.8, -0.7, 0.5],
        [-0.4, 0.9, -0.6],
      ],
      // L2 (2) -> L3 (2)
      [
        [1.1, -0.8],
        [-0.5, 0.9],
      ],
    ],
    biases: [
      [0.1, -0.1, 0.2],
      [-0.1, 0.15],
      [0.05, -0.1],
    ],
  },
]
