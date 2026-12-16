/**
 * Registration of all AI Playground custom Blockly blocks.
 */

import { datasetBlockDefinitions } from './dataset-blocks'
import { networkBlockDefinitions } from './network-blocks'
import { trainingBlockDefinitions } from './training-blocks'
import { pipelineBlockDefinitions } from './pipeline-blocks'

export const ALL_AI_BLOCK_DEFINITIONS = [
  ...pipelineBlockDefinitions,
  ...datasetBlockDefinitions,
  ...networkBlockDefinitions,
  ...trainingBlockDefinitions,
]

let registered = false

/**
 * Registers all educational AI blocks with the Blockly runtime.
 * Guarded against duplicate registration.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function registerAIBlocks(Blockly: any): void {
  if (registered) return

  if (Blockly?.common?.defineBlocksWithJsonArray) {
    Blockly.common.defineBlocksWithJsonArray(ALL_AI_BLOCK_DEFINITIONS)
    registered = true
  } else if (Blockly?.defineBlocksWithJsonArray) {
    Blockly.defineBlocksWithJsonArray(ALL_AI_BLOCK_DEFINITIONS)
    registered = true
  }
}
