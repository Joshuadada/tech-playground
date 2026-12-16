/**
 * Reactive State Management for Visual AI Builder.
 * Built with Svelte 5 runes ($state, $derived).
 */

import { executeWorkflow } from '../../engines/workflow/workflow-executor'
import { validateWorkflow } from '../../engines/workflow/workflow-validator'
import type { LossFunctionName, WeightInitStrategy } from '../../engines/training/training-types'
import type {
  WorkflowConfig,
  WorkflowExecutionResult,
  WorkflowProgressUpdate,
  WorkflowValidationResult,
} from '../../engines/workflow/workflow-types'
import type { BlocklyWorkspaceService } from './blockly-service'
import { STARTER_XOR_WORKFLOW_STATE } from './starter-workflows'
import { progressStore } from '../../stores/progress.svelte'

export type BuilderResultsTab = 'summary' | 'boundary' | 'curves' | 'predictions' | 'parameters'

export interface AdvancedBuilderSettings {
  lossFunction: LossFunctionName
  initStrategy: WeightInitStrategy
  seed: number
}

const DEFAULT_ADVANCED_SETTINGS: AdvancedBuilderSettings = {
  lossFunction: 'binary-cross-entropy',
  initStrategy: 'xavier',
  seed: 42,
}

export class VisualBuilderState {
  private service: BlocklyWorkspaceService | null = null

  // Reactive state
  public config = $state<WorkflowConfig | null>(null)
  public validation = $state<WorkflowValidationResult>({
    isValid: false,
    errors: [],
    warnings: [],
  })
  public executionStatus = $state<'idle' | 'running' | 'completed' | 'cancelled' | 'failed'>('idle')
  public progress = $state<WorkflowProgressUpdate | null>(null)
  public result = $state<WorkflowExecutionResult | null>(null)
  public activeTab = $state<BuilderResultsTab>('summary')
  public predictionFilter = $state<'all' | 'correct' | 'misclassified'>('all')
  public advancedSettings = $state<AdvancedBuilderSettings>({ ...DEFAULT_ADVANCED_SETTINGS })
  public hasCustomAdvancedSettings = $state<boolean>(false)

  private cancelRequested = false

  public get isRunning(): boolean {
    return this.executionStatus === 'running'
  }

  public get hasResult(): boolean {
    return this.result !== null && this.result.status === 'success'
  }

  public attachService(service: BlocklyWorkspaceService): void {
    this.service = service
    this.syncWorkflow()
  }

  public detachService(): void {
    this.service = null
  }

  /**
   * Updates progressive-disclosure advanced training settings and syncs with Blockly.
   */
  public updateAdvancedSettings(partial: Partial<AdvancedBuilderSettings>): void {
    this.advancedSettings = {
      ...this.advancedSettings,
      ...partial,
    }

    // If the canvas uses the full ml_training_config block, update its fields directly
    // so Blockly remains the single source of truth without override conflicts.
    const updatedBlock = this.service?.updateAdvancedTrainingBlockFields?.(partial) ?? false
    this.hasCustomAdvancedSettings = !updatedBlock
    this.syncWorkflow()
  }

  /**
   * Resets progressive-disclosure advanced settings back to beginner-safe defaults.
   */
  public resetAdvancedSettings(): void {
    this.advancedSettings = { ...DEFAULT_ADVANCED_SETTINGS }
    this.service?.updateAdvancedTrainingBlockFields?.(DEFAULT_ADVANCED_SETTINGS)
    this.hasCustomAdvancedSettings = false
    this.syncWorkflow()
  }

  /**
   * Synchronises AST and validation status from active Blockly workspace.
   */
  public syncWorkflow(): void {
    if (!this.service) return
    const compiled = this.service.compile()
    const hasExplicitAdvanced = this.service.hasExplicitAdvancedTrainingBlock?.() ?? false

    if (!compiled) {
      // Clear stale results if the user cleared or deleted the pipeline block
      if (!this.isRunning) {
        this.result = null
        this.executionStatus = 'idle'
        this.progress = null
      }
    } else if (compiled.training) {
      if (hasExplicitAdvanced) {
        // Explicit ml_training_config block on canvas always takes precedence
        this.hasCustomAdvancedSettings = false
        this.advancedSettings = {
          lossFunction: compiled.training.lossFunction,
          initStrategy: compiled.training.initStrategy,
          seed: compiled.training.seed,
        }
      } else if (this.hasCustomAdvancedSettings) {
        compiled.training = {
          ...compiled.training,
          lossFunction: this.advancedSettings.lossFunction,
          initStrategy: this.advancedSettings.initStrategy,
          seed: this.advancedSettings.seed,
        }
      } else {
        this.advancedSettings = {
          lossFunction: compiled.training.lossFunction,
          initStrategy: compiled.training.initStrategy,
          seed: compiled.training.seed,
        }
      }
    }

    this.config = compiled
    this.validation = validateWorkflow(compiled)
  }

  /**
   * Loads the starter XOR solver workflow.
   */
  public async loadStarter(): Promise<void> {
    if (!this.service) return
    this.advancedSettings = { ...DEFAULT_ADVANCED_SETTINGS }
    this.hasCustomAdvancedSettings = false
    await this.service.loadState(STARTER_XOR_WORKFLOW_STATE)
    this.syncWorkflow()
    this.result = null
    this.executionStatus = 'idle'
    this.progress = null
  }

  /**
   * Clears the Blockly workspace.
   */
  public clear(): void {
    if (!this.service) return
    this.service.clear()
    this.syncWorkflow()
    this.result = null
    this.executionStatus = 'idle'
    this.progress = null
  }

  /**
   * Executes the currently compiled and validated workflow.
   */
  public async run(): Promise<void> {
    if (this.isRunning) return

    this.syncWorkflow()
    if (!this.validation.isValid || !this.config) {
      this.executionStatus = 'failed'
      return
    }

    this.cancelRequested = false
    this.executionStatus = 'running'
    this.progress = null
    this.result = null

    try {
      const execResult = await executeWorkflow(this.config, {
        onProgress: (update) => {
          this.progress = update
        },
        shouldCancel: () => this.cancelRequested,
        yieldInterval: 4,
      })

      this.result = execResult
      if (execResult.status === 'success') {
        this.executionStatus = 'completed'
        progressStore.earnAchievement('model-builder')
        progressStore.earnAchievement('ai-trainer')
      } else if (execResult.status === 'cancelled') {
        this.executionStatus = 'cancelled'
      } else {
        this.executionStatus = 'failed'
      }
    } catch (err) {
      console.error('[VisualBuilderState] Execution error:', err)
      this.executionStatus = 'failed'
    }
  }

  /**
   * Requests cancellation of ongoing execution.
   */
  public cancel(): void {
    if (this.isRunning) {
      this.cancelRequested = true
    }
  }

  public setActiveTab(tab: BuilderResultsTab): void {
    this.activeTab = tab
  }

  public setPredictionFilter(filter: 'all' | 'correct' | 'misclassified'): void {
    this.predictionFilter = filter
  }
}
