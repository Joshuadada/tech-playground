<script lang="ts">
  import { DATASET_METADATA_REGISTRY, type DatasetMetadata } from '../../engines/training'
  import { datasetExplorerStore } from './dataset-explorer-state.svelte'
  import Badge from '../../components/ui/Badge.svelte'
  import { Sparkles, Activity, Disc, Shuffle } from '@lucide/svelte'

  const datasets: DatasetMetadata[] = Object.values(DATASET_METADATA_REGISTRY)

  const selectedId = $derived(datasetExplorerStore.selectedDatasetId)

  function getDifficultyVariant(difficulty: string): 'neutral' | 'info' | 'warning' {
    if (difficulty === 'Beginner') return 'info'
    if (difficulty === 'Intermediate') return 'warning'
    return 'neutral'
  }
</script>

<div class="space-y-3">
  <div class="flex items-center justify-between">
    <h3 class="text-sm font-semibold tracking-tight text-slate-800">Select Benchmark Dataset</h3>
    <span class="text-xs font-medium text-slate-500">4 2D Synthetic Benchmark Patterns</span>
  </div>

  <div class="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
    {#each datasets as ds (ds.id)}
      {@const isSelected = selectedId === ds.id}
      <button
        type="button"
        onclick={() => datasetExplorerStore.selectDataset(ds.id)}
        class="group relative flex flex-col justify-between rounded-2xl border p-4 text-left transition-all duration-200 {isSelected
          ? 'border-blue-500 bg-blue-50/40 shadow-xs ring-2 ring-blue-500/20'
          : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/70 hover:shadow-2xs'}"
        aria-pressed={isSelected}
      >
        <div>
          <!-- Header with icon and difficulty badge -->
          <div class="flex items-start justify-between gap-2">
            <div
              class="flex h-8 w-8 items-center justify-center rounded-xl {isSelected
                ? 'bg-blue-600 text-white'
                : 'bg-slate-100 text-slate-600 group-hover:bg-slate-200'}"
            >
              {#if ds.id === 'linearly-separable'}
                <Sparkles class="h-4 w-4" />
              {:else if ds.id === 'xor'}
                <Shuffle class="h-4 w-4" />
              {:else if ds.id === 'circle'}
                <Disc class="h-4 w-4" />
              {:else}
                <Activity class="h-4 w-4" />
              {/if}
            </div>

            <Badge variant={getDifficultyVariant(ds.difficulty)}>
              {ds.difficulty}
            </Badge>
          </div>

          <!-- Title and Description -->
          <div class="mt-3">
            <h4
              class="text-sm font-semibold {isSelected
                ? 'text-blue-900'
                : 'text-slate-800 group-hover:text-slate-900'}"
            >
              {ds.name}
            </h4>
            <p class="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-500">
              {ds.shortDescription}
            </p>
          </div>
        </div>

        <!-- Footer concept tag -->
        <div class="mt-4 border-t border-slate-100/80 pt-2.5">
          <span class="block truncate text-[11px] font-medium text-slate-400">
            Concept: <span class="font-semibold text-slate-600">{ds.targetConcept}</span>
          </span>
        </div>
      </button>
    {/each}
  </div>
</div>
