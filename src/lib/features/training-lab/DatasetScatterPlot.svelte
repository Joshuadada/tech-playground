<script lang="ts">
  import { datasetExplorerStore } from './dataset-explorer-state.svelte'
  import type { DataPoint } from '../../engines/training'
  import { ZoomIn, ZoomOut, RotateCcw } from '@lucide/svelte'

  // Reactive state from store
  const metadata = $derived(datasetExplorerStore.metadata)
  const visiblePoints = $derived(datasetExplorerStore.visiblePoints)
  const selectedPoint = $derived(datasetExplorerStore.selectedPoint)
  const hoveredPoint = $derived(datasetExplorerStore.hoveredPoint)
  const splitMap = $derived(datasetExplorerStore.splitMap)
  const activeSubset = $derived(datasetExplorerStore.activeSubset)

  // Local plot view zoom & pan
  let zoomLevel = $state<number>(1.0)
  const baseRange = 5.5

  const currentRange = $derived(baseRange / zoomLevel)

  // SVG dimensions
  const svgWidth = 500
  const svgHeight = 500
  const margin = 45
  const plotWidth = svgWidth - margin * 2
  const plotHeight = svgHeight - margin * 2

  // Transform Cartesian coordinate to SVG coordinate
  function toSvgX(x: number): number {
    return margin + ((x + currentRange) / (currentRange * 2)) * plotWidth
  }

  function toSvgY(y: number): number {
    // Invert Y axis
    return margin + plotHeight - ((y + currentRange) / (currentRange * 2)) * plotHeight
  }

  // Grid tick values
  const ticks = $derived.by(() => {
    const step = currentRange > 6 ? 3 : currentRange > 3 ? 2 : 1
    const list: number[] = []
    for (let t = -Math.floor(currentRange); t <= Math.floor(currentRange); t += step) {
      if (t !== 0) list.push(t)
    }
    return list
  })

  function handlePointClick(pt: DataPoint): void {
    if (selectedPoint?.id === pt.id) {
      datasetExplorerStore.selectPoint(null)
    } else {
      datasetExplorerStore.selectPoint(pt)
    }
  }

  function handlePointKeyDown(e: KeyboardEvent, pt: DataPoint): void {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      handlePointClick(pt)
    }
  }

  function zoomIn(): void {
    zoomLevel = Math.min(2.5, Math.round((zoomLevel + 0.25) * 100) / 100)
  }

  function zoomOut(): void {
    zoomLevel = Math.max(0.5, Math.round((zoomLevel - 0.25) * 100) / 100)
  }

  function resetZoom(): void {
    zoomLevel = 1.0
  }
</script>

<div
  class="relative flex flex-col items-center rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs"
