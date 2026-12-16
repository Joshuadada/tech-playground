<script lang="ts">
  import { onDestroy } from 'svelte'
  import { Blocks, Play, Square, Sparkles, Activity, Compass } from '@lucide/svelte'
  import PageHeader from '../../components/ui/PageHeader.svelte'
  import Badge from '../../components/ui/Badge.svelte'
  import Button from '../../components/ui/Button.svelte'
  import BlocklyWorkspace from './BlocklyWorkspace.svelte'
  import VisualBuilderOrientationBanner from './VisualBuilderOrientationBanner.svelte'
  import VisualBuilderBlockGuide from './VisualBuilderBlockGuide.svelte'
  import VisualBuilderSettingsPanel from './VisualBuilderSettingsPanel.svelte'
  import VisualBuilderValidationAlert from './VisualBuilderValidationAlert.svelte'
  import VisualBuilderResultsPanel from './VisualBuilderResultsPanel.svelte'
  import { VisualBuilderState } from './visual-builder-state.svelte'
  import { navigationStore } from '../../stores/navigation.svelte'
  import type { BlocklyWorkspaceService } from './blockly-service'

  const builderState = new VisualBuilderState()

  let showOrientationBanner = $state(true)
  const starterPrompt = $derived(navigationStore.builderStarterPrompt)

  async function handleServiceMounted(service: BlocklyWorkspaceService) {
    builderState.attachService(service)
    // Automatically load the starter XOR workflow so the student has an immediately functioning model
    await builderState.loadStarter()
  }

  function handleWorkspaceChanged() {
    builderState.syncWorkflow()
  }

  async function handleRunWorkflow() {
    await builderState.run()
  }

  function handleCancelWorkflow() {
    builderState.cancel()
  }

  async function handleLoadStarter() {
    await builderState.loadStarter()
  }

  function handleDismissGuide() {
    showOrientationBanner = false
    navigationStore.clearBuilderStarterPrompt()
  }

  onDestroy(() => {
    builderState.cancel()
    builderState.detachService()
  })
</script>

<div class="space-y-5">
  <PageHeader
    title="Visual AI Builder"
    description="Track 2: Snap together datasets, neural network layers, and training settings to run real machine learning experiments."
  >
    {#snippet badge()}
      <Badge variant="info">
        <Blocks class="h-3 w-3" />
        Visual Pipeline Workspace
      </Badge>
    {/snippet}

    {#snippet actions()}
      <div class="flex flex-wrap items-center gap-2">
        {#if !showOrientationBanner}
          <Button
            variant="ghost"
            size="md"
            onclick={() => (showOrientationBanner = true)}
            ariaLabel="Show Quick Start Guide"
          >
            <Compass class="h-4 w-4 text-blue-600" />
            <span>Quick Guide</span>
          </Button>
        {/if}

        <Button
          variant="secondary"
          size="md"
          onclick={handleLoadStarter}
          disabled={builderState.isRunning}
          ariaLabel="Load Starter XOR"
        >
          <Sparkles class="h-4 w-4 text-amber-500" />
          <span>Load Starter XOR</span>
        </Button>

        {#if builderState.isRunning}
          <Button
            variant="danger"
            size="md"
            onclick={handleCancelWorkflow}
            ariaLabel="Stop Training"
          >
            <Square class="h-4 w-4" />
            <span>Stop Training</span>
          </Button>
        {:else}
          <Button
            variant="primary"
            size="md"
            onclick={handleRunWorkflow}
            disabled={!builderState.validation.isValid}
            ariaLabel="Run Pipeline"
          >
            <Play class="h-4 w-4" />
            <span>Run Pipeline</span>
          </Button>
        {/if}
      </div>
    {/snippet}
  </PageHeader>

  <!-- Beginner Orientation Banner & Track 1 Cross-Link -->
  {#if showOrientationBanner}
    <VisualBuilderOrientationBanner {starterPrompt} ondismiss={handleDismissGuide} />
  {/if}

  <!-- Core Settings Summary + Progressive Disclosure for Advanced Settings -->
  <VisualBuilderSettingsPanel
    config={builderState.config}
    advancedSettings={builderState.advancedSettings}
    disabled={builderState.isRunning}
    onupdateadvanced={(partial) => builderState.updateAdvancedSettings(partial)}
    onresetadvanced={() => builderState.resetAdvancedSettings()}
  />

  <!-- Touch-Friendly Contextual Block Helper -->
  <VisualBuilderBlockGuide />

  <!-- Real-Time Training Progress Overlay (when running) -->
  {#if builderState.isRunning && builderState.progress}
    <div
      class="rounded-xl border border-blue-200 bg-blue-50/90 p-4 shadow-sm"
      role="status"
      aria-live="polite"
    >
      <div class="flex items-center justify-between text-xs font-semibold text-blue-900">
        <span class="flex items-center gap-1.5">
          <Activity class="h-4 w-4 animate-spin text-blue-600" />
          Training Neural Network: Epoch {builderState.progress.epoch} / {builderState.progress
            .totalEpochs}
        </span>
        <span>{builderState.progress.progressPercent}%</span>
      </div>

      <!-- Progress bar -->
      <div class="mt-2 h-2 w-full overflow-hidden rounded-full bg-blue-200">
        <div
          class="h-full bg-blue-600 transition-all duration-150"
          style="width: {builderState.progress.progressPercent}%;"
        ></div>
      </div>

      <div class="mt-2.5 flex flex-wrap gap-4 text-xs text-blue-800">
        <span>
          Train Loss: <strong class="font-mono">
            {builderState.progress.metrics.trainLoss.toFixed(4)}
          </strong>
        </span>
        <span>
          Train Accuracy: <strong class="font-mono">
            {(builderState.progress.metrics.trainAccuracy * 100).toFixed(1)}%
          </strong>
        </span>
        <span>
          Val Accuracy: <strong class="font-mono">
            {(builderState.progress.metrics.valAccuracy * 100).toFixed(1)}%
          </strong>
        </span>
      </div>
    </div>
  {/if}

  <!-- Live Validation Feedback -->
  <VisualBuilderValidationAlert validation={builderState.validation} />

  <!-- Interactive Workspace Canvas -->
  <BlocklyWorkspace
    height="560px"
    onMountService={handleServiceMounted}
    onChange={handleWorkspaceChanged}
  />

  <!-- Workflow Execution Results Panel -->
  {#if builderState.result}
    <div class="pt-2">
      <VisualBuilderResultsPanel result={builderState.result} />
    </div>
  {/if}
</div>
