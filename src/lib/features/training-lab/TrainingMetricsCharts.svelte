<script lang="ts">
  import { trainingLabStore } from './training-lab-state.svelte'
  import { LineChart } from '@lucide/svelte'

  const history = $derived(trainingLabStore.history)
  const totalEpochs = $derived(trainingLabStore.totalEpochs)

  // Chart Dimensions
  const width = 440
  const height = 180
  const padLeft = 40
  const padRight = 15
  const padTop = 15
  const padBottom = 30
  const plotW = width - padLeft - padRight
  const plotH = height - padTop - padBottom

  const maxEpoch = $derived(Math.max(totalEpochs, history.length - 1, 1))

  // Find max loss in history for dynamic Y scaling (min is 0)
  const maxLoss = $derived.by<number>(() => {
    let m = 0.5
    for (const h of history) {
      if (h.trainLoss > m) m = h.trainLoss
      if (h.valLoss > m) m = h.valLoss
    }
    return Math.ceil(m * 1.2 * 10) / 10 // Add 20% headroom
  })

  // Polyline point generators
  const lossTrainPoints = $derived.by<string>(() => {
    if (history.length === 0) return ''
    return history
      .map((h) => {
        const x = padLeft + (h.epoch / maxEpoch) * plotW
        const y = padTop + plotH - (Math.min(h.trainLoss, maxLoss) / maxLoss) * plotH
        return `${x.toFixed(1)},${y.toFixed(1)}`
      })
      .join(' ')
  })

  const lossValPoints = $derived.by<string>(() => {
    if (history.length === 0) return ''
    return history
      .map((h) => {
        const x = padLeft + (h.epoch / maxEpoch) * plotW
        const y = padTop + plotH - (Math.min(h.valLoss, maxLoss) / maxLoss) * plotH
        return `${x.toFixed(1)},${y.toFixed(1)}`
      })
      .join(' ')
  })

  const accTrainPoints = $derived.by<string>(() => {
    if (history.length === 0) return ''
    return history
      .map((h) => {
        const x = padLeft + (h.epoch / maxEpoch) * plotW
        const y = padTop + plotH - h.trainAccuracy * plotH
        return `${x.toFixed(1)},${y.toFixed(1)}`
      })
      .join(' ')
  })

  const accValPoints = $derived.by<string>(() => {
    if (history.length === 0) return ''
    return history
      .map((h) => {
        const x = padLeft + (h.epoch / maxEpoch) * plotW
        const y = padTop + plotH - h.valAccuracy * plotH
        return `${x.toFixed(1)},${y.toFixed(1)}`
      })
      .join(' ')
  })
</script>

