<script lang="ts">
  import { datasetExplorerStore } from './dataset-explorer-state.svelte'
  import { Crosshair, HelpCircle, X, FunctionSquare } from '@lucide/svelte'

  const metadata = $derived(datasetExplorerStore.metadata)
  const selectedPoint = $derived(datasetExplorerStore.selectedPoint)
  const hoveredPoint = $derived(datasetExplorerStore.hoveredPoint)
  const splitMap = $derived(datasetExplorerStore.splitMap)

  const activePoint = $derived(selectedPoint || hoveredPoint)
  const splitSub = $derived(activePoint ? splitMap.get(activePoint.id) || 'train' : null)
</script>

<div class="space-y-4">
  <!-- Selected Point Inspection Card -->
  <div class="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs">
    <div class="flex items-center justify-between border-b border-slate-100 pb-3">
      <div class="flex items-center gap-2">
        <Crosshair class="h-4 w-4 text-blue-600" />
        <h3 class="text-sm font-semibold text-slate-800">Sample Inspector</h3>
      </div>
      {#if selectedPoint}
        <button
          type="button"
          onclick={() => datasetExplorerStore.selectPoint(null)}
          class="flex items-center gap-1 text-xs text-slate-400 hover:text-slate-600"
          title="Clear point selection"
        >
          <X class="h-3.5 w-3.5" />
          <span>Deselect</span>
        </button>
      {/if}
    </div>

    {#if activePoint}
      <div class="mt-4 space-y-3">
        <!-- Point ID and Split Badge -->
        <div class="flex items-center justify-between">
          <div class="flex items-center gap-2">
            <span
              class="flex h-4 w-4 items-center justify-center rounded-full {activePoint.label === 0
                ? 'bg-blue-500'
                : 'bg-amber-400'}"
            ></span>
            <span class="font-mono text-sm font-semibold text-slate-900">{activePoint.id}</span>
          </div>

          <span
            class="rounded-full px-2.5 py-0.5 text-[11px] font-semibold tracking-wider uppercase {splitSub ===
            'train'
              ? 'border border-blue-200 bg-blue-50 text-blue-700'
              : splitSub === 'validation'
                ? 'border border-amber-200 bg-amber-50 text-amber-700'
                : 'border border-emerald-200 bg-emerald-50 text-emerald-700'}"
          >
            {splitSub} Set
          </span>
        </div>

        <!-- Coordinates Breakdown -->
        <div class="grid grid-cols-2 gap-2">
          <div class="rounded-xl border border-slate-100 bg-slate-50 p-2.5">
            <div class="text-[11px] font-medium text-slate-500">
              {metadata.featureSymbols[0]} ({metadata.featureNames[0]})
            </div>
            <div class="mt-1 font-mono text-base font-semibold text-slate-800">
              {activePoint.features[0].toFixed(4)}
            </div>
          </div>

          <div class="rounded-xl border border-slate-100 bg-slate-50 p-2.5">
            <div class="text-[11px] font-medium text-slate-500">
              {metadata.featureSymbols[1]} ({metadata.featureNames[1]})
            </div>
            <div class="mt-1 font-mono text-base font-semibold text-slate-800">
              {activePoint.features[1].toFixed(4)}
            </div>
          </div>
        </div>

        <!-- Target Label Category -->
        <div class="rounded-xl border border-slate-100 bg-slate-50/70 p-3">
          <div class="text-[11px] font-medium text-slate-500">Target Classification Label (y)</div>
          <div class="mt-1 flex items-center justify-between">
            <span
              class="text-sm font-semibold {activePoint.label === 0
                ? 'text-blue-700'
                : 'text-amber-700'}"
            >
              {metadata.classLabels[activePoint.label]}
            </span>
            <span class="font-mono text-xs font-semibold text-slate-400">
              Label Value: {activePoint.label}
            </span>
          </div>
        </div>
      </div>
    {:else}
      <!-- Empty Prompt State -->
      <div class="py-6 text-center">
        <HelpCircle class="mx-auto h-7 w-7 text-slate-300" />
        <h4 class="mt-2 text-xs font-semibold text-slate-700">No Point Selected</h4>
        <p class="mx-auto mt-1 max-w-xs text-[11px] text-slate-400">
          Hover over or click any circle or diamond on the scatter plot to inspect its coordinates
          and label.
        </p>
      </div>
    {/if}
  </div>

  <!-- Mathematical Rule Reference Card -->
  <div
    class="rounded-2xl border border-slate-200 bg-gradient-to-br from-white to-slate-50 p-5 shadow-2xs"
  >
    <div class="flex items-center gap-2 border-b border-slate-100 pb-3">
      <FunctionSquare class="h-4 w-4 text-indigo-600" />
      <h3 class="text-sm font-semibold text-slate-800">Ground Truth Rule</h3>
    </div>

    <div class="mt-3 space-y-2">
      <p
        class="rounded-xl border border-indigo-100 bg-indigo-50/70 p-2.5 font-mono text-xs font-semibold text-indigo-900"
      >
        {metadata.mathematicalRule}
      </p>
      <p class="text-xs leading-relaxed text-slate-600">
        {metadata.longDescription}
      </p>
    </div>
  </div>
</div>
