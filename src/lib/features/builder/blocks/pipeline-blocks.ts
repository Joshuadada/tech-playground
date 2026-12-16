/**
 * Custom Blockly blocks for overall pipeline orchestration.
 */

export const pipelineBlockDefinitions = [
  {
    type: 'ml_pipeline',
    message0: 'Machine Learning Pipeline: %1',
    args0: [
      {
        type: 'field_input',
        name: 'PIPELINE_NAME',
        text: 'XOR Classifier',
      },
    ],
    message1: 'Dataset: %1',
    args1: [
      {
        type: 'input_value',
        name: 'DATASET',
        check: 'Dataset',
      },
    ],
    message2: 'Neural Network Layers: %1',
    args2: [
      {
        type: 'input_statement',
        name: 'NETWORK',
        check: 'Layer',
      },
    ],
    message3: 'Training Parameters: %1',
    args3: [
      {
        type: 'input_value',
        name: 'TRAINING',
        check: 'TrainingConfig',
      },
    ],
    message4: 'Evaluate on Test Split: %1',
    args4: [
      {
        type: 'field_checkbox',
        name: 'EVALUATE_TEST',
        checked: true,
      },
    ],
    colour: '#2563eb',
    tooltip:
      'Main workflow container: snap a Dataset block, stack your Neural Network Layers, and attach a Training block-then click "Run Pipeline" to train and test your model.',
    helpUrl: '',
  },
]