<div class="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs">
  <div class="flex items-center justify-between border-b border-slate-100 pb-3">
    <div class="flex items-center gap-2">
      <LineChart class="h-4 w-4 text-blue-600" />
      <h3 class="text-sm font-semibold text-slate-800">Live Training Performance Metrics</h3>
    </div>
    <span class="text-xs text-slate-400">
      Recorded over <b class="font-mono text-slate-700">{history.length}</b> checkpoints
    </span>
  </div>

  <div class="grid grid-cols-1 gap-6 lg:grid-cols-2">
    <!-- Chart 1: Loss Curve (Error penalty) -->
    <div class="space-y-2">
      <div class="flex items-center justify-between text-xs">
        <span class="font-semibold text-slate-700">Loss Curve (Prediction Error)</span>
        <div class="flex items-center gap-3">
          <span class="flex items-center gap-1 text-[11px] font-semibold text-blue-600">
            <span class="h-2 w-2 rounded-full bg-blue-600"></span> Train Loss
          </span>
          <span class="flex items-center gap-1 text-[11px] font-semibold text-amber-600">
            <span class="h-2 w-2 rounded-full bg-amber-500"></span> Val Loss
          </span>
        </div>
      </div>

      <div class="relative rounded-xl border border-slate-100 bg-slate-50/60 p-2">
        <svg
          viewBox="0 0 {width} {height}"
          class="h-auto w-full overflow-visible select-none"
          role="img"
          aria-label="Training and validation loss curve over epochs"
        >
          <!-- Grid horizontal ticks -->
          {#each [0, 0.25, 0.5, 0.75, 1.0] as frac (frac)}
            {@const y = padTop + plotH - frac * plotH}
            <line
              x1={padLeft}
              y1={y}
              x2={padLeft + plotW}
              y2={y}
              class="stroke-slate-200"
              stroke-width="1"
              stroke-dasharray="2 2"
            />
            <text
              x={padLeft - 6}
              {y}
              dy="4"
              text-anchor="end"
              class="fill-slate-400 font-mono text-[9px]"
            >
              {(frac * maxLoss).toFixed(2)}
            </text>
          {/each}

          <!-- Axes -->
          <line
            x1={padLeft}
            y1={padTop}
            x2={padLeft}
            y2={padTop + plotH}
            class="stroke-slate-300"
            stroke-width="1.5"
          />
          <line
            x1={padLeft}
            y1={padTop + plotH}
            x2={padLeft + plotW}
            y2={padTop + plotH}
            class="stroke-slate-300"
            stroke-width="1.5"
          />

          <!-- Axis Labels -->
          <text
            x={padLeft + plotW}
            y={padTop + plotH + 20}
            text-anchor="end"
            class="fill-slate-400 font-mono text-[10px]"
          >
            Epoch {totalEpochs}
          </text>

          <!-- Training Loss Polyline -->
          {#if lossTrainPoints}
            <polyline
              points={lossTrainPoints}
              fill="none"
              class="stroke-blue-600"
              stroke-width="2.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          {/if}

          <!-- Validation Loss Polyline -->
          {#if lossValPoints}
            <polyline
              points={lossValPoints}
              fill="none"
              class="stroke-amber-500"
              stroke-width="2"
              stroke-dasharray="4 2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          {/if}
        </svg>
      </div>
      <p class="text-[11px] text-slate-500">
        Loss measures error: <b>Lower is better</b>. Watch training and validation loss decline
        together.
      </p>
    </div>

    <!-- Chart 2: Accuracy Curve (% Correct) -->
    <div class="space-y-2">
      <div class="flex items-center justify-between text-xs">
        <span class="font-semibold text-slate-700">Classification Accuracy Curve</span>
        <div class="flex items-center gap-3">
          <span class="flex items-center gap-1 text-[11px] font-semibold text-blue-900">
            <span class="h-2 w-2 rounded-full bg-blue-800"></span> Train Acc
          </span>
          <span class="flex items-center gap-1 text-[11px] font-semibold text-emerald-600">
            <span class="h-2 w-2 rounded-full bg-emerald-600"></span> Val Acc
          </span>
        </div>
      </div>

      <div class="relative rounded-xl border border-slate-100 bg-slate-50/60 p-2">
        <svg
          viewBox="0 0 {width} {height}"
          class="h-auto w-full overflow-visible select-none"
          role="img"
          aria-label="Training and validation accuracy curve over epochs"
        >
          <!-- Grid horizontal ticks -->
          {#each [0, 0.25, 0.5, 0.75, 1.0] as frac (frac)}
            {@const y = padTop + plotH - frac * plotH}
            <line
              x1={padLeft}
              y1={y}
              x2={padLeft + plotW}
              y2={y}
              class="stroke-slate-200"
              stroke-width="1"
              stroke-dasharray="2 2"
            />
            <text
              x={padLeft - 6}
              {y}
              dy="4"
              text-anchor="end"
              class="fill-slate-400 font-mono text-[9px]"
            >
              {Math.round(frac * 100)}%
            </text>
          {/each}

          <!-- Axes -->
          <line
            x1={padLeft}
            y1={padTop}
            x2={padLeft}
            y2={padTop + plotH}
            class="stroke-slate-300"
            stroke-width="1.5"
          />
          <line
            x1={padLeft}
            y1={padTop + plotH}
            x2={padLeft + plotW}
            y2={padTop + plotH}
            class="stroke-slate-300"
            stroke-width="1.5"
          />

          <!-- Axis Labels -->
          <text
            x={padLeft + plotW}
            y={padTop + plotH + 20}
            text-anchor="end"
            class="fill-slate-400 font-mono text-[10px]"
          >
            Epoch {totalEpochs}
          </text>

          <!-- Training Accuracy Polyline -->
          {#if accTrainPoints}
            <polyline
              points={accTrainPoints}
              fill="none"
              class="stroke-blue-800"
              stroke-width="2.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          {/if}

          <!-- Validation Accuracy Polyline -->
          {#if accValPoints}
            <polyline
              points={accValPoints}
              fill="none"
              class="stroke-emerald-600"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          {/if}
        </svg>
      </div>
      <p class="text-[11px] text-slate-500">
        Accuracy measures percentage of correct decisions: <b>Higher is better</b> (target is &ge; 95%).
      </p>
    </div>
  </div>
</div>
