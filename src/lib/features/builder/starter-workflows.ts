/**
 * Pre-configured educational starter workflows for the Visual AI Builder.
 */

/**
 * Standard Blockly serialization state for a complete, beginner-friendly XOR neural network classifier.
 * Uses the simplified training block so core settings stay immediately clear, while advanced
 * settings (loss, initialisation, seed) are cleanly accessible via progressive disclosure.
 */
export const STARTER_XOR_WORKFLOW_STATE = {
  blocks: {
    languageVersion: 0,
    blocks: [
      {
        type: 'ml_pipeline',
        id: 'starter_xor_pipeline',
        x: 40,
        y: 30,
        fields: {
          PIPELINE_NAME: 'XOR Non-Linear Classifier',
          EVALUATE_TEST: 'TRUE',
        },
        inputs: {
          DATASET: {
            block: {
              type: 'ml_dataset_xor',
              id: 'starter_dataset_xor',
              fields: {
                SAMPLE_COUNT: 200,
                NOISE: 0.15,
              },
            },
          },
          NETWORK: {
            block: {
              type: 'ml_input_layer',
              id: 'starter_input_layer',
              fields: {
                NEURONS: 2,
              },
              next: {
                block: {
                  type: 'ml_hidden_layer',
                  id: 'starter_hidden_layer',
                  fields: {
                    NEURONS: 4,
                    ACTIVATION: 'relu',
                  },
                  next: {
                    block: {
                      type: 'ml_output_layer',
                      id: 'starter_output_layer',
                      fields: {
                        NEURONS: 1,
                        ACTIVATION: 'sigmoid',
                      },
                    },
                  },
                },
              },
            },
          },
          TRAINING: {
            block: {
              type: 'ml_training_simple',
              id: 'starter_training_config',
              fields: {
                LEARNING_RATE: 0.5,
                EPOCHS: 100,
              },
            },
          },
        },
      },
    ],
  },
}
