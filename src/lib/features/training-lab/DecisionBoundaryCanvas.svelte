<script lang="ts">
  import { trainingLabStore } from './training-lab-state.svelte'
  import { datasetExplorerStore } from './dataset-explorer-state.svelte'
  import type { DataPoint } from '../../engines/training'
  import { ZoomIn, ZoomOut, RotateCcw } from '@lucide/svelte'

  const decisionGrid = $derived(trainingLabStore.decisionGrid)
  const trainData = $derived(datasetExplorerStore.split.train)
  const valData = $derived(datasetExplorerStore.split.validation)
  const selectedPrediction = $derived(trainingLabStore.selectedPrediction)
  const metadata = $derived(datasetExplorerStore.metadata)

  // Local Zoom Controls
  let zoomLevel = $state<number>(1.0)
  const baseRange = 5.5
  const currentRange = $derived(baseRange / zoomLevel)

  const svgWidth = 460
  const svgHeight = 460
  const margin = 40
  const plotW = svgWidth - margin * 2
  const plotH = svgHeight - margin * 2

  function toSvgX(x: number): number {
    return margin + ((x + currentRange) / (currentRange * 2)) * plotW
  }

  function toSvgY(y: number): number {
    return margin + plotH - ((y + currentRange) / (currentRange * 2)) * plotH
  }

  // Cell size for grid heat map (scales with zoomLevel so zoomed views stay seamless)
  const cellSize = $derived.by<number>(() => {
    if (!decisionGrid || decisionGrid.resolution <= 1) return 15
    return (plotW / (decisionGrid.resolution - 1)) * zoomLevel * 1.08
  })

  function selectPoint(pt: DataPoint): void {
    const matched = trainingLabStore.allPredictions.find((p) => p.id === pt.id)
    if (matched) {
      trainingLabStore.selectPrediction(matched)
    }
  }

  function handlePointKeyDown(e: KeyboardEvent, pt: DataPoint): void {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      selectPoint(pt)
    }
  }

  function zoomIn(): void {
    zoomLevel = Math.min(2.5, Math.round((zoomLevel + 0.25) * 100) / 100)
  }

  function zoomOut(): void {
    zoomLevel = Math.max(0.6, Math.round((zoomLevel - 0.25) * 100) / 100)
  }

  function resetZoom(): void {
    zoomLevel = 1.0
  }
</script>

<div
  class="relative flex flex-col items-center rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs"
