/**
 * Custom Blockly blocks for neural network architecture definition.
 */

export const networkBlockDefinitions = [
  {
    type: 'ml_create_network',
    message0: 'Neural Network',
    message1: 'Layers: %1',
    args1: [
      {
        type: 'input_statement',
        name: 'LAYERS',
        check: 'Layer',
      },
    ],
    output: 'NeuralNetwork',
    colour: '#7c3aed',
    tooltip: 'Groups your Input, Hidden, and Output layers together into one neural network.',
    helpUrl: '',
  },
  {
    type: 'ml_input_layer',
    message0: 'Input Layer (%1 neurons for x₁, x₂)',
    args0: [
      {
        type: 'field_number',
        name: 'NEURONS',
        value: 2,
        min: 2,
        max: 2,
        precision: 1,
      },
    ],
    previousStatement: 'Layer',
    nextStatement: 'Layer',
    colour: '#8b5cf6',
    tooltip:
      'Entry point of the network: receives each dot’s two coordinates (x₁ and x₂). Always uses 2 neurons for 2D datasets.',
    helpUrl: '',
  },
  {
    type: 'ml_hidden_layer',
    message0: 'Hidden Layer: %1 neurons, activation: %2',
    args0: [
      {
        type: 'field_number',
        name: 'NEURONS',
        value: 4,
        min: 1,
        max: 16,
        precision: 1,
      },
      {
        type: 'field_dropdown',
        name: 'ACTIVATION',
        options: [
          ['ReLU', 'relu'],
          ['Sigmoid', 'sigmoid'],
          ['Linear', 'linear'],
        ],
      },
    ],
    previousStatement: 'Layer',
    nextStatement: 'Layer',
    colour: '#6366f1',
    tooltip:
      'Pattern-detecting layer in the middle of the network. More neurons let the network bend more complex shapes; ReLU and Sigmoid add curves while Linear stays straight.',
    helpUrl: '',
  },
  {
    type: 'ml_output_layer',
    message0: 'Output Layer: %1 neuron, activation: %2',
    args0: [
      {
        type: 'field_number',
        name: 'NEURONS',
        value: 1,
        min: 1,
        max: 1,
        precision: 1,
      },
      {
        type: 'field_dropdown',
        name: 'ACTIVATION',
        options: [
          ['Sigmoid (Probability)', 'sigmoid'],
          ['Linear', 'linear'],
          ['ReLU', 'relu'],
        ],
      },
    ],
    previousStatement: 'Layer',
    colour: '#a855f7',
    tooltip:
      'Final decision neuron: outputs a probability between 0 and 1 (using Sigmoid) to predict Class 0 (Blue) or Class 1 (Amber).',
    helpUrl: '',
  },
]
