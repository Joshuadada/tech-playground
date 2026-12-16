<script lang="ts">
  import { datasetExplorerStore, type ActiveDataSubset } from './dataset-explorer-state.svelte'
  import { RotateCcw, Dices, Layers } from '@lucide/svelte'

  const sampleCount = $derived(datasetExplorerStore.sampleCount)
  const seed = $derived(datasetExplorerStore.seed)
  const activeSubset = $derived(datasetExplorerStore.activeSubset)
  const split = $derived(datasetExplorerStore.split)

  const subsets: Array<{ id: ActiveDataSubset; label: string; count: number; color: string }> =
    $derived([
      { id: 'all', label: 'All Samples', count: split.counts.total, color: 'text-slate-700' },
      { id: 'train', label: 'Train Set', count: split.counts.train, color: 'text-blue-600' },
      {
        id: 'validation',
        label: 'Validation Set',
        count: split.counts.validation,
        color: 'text-amber-600',
      },
      { id: 'test', label: 'Test Set', count: split.counts.test, color: 'text-emerald-600' },
    ])
</script>

<div class="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs">
  <div class="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
    <!-- Left: Subset Filter Switcher -->
    <div class="flex flex-wrap items-center gap-1.5">
      <div class="flex items-center gap-1.5 pr-2 text-xs font-semibold text-slate-500">
        <Layers class="h-3.5 w-3.5 text-slate-400" />
        <span>View Subset:</span>
      </div>

      <div class="flex flex-wrap items-center gap-1 rounded-xl bg-slate-100 p-1">
        {#each subsets as sub (sub.id)}
          {@const isActive = activeSubset === sub.id}
          <button
            type="button"
            onclick={() => datasetExplorerStore.setActiveSubset(sub.id)}
            class="flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium transition-all {isActive
              ? 'bg-white font-semibold text-slate-900 shadow-2xs'
              : 'text-slate-600 hover:text-slate-900'}"
          >
            <span>{sub.label}</span>
            <span
              class="py-0.2 rounded-md px-1.5 text-[10px] font-semibold {isActive
                ? 'bg-slate-100 ' + sub.color
                : 'text-slate-400'}"
            >
              {sub.count}
            </span>
          </button>
        {/each}
      </div>
    </div>

    <!-- Right: Parameter Tuning & Regeneration -->
    <div class="flex flex-wrap items-center gap-4 text-xs">
      <!-- Sample Count Slider -->
      <div class="flex items-center gap-2">
        <label for="sample-count-slider" class="font-medium text-slate-600">
          Samples: <span class="font-semibold text-slate-800">{sampleCount}</span>
        </label>
        <input
          id="sample-count-slider"
          type="range"
          min="20"
          max="500"
          step="20"
          value={sampleCount}
          oninput={(e) => datasetExplorerStore.setSampleCount(Number(e.currentTarget.value))}
          class="h-1.5 w-24 cursor-pointer accent-blue-600 sm:w-32"
          aria-label="Sample count slider"
        />
      </div>

      <!-- Seed Input & Button -->
      <div class="flex items-center gap-1.5">
        <span class="font-medium text-slate-600">Seed:</span>
        <input
          type="number"
          min="1"
          max="999999"
          value={seed}
          onchange={(e) => datasetExplorerStore.setSeed(Number(e.currentTarget.value))}
          class="w-16 rounded-lg border border-slate-200 px-2 py-1 text-center font-mono font-semibold text-slate-700 focus:border-blue-500 focus:outline-none"
          aria-label="Dataset seed"
        />
        <button
          type="button"
          onclick={() => datasetExplorerStore.regenerateSeed()}
          class="flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 font-semibold text-slate-700 transition hover:bg-slate-100 hover:text-slate-900 active:scale-95"
          title="Regenerate with a new random seed"
        >
          <Dices class="h-3.5 w-3.5 text-blue-600" />
          <span>Shuffle</span>
        </button>
      </div>

      <!-- Reset Action -->
      <button
        type="button"
        onclick={() => datasetExplorerStore.resetToDefaults()}
        class="flex items-center gap-1 rounded-lg px-2 py-1 font-medium text-slate-500 transition hover:bg-slate-100 hover:text-slate-800"
        title="Reset configuration to defaults"
      >
        <RotateCcw class="h-3 w-3" />
        <span>Reset</span>
      </button>
    </div>
  </div>
</div>
