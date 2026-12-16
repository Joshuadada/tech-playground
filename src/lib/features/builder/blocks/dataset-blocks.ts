/**
 * Custom Blockly blocks for synthetic 2D datasets.
 */

export const datasetBlockDefinitions = [
  {
    type: 'ml_dataset_select',
    message0: 'Dataset: %1 samples: %2 noise: %3 train: %4 %%',
    args0: [
      {
        type: 'field_dropdown',
        name: 'DATASET_ID',
        options: [
          ['XOR Problem', 'xor'],
          ['Linearly Separable', 'linearly-separable'],
          ['Concentric Circles', 'circle'],
          ['Two Spirals', 'spiral'],
        ],
      },
      {
        type: 'field_number',
        name: 'SAMPLE_COUNT',
        value: 200,
        min: 20,
        max: 600,
        precision: 10,
      },
      {
        type: 'field_number',
        name: 'NOISE',
        value: 0.15,
        min: 0,
        max: 0.8,
        precision: 0.05,
      },
      {
        type: 'field_number',
        name: 'TRAIN_SPLIT',
        value: 70,
        min: 40,
        max: 90,
        precision: 5,
      },
    ],
    output: 'Dataset',
    colour: '#0284c7',
    tooltip:
      'Pick any of the 4 practice datasets. Samples = how many dots to generate; noise = how much random scatter to add; train % = how much data is used for learning vs. validation and testing.',
    helpUrl: '',
  },
  {
    type: 'ml_dataset_xor',
    message0: 'XOR Dataset samples: %1 noise: %2',
    args0: [
      {
        type: 'field_number',
        name: 'SAMPLE_COUNT',
        value: 200,
        min: 20,
        max: 600,
        precision: 10,
      },
      {
        type: 'field_number',
        name: 'NOISE',
        value: 0.15,
        min: 0,
        max: 0.8,
        precision: 0.05,
      },
    ],
    output: 'Dataset',
    colour: '#0284c7',
    tooltip:
      'XOR pattern: matching colours sit on opposite diagonal corners. A single straight line fails here-needs at least 1 hidden layer to solve!',
    helpUrl: '',
  },
  {
    type: 'ml_dataset_linear',
    message0: 'Linearly Separable Dataset samples: %1 noise: %2',
    args0: [
      {
        type: 'field_number',
        name: 'SAMPLE_COUNT',
        value: 200,
        min: 20,
        max: 600,
        precision: 10,
      },
      {
        type: 'field_number',
        name: 'NOISE',
        value: 0.15,
        min: 0,
        max: 0.8,
        precision: 0.05,
      },
    ],
    output: 'Dataset',
    colour: '#0284c7',
    tooltip:
      'Simple straight-line pattern: two cleanly separated groups that even a single neuron with no hidden layers can learn quickly.',
    helpUrl: '',
  },
  {
    type: 'ml_dataset_circle',
    message0: 'Concentric Circles Dataset samples: %1 noise: %2',
    args0: [
      {
        type: 'field_number',
        name: 'SAMPLE_COUNT',
        value: 200,
        min: 20,
        max: 600,
        precision: 10,
      },
      {
        type: 'field_number',
        name: 'NOISE',
        value: 0.15,
        min: 0,
        max: 0.8,
        precision: 0.05,
      },
    ],
    output: 'Dataset',
    colour: '#0284c7',
    tooltip:
      'Target-ring pattern: an inner cluster surrounded by an outer ring. Requires hidden neurons to wrap a closed boundary around the centre.',
    helpUrl: '',
  },
  {
    type: 'ml_dataset_spiral',
    message0: 'Two Spirals Dataset samples: %1 noise: %2',
    args0: [
      {
        type: 'field_number',
        name: 'SAMPLE_COUNT',
        value: 240,
        min: 20,
        max: 600,
        precision: 10,
      },
      {
        type: 'field_number',
        name: 'NOISE',
        value: 0.12,
        min: 0,
        max: 0.8,
        precision: 0.05,
      },
    ],
    output: 'Dataset',
    colour: '#0284c7',
    tooltip:
      'Hardest challenge: two intertwined spiral arms. Try stacking 2 hidden layers with 6–8 neurons and more epochs!',
    helpUrl: '',
  },
]
