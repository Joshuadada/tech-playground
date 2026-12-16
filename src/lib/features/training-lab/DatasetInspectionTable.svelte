<script lang="ts">
  import { datasetExplorerStore } from './dataset-explorer-state.svelte'
  import { Table, ChevronLeft, ChevronRight } from '@lucide/svelte'
  import type { DataPoint } from '../../engines/training'

  const metadata = $derived(datasetExplorerStore.metadata)
  const visiblePoints = $derived(datasetExplorerStore.visiblePoints)
  const selectedPoint = $derived(datasetExplorerStore.selectedPoint)
  const splitMap = $derived(datasetExplorerStore.splitMap)
  const activeSubset = $derived(datasetExplorerStore.activeSubset)

  // Pagination state
  let currentPage = $state<number>(1)
  const pageSize = 12

  const totalPages = $derived(Math.max(1, Math.ceil(visiblePoints.length / pageSize)))

  // Clamp current page if visiblePoints changes
  $effect(() => {
    if (currentPage > totalPages) {
      currentPage = totalPages
    }
    if (currentPage < 1) {
      currentPage = 1
    }
  })

  const pagedPoints = $derived.by<DataPoint[]>(() => {
    const start = (currentPage - 1) * pageSize
    return visiblePoints.slice(start, start + pageSize)
  })

  function selectPoint(pt: DataPoint): void {
    datasetExplorerStore.selectPoint(pt)
  }
</script>

<div class="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs">
  <div
    class="flex flex-col gap-2 border-b border-slate-100 pb-3 sm:flex-row sm:items-center sm:justify-between"
  >
    <div class="flex items-center gap-2">
      <Table class="h-4 w-4 text-blue-600" />
      <h3 class="text-sm font-semibold text-slate-800">Numerical Data Records Table</h3>
    </div>

    <div class="flex items-center gap-2 text-xs text-slate-500">
      <span>Subset: <b class="text-slate-700 capitalize">{activeSubset}</b></span>
      <span>•</span>
      <span>Total: <b class="text-slate-700">{visiblePoints.length}</b> rows</span>
    </div>
  </div>

  <!-- Table Container -->
  <div class="overflow-x-auto rounded-xl border border-slate-100">
    <table class="w-full text-left text-xs">
      <thead class="border-b border-slate-100 bg-slate-50 text-[11px] font-semibold text-slate-500">
        <tr>
          <th class="px-3 py-2.5">Sample ID</th>
          <th class="px-3 py-2.5">{metadata.featureSymbols[0]} ({metadata.featureNames[0]})</th>
          <th class="px-3 py-2.5">{metadata.featureSymbols[1]} ({metadata.featureNames[1]})</th>
          <th class="px-3 py-2.5">Target Label (y)</th>
          <th class="px-3 py-2.5">Split Assignment</th>
          <th class="px-3 py-2.5 text-right">Action</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-slate-100 font-mono">
        {#each pagedPoints as pt (pt.id)}
          {@const isSelected = selectedPoint?.id === pt.id}
          {@const isClass0 = pt.label === 0}
          {@const splitSub = splitMap.get(pt.id) || 'train'}

          <tr
            onclick={() => selectPoint(pt)}
            class="cursor-pointer transition-colors {isSelected
              ? 'bg-blue-50/70 font-semibold text-blue-900'
              : 'text-slate-700 hover:bg-slate-50/80'}"
          >
            <!-- ID -->
            <td class="px-3 py-2 font-semibold">
              {pt.id}
            </td>

            <!-- Feature 1 -->
            <td class="px-3 py-2">
              {pt.features[0].toFixed(4)}
            </td>

            <!-- Feature 2 -->
            <td class="px-3 py-2">
              {pt.features[1].toFixed(4)}
            </td>

            <!-- Target Label -->
            <td class="px-3 py-2 font-sans">
              <span
                class="inline-flex items-center gap-1.5 rounded-md px-2 py-0.5 text-[11px] font-semibold {isClass0
                  ? 'bg-blue-50 text-blue-700'
                  : 'bg-amber-50 text-amber-700'}"
              >
                <span class="h-1.5 w-1.5 rounded-full {isClass0 ? 'bg-blue-500' : 'bg-amber-500'}"
                ></span>
                {metadata.classLabels[pt.label]} ({pt.label})
              </span>
            </td>

            <!-- Split Partition -->
            <td class="px-3 py-2 font-sans">
              <span
                class="rounded px-1.5 py-0.5 text-[10px] font-semibold tracking-wider uppercase {splitSub ===
                'train'
                  ? 'bg-blue-100 text-blue-800'
                  : splitSub === 'validation'
                    ? 'bg-amber-100 text-amber-800'
                    : 'bg-emerald-100 text-emerald-800'}"
              >
                {splitSub}
              </span>
            </td>

            <!-- Action -->
            <td class="px-3 py-2 text-right font-sans">
              <button
                type="button"
                onclick={(e) => {
                  e.stopPropagation()
                  selectPoint(pt)
                }}
                class="rounded px-2 py-0.5 text-[11px] font-medium {isSelected
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-500 hover:bg-slate-200'}"
              >
                {isSelected ? 'Selected' : 'Inspect'}
              </button>
            </td>
          </tr>
        {/each}
      </tbody>
    </table>
  </div>

  <!-- Pagination Controls -->
  <div class="flex items-center justify-between pt-2">
    <span class="text-xs text-slate-400">
      Page <b class="text-slate-700">{currentPage}</b> of <b class="text-slate-700">{totalPages}</b>
    </span>

    <div class="flex items-center gap-1">
      <button
        type="button"
        onclick={() => (currentPage = Math.max(1, currentPage - 1))}
        disabled={currentPage <= 1}
        class="flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-semibold text-slate-600 transition hover:bg-slate-50 disabled:opacity-40"
      >
        <ChevronLeft class="h-3.5 w-3.5" />
        <span>Prev</span>
      </button>

      <button
        type="button"
        onclick={() => (currentPage = Math.min(totalPages, currentPage + 1))}
        disabled={currentPage >= totalPages}
        class="flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-semibold text-slate-600 transition hover:bg-slate-50 disabled:opacity-40"
      >
        <span>Next</span>
        <ChevronRight class="h-3.5 w-3.5" />
      </button>
    </div>
  </div>
</div>
