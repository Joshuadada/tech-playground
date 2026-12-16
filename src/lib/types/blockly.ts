import type * as Blockly from 'blockly/core'

export interface BlocklyWorkspaceConfig {
  readOnly?: boolean
  grid?: {
    spacing: number
    length: number
    colour: string
    snap: boolean
  }
  zoom?: {
    controls: boolean
    wheel: boolean
    startScale: number
    maxScale: number
    minScale: number
    scaleSpeed: number
  }
  trashcan?: boolean
  sounds?: boolean
}

export interface BlocklyInitializationResult {
  workspace: Blockly.WorkspaceSvg | null
  error?: string
}

export type BlocklyBlockCategory =
  'input' | 'layers' | 'activation' | 'training' | 'evaluation' | 'logic'
