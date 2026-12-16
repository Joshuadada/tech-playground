/**
 * Custom Blockly blocks for training hyperparameters and loss configuration.
 */

export const trainingBlockDefinitions = [
  {
    type: 'ml_training_simple',
    message0: 'Train Model: learning rate %1 epochs %2',
    args0: [
      {
        type: 'field_number',
        name: 'LEARNING_RATE',
        value: 0.5,
        min: 0.01,
        max: 2.0,
        precision: 0.05,
      },
      {
        type: 'field_number',
        name: 'EPOCHS',
        value: 100,
        min: 10,
        max: 1000,
        precision: 10,
      },
    ],
    output: 'TrainingConfig',
    colour: '#0d9488',
    tooltip:
      'Beginner training setup. Learning rate sets how big each learning step is; epochs sets how many full passes the model makes through the training data. Advanced options (Seed, Initialisation, Loss) use safe defaults or can be tuned in Advanced Settings.',
    helpUrl: '',
  },
  {
    type: 'ml_training_config',
    message0: 'Advanced Training: lr: %1 epochs: %2 loss: %3 init: %4 seed: %5',
    args0: [
      {
        type: 'field_number',
        name: 'LEARNING_RATE',
        value: 0.5,
        min: 0.01,
        max: 2.0,
        precision: 0.05,
      },
      {
        type: 'field_number',
        name: 'EPOCHS',
        value: 100,
        min: 10,
        max: 1000,
        precision: 10,
      },
      {
        type: 'field_dropdown',
        name: 'LOSS_FUNCTION',
        options: [
          ['Binary Cross-Entropy', 'binary-cross-entropy'],
          ['Mean Squared Error', 'mean-squared-error'],
        ],
      },
      {
        type: 'field_dropdown',
        name: 'INIT_STRATEGY',
        options: [
          ['Xavier / Glorot', 'xavier'],
          ['He Initialisation', 'he'],
          ['Uniform Random', 'uniform'],
        ],
      },
      {
        type: 'field_number',
        name: 'SEED',
        value: 42,
        min: 0,
        max: 999999,
        precision: 1,
      },
    ],
    output: 'TrainingConfig',
    colour: '#0f766e',
    tooltip:
      'Full training configuration block: sets learning rate (step size), epochs (training passes), loss function (how errors are scored), weight initialisation strategy, and random seed for reproducible runs.',
    helpUrl: '',
  },
]
