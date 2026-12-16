<script lang="ts">
  import { trainingLabStore, type TrainingSpeed } from './training-lab-state.svelte'
  import { Play, Pause, StepForward, RotateCcw, Gauge, Dices, Sliders } from '@lucide/svelte'

  interface Props {
    oninspectparams?: () => void
  }

  let { oninspectparams }: Props = $props()

  const currentEpoch = $derived(trainingLabStore.currentEpoch)
  const totalEpochs = $derived(trainingLabStore.totalEpochs)
  const status = $derived(trainingLabStore.status)
  const metrics = $derived(trainingLabStore.latestMetrics)
  const speed = $derived(trainingLabStore.speed)
  const lossShortLabel = $derived(
    trainingLabStore.lossFunction === 'binary-cross-entropy' ? 'BCE' : 'MSE'
  )

  const progressPercent = $derived(
    totalEpochs > 0 ? Math.round((currentEpoch / totalEpochs) * 100) : 0
  )

  const speeds: Array<{ id: TrainingSpeed; label: string }> = [
    { id: 'slow', label: 'Slow (Step)' },
    { id: 'normal', label: 'Normal' },
    { id: 'fast', label: 'Fast (Turbo)' },
  ]
</script>

<div class="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs">
  <!-- Top: Playback Controls and Status -->
  <div class="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
    <!-- Playback buttons -->
    <div class="flex flex-wrap items-center gap-2">
      {#if status === 'running'}
        <button
          type="button"
          onclick={() => trainingLabStore.pauseTraining()}
          class="flex items-center gap-1.5 rounded-xl bg-amber-500 px-4 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-amber-600 active:scale-95"
        >
          <Pause class="h-4 w-4 fill-white" />
          <span>Pause Training</span>
        </button>
      {:else}
        <button
          type="button"
          onclick={() => trainingLabStore.startTraining()}
          class="flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-blue-700 active:scale-95"
        >
          <Play class="h-4 w-4 fill-white" />
          <span>
            {currentEpoch > 0 && status === 'paused' ? 'Resume Training' : 'Start Training'}
          </span>
        </button>
      {/if}

      <!-- Step 1 Epoch -->
      <button
        type="button"
        onclick={() => trainingLabStore.stepOnce()}
        disabled={status === 'running' || currentEpoch >= totalEpochs}
        class="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 disabled:opacity-40"
        title="Advance training by exactly 1 epoch"
      >
        <StepForward class="h-3.5 w-3.5" />
        <span>Step 1 Epoch</span>
      </button>

      <!-- Reset -->
      <button
        type="button"
        onclick={() => trainingLabStore.resetParameters()}
        class="flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-2 text-xs font-medium text-slate-600 transition hover:bg-slate-50 hover:text-slate-900"
        title="Reset parameters to initial weights"
      >
        <RotateCcw class="h-3.5 w-3.5" />
        <span>Reset</span>
      </button>

      <!-- Shuffle Seed -->
      <button
        type="button"
        onclick={() => trainingLabStore.shuffleSeed()}
        class="flex items-center gap-1 rounded-xl border border-slate-200 px-3 py-2 text-xs font-medium text-slate-600 transition hover:bg-slate-50"
        title="Randomize initial parameter weights"
      >
        <Dices class="h-3.5 w-3.5 text-blue-600" />
        <span>Shuffle Seed</span>
      </button>

      {#if oninspectparams}
        <!-- Inspect Parameters -->
        <button
          type="button"
          onclick={oninspectparams}
          class="flex items-center gap-1 rounded-xl border border-slate-200 px-3 py-2 text-xs font-medium text-slate-600 transition hover:bg-slate-50"
          title="Inspect weight and bias parameter values"
        >
          <Sliders class="h-3.5 w-3.5 text-indigo-600" />
          <span>Inspect Parameters</span>
        </button>
      {/if}
    </div>

    <!-- Speed Switcher -->
    <div class="flex items-center gap-2">
      <div class="flex items-center gap-1 text-xs font-semibold text-slate-500">
        <Gauge class="h-3.5 w-3.5" />
        <span>Speed:</span>
      </div>
      <div class="flex rounded-xl bg-slate-100 p-0.5 text-xs font-medium">
        {#each speeds as s (s.id)}
          <button
            type="button"
            onclick={() => (trainingLabStore.speed = s.id)}
            class="rounded-lg px-2.5 py-1 transition {speed === s.id
              ? 'bg-white font-semibold text-slate-900 shadow-2xs'
              : 'text-slate-500 hover:text-slate-800'}"
          >
            {s.label}
          </button>
        {/each}
      </div>
    </div>
  </div>

  <!-- Middle: Epoch Progress Bar -->
  <div class="space-y-1.5">
    <div class="flex items-center justify-between text-xs">
      <div class="flex items-center gap-2">
        <span class="font-semibold text-slate-800">
          Epoch {currentEpoch} <span class="font-normal text-slate-400">/ {totalEpochs}</span>
        </span>
        <span
          class="rounded-full px-2 py-0.5 text-[10px] font-semibold tracking-wider uppercase {status ===
          'running'
            ? 'animate-pulse bg-blue-100 text-blue-800'
            : status === 'completed'
              ? 'bg-emerald-100 text-emerald-800'
              : status === 'paused'
                ? 'bg-amber-100 text-amber-800'
                : 'bg-slate-100 text-slate-600'}"
        >
          {status}
        </span>
      </div>
      <span class="font-mono font-semibold text-slate-500">{progressPercent}%</span>
    </div>

    <!-- Progress track -->
    <div class="h-2.5 w-full overflow-hidden rounded-full bg-slate-100 ring-1 ring-slate-200/70">
      <div
        class="h-full bg-gradient-to-r from-blue-500 to-indigo-600 transition-all duration-150"
        style="width: {progressPercent}%"
      ></div>
    </div>
  </div>

  <!-- Bottom: Live Metrics KPI Cards -->
  <div class="grid grid-cols-2 gap-3 sm:grid-cols-4">
    <!-- Train Loss -->
    <div class="rounded-xl border border-slate-100 bg-slate-50/70 p-3">
      <div class="text-[11px] font-medium text-slate-500">Training Loss ({lossShortLabel})</div>
      <div class="mt-1 font-mono text-base font-semibold text-blue-700">
        {metrics.trainLoss.toFixed(4)}
      </div>
    </div>

    <!-- Val Loss -->
    <div class="rounded-xl border border-slate-100 bg-slate-50/70 p-3">
      <div class="text-[11px] font-medium text-slate-500">Validation Loss ({lossShortLabel})</div>
      <div class="mt-1 font-mono text-base font-semibold text-amber-700">
        {metrics.valLoss.toFixed(4)}
      </div>
    </div>

    <!-- Train Accuracy -->
    <div class="rounded-xl border border-slate-100 bg-slate-50/70 p-3">
      <div class="text-[11px] font-medium text-slate-500">Training Accuracy</div>
      <div class="mt-1 font-mono text-base font-semibold text-blue-900">
        {(metrics.trainAccuracy * 100).toFixed(1)}%
      </div>
    </div>

    <!-- Val Accuracy -->
    <div class="rounded-xl border border-slate-100 bg-slate-50/70 p-3">
      <div class="text-[11px] font-medium text-slate-500">Validation Accuracy</div>
      <div class="mt-1 font-mono text-base font-semibold text-emerald-700">
        {(metrics.valAccuracy * 100).toFixed(1)}%
      </div>
    </div>
  </div>
</div>