>
  <!-- Header -->
  <div class="flex w-full items-center justify-between pb-3">
    <div class="flex items-center gap-2">
      <h3 class="text-sm font-semibold text-slate-800">
        Model Decision Boundary ({metadata.featureSymbols[0]} vs {metadata.featureSymbols[1]})
      </h3>
    </div>

    <!-- Zoom Controls -->
    <div class="flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 p-1">
      <button
        type="button"
        onclick={zoomIn}
        disabled={zoomLevel >= 2.5}
        class="rounded-lg p-1.5 text-slate-600 transition hover:bg-white disabled:opacity-40"
        title="Zoom In"
        aria-label="Zoom In"
      >
        <ZoomIn class="h-3.5 w-3.5" />
      </button>
      <button
        type="button"
        onclick={zoomOut}
        disabled={zoomLevel <= 0.6}
        class="rounded-lg p-1.5 text-slate-600 transition hover:bg-white disabled:opacity-40"
        title="Zoom Out"
        aria-label="Zoom Out"
      >
        <ZoomOut class="h-3.5 w-3.5" />
      </button>
      <button
        type="button"
        onclick={resetZoom}
        class="rounded-lg p-1.5 text-slate-600 transition hover:bg-white"
        title="Reset Zoom"
        aria-label="Reset Zoom"
      >
        <RotateCcw class="h-3.5 w-3.5" />
      </button>
    </div>
  </div>

  <!-- SVG Plot Canvas -->
  <div class="relative w-full max-w-[460px]">
    <svg
      viewBox="0 0 {svgWidth} {svgHeight}"
      class="h-auto w-full touch-none overflow-hidden rounded-xl border border-slate-100 bg-slate-50 select-none"
      role="img"
      aria-label="Trained Neural Network Decision Boundary Canvas"
    >
      <!-- Layer 1: Predicted Background Decision Field -->
      <g class="decision-field">
        {#if decisionGrid}
          {#each decisionGrid.points as cell (`${cell.x}_${cell.y}`)}
            {@const cx = toSvgX(cell.x)}
            {@const cy = toSvgY(cell.y)}
            <!-- Color: Blue for Class 0 (p < 0.5), Amber for Class 1 (p >= 0.5) -->
            {@const isClass1 = cell.probability >= 0.5}
            {@const confidence = Math.abs(cell.probability - 0.5) * 2}
            {@const fill = isClass1
              ? `rgba(245, 158, 11, ${0.08 + confidence * 0.28})`
              : `rgba(59, 130, 246, ${0.08 + confidence * 0.28})`}

            <rect
              x={cx - cellSize / 2}
              y={cy - cellSize / 2}
              width={cellSize}
              height={cellSize}
              {fill}
            />
          {/each}
        {/if}
      </g>

      <!-- Layer 2: Main Coordinate Axes (X=0, Y=0) -->
      <g class="stroke-slate-300" stroke-width="1.2">
        <line x1={margin} y1={toSvgY(0)} x2={margin + plotW} y2={toSvgY(0)} />
        <line x1={toSvgX(0)} y1={margin} x2={toSvgX(0)} y2={margin + plotH} />
      </g>

      <!-- Layer 3: Validation Dataset Points (Ghost/Hollow appearance) -->
      <g class="val-points opacity-80">
        {#each valData as pt (pt.id)}
          {@const cx = toSvgX(pt.features[0])}
          {@const cy = toSvgY(pt.features[1])}
          {@const isClass0 = pt.label === 0}
          {@const isSelected = selectedPrediction?.id === pt.id}

          {#if isSelected}
            <circle
              {cx}
              {cy}
              r="10"
              class="animate-pulse fill-blue-500/20 stroke-blue-600 stroke-2"
            />
          {/if}

          {#if isClass0}
            <circle
              {cx}
              {cy}
              r={isSelected ? 6 : 4}
              class="cursor-pointer fill-blue-300 stroke-blue-700 stroke-1"
              role="button"
              tabindex="0"
              aria-label="Validation Sample {pt.id}: Class 0"
              onclick={() => selectPoint(pt)}
              onkeydown={(e) => handlePointKeyDown(e, pt)}
            />
          {:else}
            {@const d = isSelected ? 6.5 : 4.5}
            <polygon
              points="{cx},{cy - d} {cx + d},{cy} {cx},{cy + d} {cx - d},{cy}"
              class="cursor-pointer fill-amber-200 stroke-amber-700 stroke-1"
              role="button"
              tabindex="0"
              aria-label="Validation Sample {pt.id}: Class 1"
              onclick={() => selectPoint(pt)}
              onkeydown={(e) => handlePointKeyDown(e, pt)}
            />
          {/if}
        {/each}
      </g>

      <!-- Layer 4: Training Dataset Points (Solid prominent markers) -->
      <g class="train-points">
        {#each trainData as pt (pt.id)}
          {@const cx = toSvgX(pt.features[0])}
          {@const cy = toSvgY(pt.features[1])}
          {@const isClass0 = pt.label === 0}
          {@const isSelected = selectedPrediction?.id === pt.id}

          {#if isSelected}
            <circle
              {cx}
              {cy}
              r="10"
              class="animate-pulse fill-blue-500/20 stroke-blue-600 stroke-2"
            />
          {/if}

          {#if isClass0}
            <circle
              {cx}
              {cy}
              r={isSelected ? 6 : 4.5}
              class="cursor-pointer transition-transform hover:scale-125 {isSelected
                ? 'fill-blue-600 stroke-white stroke-2 drop-shadow-md'
                : 'fill-blue-500 stroke-blue-800 stroke-[1.2]'}"
              role="button"
              tabindex="0"
              aria-label="Training Sample {pt.id}: Class 0"
              onclick={() => selectPoint(pt)}
              onkeydown={(e) => handlePointKeyDown(e, pt)}
            />
          {:else}
            {@const d = isSelected ? 7 : 5.5}
            <polygon
              points="{cx},{cy - d} {cx + d},{cy} {cx},{cy + d} {cx - d},{cy}"
              class="cursor-pointer transition-transform hover:scale-125 {isSelected
                ? 'fill-amber-500 stroke-white stroke-2 drop-shadow-md'
                : 'fill-amber-400 stroke-amber-800 stroke-[1.2]'}"
              role="button"
              tabindex="0"
              aria-label="Training Sample {pt.id}: Class 1"
              onclick={() => selectPoint(pt)}
              onkeydown={(e) => handlePointKeyDown(e, pt)}
            />
          {/if}
        {/each}
      </g>
    </svg>
  </div>

  <!-- Legend -->
  <div
    class="mt-3 flex w-full flex-wrap items-center justify-between border-t border-slate-100 pt-3 text-xs"
  >
    <div class="flex flex-wrap items-center gap-4">
      <!-- Background zones -->
      <div class="flex items-center gap-1.5">
        <span class="h-3 w-3 rounded border border-blue-400 bg-blue-100"></span>
        <span class="text-slate-600">Model Predicts Class 0</span>
      </div>

      <div class="flex items-center gap-1.5">
        <span class="h-3 w-3 rounded border border-amber-400 bg-amber-100"></span>
        <span class="text-slate-600">Model Predicts Class 1</span>
      </div>

      <!-- Point markers -->
      <div class="flex items-center gap-1.5">
        <span class="h-2 w-2 rounded-full bg-blue-500"></span>
        <span class="h-2 w-2 rotate-45 bg-amber-400"></span>
        <span class="text-[11px] font-medium text-slate-500">Dataset Samples</span>
      </div>
    </div>

    <span class="text-[11px] text-slate-400">
      Grid: {decisionGrid?.resolution ?? 26}×{decisionGrid?.resolution ?? 26} evaluations
    </span>
  </div>
</div>
