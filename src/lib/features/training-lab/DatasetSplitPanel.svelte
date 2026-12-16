<script lang="ts">
  import { datasetExplorerStore } from './dataset-explorer-state.svelte'
  import { SPLIT_EDUCATIONAL_DESCRIPTIONS } from '../../engines/training'
  import { Split } from '@lucide/svelte'

  const split = $derived(datasetExplorerStore.split)
  const ratios = $derived(datasetExplorerStore.splitRatios)

  const presetSplits: Array<{ label: string; train: number; val: number; test: number }> = [
    { label: 'Standard (70 / 15 / 15)', train: 0.7, val: 0.15, test: 0.15 },
    { label: 'Heavy Train (80 / 10 / 10)', train: 0.8, val: 0.1, test: 0.1 },
    { label: 'Balanced (60 / 20 / 20)', train: 0.6, val: 0.2, test: 0.2 },
  ]

  function applyPreset(train: number, val: number, test: number): void {
    datasetExplorerStore.setSplitRatios(train, val, test)
  }

  const trainPercent = $derived(Math.round(ratios.train * 100))
  const valPercent = $derived(Math.round(ratios.validation * 100))
  const testPercent = $derived(Math.round(ratios.test * 100))
</script>

<div class="space-y-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs">
  <div
    class="flex flex-col gap-2 border-b border-slate-100 pb-3 sm:flex-row sm:items-center sm:justify-between"
  >
    <div class="flex items-center gap-2">
      <Split class="h-4 w-4 text-blue-600" />
      <h3 class="text-sm font-semibold text-slate-800">
        Dataset Partitioning (Train / Val / Test)
      </h3>
    </div>

    <!-- Quick Ratio Presets -->
    <div class="flex flex-wrap items-center gap-1.5">
      {#each presetSplits as preset (preset.label)}
        {@const isActive =
          Math.abs(ratios.train - preset.train) < 0.01 &&
          Math.abs(ratios.validation - preset.val) < 0.01}
        <button
          type="button"
          onclick={() => applyPreset(preset.train, preset.val, preset.test)}
          class="rounded-lg px-2.5 py-1 text-xs font-semibold transition {isActive
            ? 'bg-blue-600 text-white shadow-2xs'
            : 'border border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100 hover:text-slate-900'}"
        >
          {preset.label}
        </button>
      {/each}
    </div>
  </div>

  <!-- Visual Split Proportions Bar -->
  <div class="space-y-2">
    <div class="flex justify-between text-xs font-semibold">
      <span class="text-blue-700">Train ({trainPercent}%)</span>
      <span class="text-amber-700">Validation ({valPercent}%)</span>
      <span class="text-emerald-700">Test ({testPercent}%)</span>
    </div>

    <div
      class="flex h-5 w-full overflow-hidden rounded-xl bg-slate-100 p-0.5 ring-1 ring-slate-200"
    >
      <div
        class="flex items-center justify-center rounded-l-lg bg-blue-600 text-[10px] font-semibold text-white transition-all duration-300"
        style="width: {trainPercent}%"
      >
        {split.counts.train}
      </div>
      <div
        class="flex items-center justify-center bg-amber-500 text-[10px] font-semibold text-white transition-all duration-300"
        style="width: {valPercent}%"
      >
        {split.counts.validation}
      </div>
      <div
        class="flex items-center justify-center rounded-r-lg bg-emerald-600 text-[10px] font-semibold text-white transition-all duration-300"
        style="width: {testPercent}%"
      >
        {split.counts.test}
      </div>
    </div>

    <div class="flex justify-between font-mono text-[11px] text-slate-400">
      <span>{split.counts.train} samples</span>
      <span>{split.counts.validation} samples</span>
      <span>{split.counts.test} samples</span>
    </div>
  </div>

  <!-- Three Explanatory Cards -->
  <div class="grid grid-cols-1 gap-3 sm:grid-cols-3">
    <!-- Training Card -->
    <div class="rounded-xl border border-blue-100 bg-blue-50/40 p-3.5">
      <div class="flex items-center gap-1.5 text-xs font-semibold text-blue-950">
        <span class="flex h-2 w-2 rounded-full bg-blue-600"></span>
        {SPLIT_EDUCATIONAL_DESCRIPTIONS.train.title}
      </div>
      <p class="mt-2 text-xs leading-relaxed text-blue-900">
        {SPLIT_EDUCATIONAL_DESCRIPTIONS.train.role}
      </p>
      <div class="mt-2 text-[11px] font-medium text-blue-700/80 italic">
        {SPLIT_EDUCATIONAL_DESCRIPTIONS.train.analogy}
      </div>
    </div>

    <!-- Validation Card -->
    <div class="rounded-xl border border-amber-100 bg-amber-50/40 p-3.5">
      <div class="flex items-center gap-1.5 text-xs font-semibold text-amber-950">
        <span class="flex h-2 w-2 rounded-full bg-amber-500"></span>
        {SPLIT_EDUCATIONAL_DESCRIPTIONS.validation.title}
      </div>
      <p class="mt-2 text-xs leading-relaxed text-amber-900">
        {SPLIT_EDUCATIONAL_DESCRIPTIONS.validation.role}
      </p>
      <div class="mt-2 text-[11px] font-medium text-amber-700/80 italic">
        {SPLIT_EDUCATIONAL_DESCRIPTIONS.validation.analogy}
      </div>
    </div>

    <!-- Test Card -->
    <div class="rounded-xl border border-emerald-100 bg-emerald-50/40 p-3.5">
      <div class="flex items-center gap-1.5 text-xs font-semibold text-emerald-950">
        <span class="flex h-2 w-2 rounded-full bg-emerald-600"></span>
        {SPLIT_EDUCATIONAL_DESCRIPTIONS.test.title}
      </div>
      <p class="mt-2 text-xs leading-relaxed text-emerald-900">
        {SPLIT_EDUCATIONAL_DESCRIPTIONS.test.role}
      </p>
      <div class="mt-2 text-[11px] font-medium text-emerald-700/80 italic">
        {SPLIT_EDUCATIONAL_DESCRIPTIONS.test.analogy}
      </div>
    </div>
  </div>
</div>