>
  <!-- Plot Header & Controls -->
  <div class="flex w-full items-center justify-between pb-3">
    <div class="flex items-center gap-2">
      <h3 class="text-sm font-semibold text-slate-800">
        2D Scatter Plot ({metadata.featureSymbols[0]} vs {metadata.featureSymbols[1]})
      </h3>
      <span class="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600">
        {visiblePoints.length} Points Displayed
      </span>
    </div>

    <!-- Zoom Controls -->
    <div class="flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 p-1">
      <button
        type="button"
        onclick={zoomIn}
        disabled={zoomLevel >= 2.5}
        class="rounded-lg p-1.5 text-slate-600 transition hover:bg-white hover:text-slate-900 disabled:opacity-40"
        title="Zoom In"
        aria-label="Zoom In"
      >
        <ZoomIn class="h-3.5 w-3.5" />
      </button>
      <button
        type="button"
        onclick={zoomOut}
        disabled={zoomLevel <= 0.5}
        class="rounded-lg p-1.5 text-slate-600 transition hover:bg-white hover:text-slate-900 disabled:opacity-40"
        title="Zoom Out"
        aria-label="Zoom Out"
      >
        <ZoomOut class="h-3.5 w-3.5" />
      </button>
      <button
        type="button"
        onclick={resetZoom}
        class="rounded-lg p-1.5 text-slate-600 transition hover:bg-white hover:text-slate-900"
        title="Reset Zoom"
        aria-label="Reset Zoom"
      >
        <RotateCcw class="h-3.5 w-3.5" />
      </button>
    </div>
  </div>

  <!-- SVG Plot Canvas -->
  <div class="relative w-full max-w-[500px]">
    <svg
      viewBox="0 0 {svgWidth} {svgHeight}"
      class="h-auto w-full touch-none overflow-visible rounded-xl border border-slate-100 bg-slate-50/70 select-none"
      role="img"
      aria-label="Interactive 2D Dataset Scatter Plot"
    >
      <!-- Background grid lines -->
      <g class="stroke-slate-200/60" stroke-width="1" stroke-dasharray="3 3">
        {#each ticks as t (t)}
          <!-- Vertical grid line -->
          <line x1={toSvgX(t)} y1={margin} x2={toSvgX(t)} y2={margin + plotHeight} />
          <!-- Horizontal grid line -->
          <line x1={margin} y1={toSvgY(t)} x2={margin + plotWidth} y2={toSvgY(t)} />
        {/each}
      </g>

      <!-- Main Axes (X=0 and Y=0) -->
      <g class="stroke-slate-400" stroke-width="1.5">
        <!-- X Axis (Y = 0) -->
        <line x1={margin} y1={toSvgY(0)} x2={margin + plotWidth} y2={toSvgY(0)} />
        <!-- Y Axis (X = 0) -->
        <line x1={toSvgX(0)} y1={margin} x2={toSvgX(0)} y2={margin + plotHeight} />
      </g>

      <!-- Tick Labels -->
      <g class="fill-slate-400 font-mono text-[10px] select-none" text-anchor="middle">
        {#each ticks as t (t)}
          <!-- X tick labels -->
          <text x={toSvgX(t)} y={toSvgY(0) + 14}>{t}</text>
          <!-- Y tick labels -->
          <text x={toSvgX(0) - 10} y={toSvgY(t) + 3} text-anchor="end">{t}</text>
        {/each}
      </g>

      <!-- Axis Title Labels -->
      <text
        x={margin + plotWidth}
        y={toSvgY(0) - 8}
        text-anchor="end"
        class="fill-slate-700 text-xs font-semibold"
      >
        {metadata.featureSymbols[0]} ({metadata.featureNames[0]})
      </text>
      <text
        x={toSvgX(0) + 8}
        y={margin + 12}
        text-anchor="start"
        class="fill-slate-700 text-xs font-semibold"
      >
        {metadata.featureSymbols[1]} ({metadata.featureNames[1]})
      </text>

      <!-- Data Points -->
      <g class="data-points">
        {#each visiblePoints as pt (pt.id)}
          {@const cx = toSvgX(pt.features[0])}
          {@const cy = toSvgY(pt.features[1])}
          {@const isClass0 = pt.label === 0}
          {@const isSelected = selectedPoint?.id === pt.id}
          {@const isHovered = hoveredPoint?.id === pt.id}
          {@const splitSub = splitMap.get(pt.id) || 'train'}

          <!-- Selection Pulse / Highlight Halo -->
          {#if isSelected || isHovered}
            <circle
              {cx}
              {cy}
              r={isSelected ? 11 : 8}
              class="{isSelected
                ? 'animate-pulse fill-blue-500/20 stroke-blue-600'
                : 'fill-slate-400/20 stroke-slate-500'} stroke-2"
            />
          {/if}

          <!-- Distinct Shapes: Class 0 = Circle, Class 1 = Diamond -->
          {#if isClass0}
            <circle
              {cx}
              {cy}
              r={isSelected ? 6 : 4.5}
              class="cursor-pointer transition-all duration-150 {isSelected
                ? 'fill-blue-600 stroke-white stroke-2 drop-shadow-sm'
                : 'fill-blue-500 stroke-blue-700 stroke-[1.2] hover:scale-125 hover:fill-blue-600'}"
              role="button"
              tabindex="0"
              aria-label="Sample {pt.id}: Class 0, x1={pt.features[0]}, x2={pt
                .features[1]}, split={splitSub}"
              onclick={() => handlePointClick(pt)}
              onkeydown={(e) => handlePointKeyDown(e, pt)}
              onmouseenter={() => datasetExplorerStore.setHoveredPoint(pt)}
              onmouseleave={() => datasetExplorerStore.setHoveredPoint(null)}
            />
          {:else}
            <!-- Class 1 Diamond Shape -->
            {@const dSize = isSelected ? 7 : 5.5}
            <polygon
              points="{cx},{cy - dSize} {cx + dSize},{cy} {cx},{cy + dSize} {cx - dSize},{cy}"
              class="cursor-pointer transition-all duration-150 {isSelected
                ? 'fill-amber-500 stroke-white stroke-2 drop-shadow-sm'
                : 'fill-amber-400 stroke-amber-600 stroke-[1.2] hover:scale-125 hover:fill-amber-500'}"
              role="button"
              tabindex="0"
              aria-label="Sample {pt.id}: Class 1, x1={pt.features[0]}, x2={pt
                .features[1]}, split={splitSub}"
              onclick={() => handlePointClick(pt)}
              onkeydown={(e) => handlePointKeyDown(e, pt)}
              onmouseenter={() => datasetExplorerStore.setHoveredPoint(pt)}
              onmouseleave={() => datasetExplorerStore.setHoveredPoint(null)}
            />
          {/if}
        {/each}
      </g>
    </svg>

    <!-- Float Tooltip when Point is Hovered or Selected -->
    {#if hoveredPoint || selectedPoint}
      {@const activePt = hoveredPoint || selectedPoint!}
      {@const splitName = splitMap.get(activePt.id) || 'train'}
      <div
        class="pointer-events-none absolute bottom-2 left-2 flex items-center gap-2 rounded-xl border border-slate-200 bg-white/95 px-3 py-1.5 text-xs shadow-md backdrop-blur-xs"
      >
        <span
          class="inline-block h-2.5 w-2.5 rounded-full {activePt.label === 0
            ? 'bg-blue-500 ring-2 ring-blue-300'
            : 'bg-amber-400 ring-2 ring-amber-300'}"
        ></span>
        <span class="font-mono font-semibold text-slate-800">{activePt.id}</span>
        <span class="text-slate-400">•</span>
        <span class="text-slate-600">
          [{metadata.featureSymbols[0]}: <b>{activePt.features[0]}</b>, {metadata
            .featureSymbols[1]}: <b>{activePt.features[1]}</b>]
        </span>
        <span class="text-slate-400">•</span>
        <span class="font-semibold {activePt.label === 0 ? 'text-blue-700' : 'text-amber-700'}">
          {metadata.classLabels[activePt.label]}
        </span>
        <span
          class="py-0.2 rounded bg-slate-100 px-1 text-[10px] font-medium text-slate-500 uppercase"
        >
          {splitName}
        </span>
      </div>
    {/if}
  </div>

  <!-- Legend -->
  <div
    class="mt-3 flex w-full flex-wrap items-center justify-between border-t border-slate-100 pt-3 text-xs"
  >
    <div class="flex items-center gap-4">
      <!-- Class 0 Circle Legend -->
      <div class="flex items-center gap-1.5">
        <span
          class="flex h-3.5 w-3.5 items-center justify-center rounded-full bg-blue-500 text-white"
        ></span>
        <span class="font-medium text-slate-700">
          ● {metadata.classLabels[0]}
        </span>
      </div>

      <!-- Class 1 Diamond Legend -->
      <div class="flex items-center gap-1.5">
        <span class="flex h-3 w-3 rotate-45 items-center justify-center bg-amber-400"></span>
        <span class="font-medium text-slate-700">
          ◆ {metadata.classLabels[1]}
        </span>
      </div>
    </div>

    <!-- Active subset note -->
    <div class="text-[11px] text-slate-400">
      Filtered: <span class="font-semibold text-slate-600 capitalize">{activeSubset}</span> set
    </div>
  </div>
</div>
