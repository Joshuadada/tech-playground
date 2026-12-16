<script lang="ts">
  import { onMount, onDestroy } from 'svelte'
  import { ZoomIn, ZoomOut, Maximize2, Trash2, AlertCircle } from '@lucide/svelte'
  import { BlocklyWorkspaceService } from './blockly-service'
  import Button from '../../components/ui/Button.svelte'
  import LoadingState from '../../components/feedback/LoadingState.svelte'

  interface Props {
    height?: string
    onMountService?: (service: BlocklyWorkspaceService) => void
    onChange?: () => void
  }

  const { height = '580px', onMountService, onChange }: Props = $props()

  let containerEl: HTMLDivElement | null = $state(null)
  let service: BlocklyWorkspaceService | null = null
  let isLoading = $state(true)
  let errorMessage: string | null = $state(null)
  let destroyed = false

  onMount(async () => {
    if (!containerEl || destroyed) return

    const instance = new BlocklyWorkspaceService()
    service = instance
    const result = await instance.mount(containerEl, {}, () => {
      if (!destroyed && onChange) onChange()
    })

    if (destroyed) {
      instance.dispose()
      service = null
      return
    }

    isLoading = false
    if (!result.success) {
      errorMessage = result.error ?? 'Failed to initialize Blockly.'
    } else if (onMountService) {
      onMountService(instance)
    }
  })

  onDestroy(() => {
    destroyed = true
    if (service) {
      service.dispose()
      service = null
    }
  })

  function handleZoomIn() {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const ws = service?.getWorkspace() as any
    if (ws?.zoomCenter) {
      ws.zoomCenter(1)
    }
  }

  function handleZoomOut() {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const ws = service?.getWorkspace() as any
    if (ws?.zoomCenter) {
      ws.zoomCenter(-1)
    }
  }

  function handleResetView() {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const ws = service?.getWorkspace() as any
    if (ws?.zoomReset) {
      ws.zoomReset()
      ws.scrollCenter()
    }
  }

  function handleClearWorkspace() {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const ws = service?.getWorkspace() as any
    if (ws?.clear && confirm('Clear all blocks from this workspace?')) {
      ws.clear()
      if (onChange) onChange()
    }
  }
</script>

<div
  class="relative flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs"
>
  <!-- Workspace Control Bar -->
  <div
    class="flex items-center justify-between border-b border-slate-200 bg-slate-50/80 px-4 py-2.5"
  >
    <span class="text-xs font-semibold text-slate-700">Block Canvas</span>

    <!-- Workspace Controls -->
    <div class="flex items-center gap-1.5">
      <Button
        variant="ghost"
        size="sm"
        onclick={handleZoomIn}
        ariaLabel="Zoom In"
        class="h-8 w-8 p-0"
      >
        <ZoomIn class="h-4 w-4" />
      </Button>
      <Button
        variant="ghost"
        size="sm"
        onclick={handleZoomOut}
        ariaLabel="Zoom Out"
        class="h-8 w-8 p-0"
      >
        <ZoomOut class="h-4 w-4" />
      </Button>
      <Button
        variant="ghost"
        size="sm"
        onclick={handleResetView}
        ariaLabel="Center and Reset Zoom"
        class="h-8 w-8 p-0"
      >
        <Maximize2 class="h-4 w-4" />
      </Button>
      <div class="mx-1 h-4 w-px bg-slate-300"></div>
      <Button
        variant="ghost"
        size="sm"
        onclick={handleClearWorkspace}
        ariaLabel="Clear Workspace"
        class="h-8 w-8 p-0 text-slate-500 hover:text-red-600"
      >
        <Trash2 class="h-4 w-4" />
      </Button>
    </div>
  </div>

  <!-- Blockly Canvas Mount Point -->
  <div class="relative w-full" style="height: {height};">
    {#if isLoading}
      <div
        class="absolute inset-0 z-10 flex items-center justify-center bg-white/80 backdrop-blur-xs"
      >
        <LoadingState message="Initialising visual block workspace..." />
      </div>
    {/if}

    {#if errorMessage}
      <div
        class="absolute inset-0 z-10 flex flex-col items-center justify-center bg-white p-6 text-center"
      >
        <AlertCircle class="mb-2 h-8 w-8 text-red-500" />
        <h4 class="text-sm font-semibold text-slate-800">Blockly Workspace Error</h4>
        <p class="mt-1 max-w-sm text-xs text-slate-500">{errorMessage}</p>
      </div>
    {/if}

    <div
      bind:this={containerEl}
      class="h-full w-full"
      aria-label="Visual AI programming block workspace"
    ></div>
  </div>
</div>
