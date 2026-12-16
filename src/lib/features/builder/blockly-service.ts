import type { BlocklyWorkspaceConfig } from '../../types/blockly'
import { registerAIBlocks } from './blocks'
import { compileWorkflow } from '../../engines/workflow/workflow-compiler'
import type { WorkflowConfig } from '../../engines/workflow/workflow-types'

/**
 * Educational starter toolbox for AI Playground.
 * Provides structured categories for foundational AI and logic blocks.
 */
export const DEFAULT_AI_TOOLBOX = {
  kind: 'categoryToolbox',
  contents: [
    {
      kind: 'category',
      name: 'Pipelines & Workflows',
      colour: '#2563eb',
      contents: [
        {
          kind: 'block',
          type: 'ml_pipeline',
        },
      ],
    },
    {
      kind: 'category',
      name: 'Inputs & Data',
      colour: '#0284c7',
      contents: [
        {
          kind: 'block',
          type: 'ml_dataset_select',
        },
        {
          kind: 'block',
          type: 'ml_dataset_xor',
        },
        {
          kind: 'block',
          type: 'ml_dataset_linear',
        },
        {
          kind: 'block',
          type: 'ml_dataset_circle',
        },
        {
          kind: 'block',
          type: 'ml_dataset_spiral',
        },
      ],
    },
    {
      kind: 'category',
      name: 'Network Layers',
      colour: '#7c3aed',
      contents: [
        {
          kind: 'block',
          type: 'ml_create_network',
        },
        {
          kind: 'block',
          type: 'ml_input_layer',
        },
        {
          kind: 'block',
          type: 'ml_hidden_layer',
        },
        {
          kind: 'block',
          type: 'ml_output_layer',
        },
      ],
    },
    {
      kind: 'category',
      name: 'Training & Loss',
      colour: '#0d9488',
      contents: [
        {
          kind: 'block',
          type: 'ml_training_simple',
        },
        {
          kind: 'block',
          type: 'ml_training_config',
        },
      ],
    },
    {
      kind: 'category',
      name: 'Control & Logic',
      colour: '#64748b',
      contents: [
        {
          kind: 'block',
          type: 'controls_if',
        },
        {
          kind: 'block',
          type: 'logic_compare',
        },
      ],
    },
  ],
}

export class BlocklyWorkspaceService {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  private workspace: any = null
  private resizeObserver: ResizeObserver | null = null
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  private changeListener: any = null

  /**
   * Check if running in a client browser environment.
   */
  public isBrowserEnvironment(): boolean {
    return typeof window !== 'undefined' && typeof document !== 'undefined'
  }

