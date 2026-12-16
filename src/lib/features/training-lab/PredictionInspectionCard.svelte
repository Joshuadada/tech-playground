<script lang="ts">
  import { trainingLabStore } from './training-lab-state.svelte'
  import { datasetExplorerStore } from './dataset-explorer-state.svelte'
  import { CheckCircle2, XCircle, MousePointerClick, X } from '@lucide/svelte'

  const selectedPrediction = $derived(trainingLabStore.selectedPrediction)
  const metadata = $derived(datasetExplorerStore.metadata)

  function clearSelection(): void {
    trainingLabStore.selectPrediction(null)
  }
</script>

<div
  class="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs"
  data-testid="prediction-inspection-card"
>
  <!-- Card Header -->
  <div class="flex items-center justify-between border-b border-slate-100 pb-3">
    <div>
      <h3 class="text-sm font-semibold text-slate-800">Sample Prediction Inspector</h3>
      <p class="text-xs text-slate-500">
        Inspect live mathematical outputs for individual data samples
      </p>
    </div>
    {#if selectedPrediction}
      <button
        type="button"
        onclick={clearSelection}
        aria-label="Clear selection"
        class="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
      >
        <X class="h-4 w-4" />
      </button>
    {/if}
  </div>

  {#if selectedPrediction}
    {@const pred = selectedPrediction}
    {@const isCorrect = pred.isCorrect}
    {@const probPct = Math.round(pred.predictedProbability * 1000) / 10}

    <div class="mt-4 space-y-4">
      <!-- Status Badge -->
      <div
        class="flex items-center justify-between rounded-xl p-3 {isCorrect
          ? 'border border-emerald-200 bg-emerald-50 text-emerald-900'
          : 'border border-rose-200 bg-rose-50 text-rose-900'}"
      >
        <div class="flex items-center gap-2">
          {#if isCorrect}
            <CheckCircle2 class="h-5 w-5 text-emerald-600" />
            <div>
              <div class="text-xs font-semibold">Accurate Classification</div>
              <div class="text-[11px] text-emerald-700">Model prediction matches actual label</div>
            </div>
          {:else}
            <XCircle class="h-5 w-5 text-rose-600" />
            <div>
              <div class="text-xs font-semibold">Misclassified Sample</div>
              <div class="text-[11px] text-rose-700">
                Model prediction contradicts true ground label
              </div>
            </div>
          {/if}
        </div>
        <span
          class="rounded-lg px-2.5 py-1 text-xs font-semibold {isCorrect
            ? 'bg-emerald-200/80 text-emerald-950'
            : 'bg-rose-200/80 text-rose-950'}"
        >
          {isCorrect ? 'Correct' : 'Error'}
        </span>
      </div>

      <!-- Feature Coordinates -->
      <div class="grid grid-cols-2 gap-3">
        <div class="rounded-xl border border-slate-100 bg-slate-50/80 p-3">
          <span class="text-[11px] font-medium text-slate-500">
            {metadata.featureNames[0]} ({metadata.featureSymbols[0]})
          </span>
          <div class="mt-1 font-mono text-base font-semibold text-slate-800">
            {pred.features[0].toFixed(4)}
          </div>
        </div>

        <div class="rounded-xl border border-slate-100 bg-slate-50/80 p-3">
          <span class="text-[11px] font-medium text-slate-500">
            {metadata.featureNames[1]} ({metadata.featureSymbols[1]})
          </span>
          <div class="mt-1 font-mono text-base font-semibold text-slate-800">
            {pred.features[1].toFixed(4)}
          </div>
        </div>
      </div>

      <!-- Prediction vs Truth -->
      <div class="space-y-3 rounded-xl border border-slate-200 bg-white p-3">
        <div class="flex items-center justify-between text-xs">
          <span class="font-medium text-slate-600">True Ground Label (y):</span>
          <span
            class="rounded-md px-2 py-0.5 font-mono font-semibold {pred.actualLabel === 1
              ? 'bg-amber-100 text-amber-900'
              : 'bg-blue-100 text-blue-900'}"
          >
            Class {pred.actualLabel} ({metadata.classLabels[pred.actualLabel] ??
              `Class ${pred.actualLabel}`})
          </span>
        </div>

        <div class="flex items-center justify-between text-xs">
          <span class="font-medium text-slate-600">Predicted Class (y&#770;):</span>
          <span
            class="rounded-md px-2 py-0.5 font-mono font-semibold {pred.predictedClass === 1
              ? 'bg-amber-100 text-amber-900'
              : 'bg-blue-100 text-blue-900'}"
          >
            Class {pred.predictedClass} ({metadata.classLabels[pred.predictedClass] ??
              `Class ${pred.predictedClass}`})
          </span>
        </div>

        <div class="space-y-1">
          <div class="flex items-center justify-between text-xs">
            <span class="font-medium text-slate-600">Output Probability P(y=1):</span>
            <span class="font-mono font-semibold text-slate-900">
              {probPct}% ({pred.predictedProbability.toFixed(4)})
            </span>
          </div>
          <!-- Probability Bar -->
          <div class="h-2 w-full overflow-hidden rounded-full bg-blue-100">
            <div
              class="h-full bg-amber-500 transition-all duration-300"
              style="width: {Math.max(0, Math.min(100, probPct))}%"
            ></div>
          </div>
        </div>

        <div class="flex items-center justify-between border-t border-slate-100 pt-2 text-xs">
          <span class="font-medium text-slate-600">Sample Loss L(y, y&#770;):</span>
          <span class="font-mono font-semibold text-slate-900">{pred.loss.toFixed(5)}</span>
        </div>
      </div>
    </div>
  {:else}
    <!-- Empty State -->
    <div class="flex flex-col items-center justify-center py-8 text-center">
      <div class="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
        <MousePointerClick class="h-6 w-6" />
      </div>
      <h4 class="mt-3 text-xs font-semibold text-slate-800">No Sample Selected</h4>
      <p class="mt-1 max-w-[240px] text-[11px] text-slate-500">
        Click any data circle on the 2D decision boundary plot to inspect its exact mathematical
        outputs and classification status.
      </p>
    </div>
  {/if}
</div>