  /**
   * Safely injects Blockly into the provided container element.
   */
  public async mount(
    container: HTMLElement,
    options: BlocklyWorkspaceConfig = {},
    onChange?: () => void
  ): Promise<{ success: boolean; error?: string }> {
    if (!this.isBrowserEnvironment()) {
      return {
        success: false,
        error: 'Blockly can only be mounted in a browser environment.',
      }
    }

    try {
      // Dynamic import ensures no DOM dependencies run during static module parsing
      const Blockly = await import('blockly')

      // Guard against component unmounting while dynamic import was in flight
      if (!container.isConnected) {
        return { success: false, error: 'Workspace container unmounted before injection.' }
      }

      // Register AI Playground custom blocks
      registerAIBlocks(Blockly)

      if (this.workspace) {
        this.dispose()
      }

      const injected = Blockly.inject(container, {
        toolbox: DEFAULT_AI_TOOLBOX,
        renderer: 'geras',
        trashcan: options.trashcan ?? true,
        sounds: options.sounds ?? false,
        grid: options.grid ?? {
          spacing: 24,
          length: 3,
          colour: '#e2e8f0',
          snap: true,
        },
        zoom: options.zoom ?? {
          controls: true,
          wheel: true,
          startScale: 0.9,
          maxScale: 2.0,
          minScale: 0.4,
          scaleSpeed: 1.1,
        },
      })

      this.workspace = injected

      if (onChange) {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        this.changeListener = (e: any) => {
          // Filter out UI events like viewport dragging or flyout clicks
          if (
            e.type === Blockly.Events.BLOCK_CHANGE ||
            e.type === Blockly.Events.BLOCK_CREATE ||
            e.type === Blockly.Events.BLOCK_DELETE ||
            e.type === Blockly.Events.BLOCK_MOVE
          ) {
            onChange()
          }
        }
        this.workspace.addChangeListener(this.changeListener)
      }

      // Setup ResizeObserver to automatically resize Blockly SVG when container changes dimensions
      if (typeof ResizeObserver !== 'undefined') {
        this.resizeObserver = new ResizeObserver(() => {
          this.resize()
        })
        this.resizeObserver.observe(container)
      }

      return { success: true }
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err)
      return {
        success: false,
        error: `Failed to initialize Blockly workspace: ${message}`,
      }
    }
  }

  /**
   * Loads serialized workspace state (JSON format).
   */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  public async loadState(state: any): Promise<boolean> {
    if (!this.workspace || !this.isBrowserEnvironment()) return false
    try {
      const Blockly = await import('blockly')
      if (!this.workspace) return false
      Blockly.serialization.workspaces.load(state, this.workspace)
      return true
    } catch (err) {
      console.error('[BlocklyService] Failed to load workspace state:', err)
      return false
    }
  }

  /**
   * Serializes current workspace state to JSON.
   */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  public async saveState(): Promise<any | null> {
    if (!this.workspace || !this.isBrowserEnvironment()) return null
    try {
      const Blockly = await import('blockly')
      if (!this.workspace) return null
      return Blockly.serialization.workspaces.save(this.workspace)
    } catch (err) {
      console.error('[BlocklyService] Failed to save workspace state:', err)
      return null
    }
  }

  /**
   * Compiles current workspace into strongly typed WorkflowConfig.
   */
  public compile(): WorkflowConfig | null {
    if (!this.workspace) return null
    return compileWorkflow(this.workspace)
  }

  /**
   * Checks whether the active pipeline uses the full `ml_training_config` block
   * with explicit Loss / Initialisation / Seed fields on the canvas.
   */
  public hasExplicitAdvancedTrainingBlock(): boolean {
    if (!this.workspace?.getTopBlocks) return false
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const topBlocks: any[] = this.workspace.getTopBlocks(true)
    const pipeline = topBlocks.find((b) => b.type === 'ml_pipeline')
    const trainingBlock = pipeline?.getInputTargetBlock?.('TRAINING')
    return trainingBlock?.type === 'ml_training_config'
  }

  /**
   * Syncs progressive-disclosure Advanced Settings back into an explicit
   * `ml_training_config` block if one is connected to the pipeline.
   */
  public updateAdvancedTrainingBlockFields(fields: {
    lossFunction?: string
    initStrategy?: string
    seed?: number
  }): boolean {
    if (!this.workspace?.getTopBlocks) return false
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const topBlocks: any[] = this.workspace.getTopBlocks(true)
    const pipeline = topBlocks.find((b) => b.type === 'ml_pipeline')
    const trainingBlock = pipeline?.getInputTargetBlock?.('TRAINING')
    if (trainingBlock?.type !== 'ml_training_config') return false

    if (fields.lossFunction !== undefined) {
      trainingBlock.setFieldValue?.(fields.lossFunction, 'LOSS_FUNCTION')
    }
    if (fields.initStrategy !== undefined) {
      trainingBlock.setFieldValue?.(fields.initStrategy, 'INIT_STRATEGY')
    }
    if (fields.seed !== undefined) {
      trainingBlock.setFieldValue?.(String(fields.seed), 'SEED')
    }
    return true
  }

  /**
   * Clears all blocks from workspace.
   */
  public clear(): void {
    if (this.workspace?.clear) {
      this.workspace.clear()
    }
  }

  /**
   * Trigger SVG dimension recalculation.
   */
  public async resize(): Promise<void> {
    if (!this.workspace || !this.isBrowserEnvironment()) return
    const Blockly = await import('blockly')
    if (!this.workspace) return
    Blockly.svgResize(this.workspace)
  }

  /**
   * Cleanly dispose of the workspace and observer to prevent memory leaks.
   */
  public dispose(): void {
    if (this.resizeObserver) {
      this.resizeObserver.disconnect()
      this.resizeObserver = null
    }

    if (this.workspace) {
      try {
        if (this.changeListener) {
          this.workspace.removeChangeListener(this.changeListener)
          this.changeListener = null
        }
        this.workspace.dispose()
      } catch (err) {
        console.warn('[BlocklyService] Error during workspace disposal:', err)
      }
      this.workspace = null
    }
  }

  public getWorkspace(): unknown {
    return this.workspace
  }
}
