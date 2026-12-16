<script lang="ts">
  import {
    Activity,
    CheckCircle2,
    Clock,
    Layers,
    LineChart,
    PieChart,
    RotateCcw,
    Table,
    ZoomIn,
    ZoomOut,
  } from '@lucide/svelte'
  import type { WorkflowExecutionResult } from '../../engines/workflow/workflow-types'
  import { progressStore } from '../../stores/progress.svelte'
  import Button from '../../components/ui/Button.svelte'

  interface Props {
    result: WorkflowExecutionResult
  }

  const { result }: Props = $props()

  let activeTab = $state<'summary' | 'boundary' | 'curves' | 'predictions' | 'architecture'>(
    'summary'
  )
  let predictionFilter = $state<'all' | 'correct' | 'misclassified'>('all')
  let zoomLevel = $state<number>(1.0)

  const finalEpoch = $derived(result.history.epochs[result.history.epochs.length - 1])
  const baseRange = 5.5
  const currentRange = $derived(baseRange / zoomLevel)

  const svgWidth = 460
  const svgHeight = 460
  const margin = 35
  const plotW = svgWidth - margin * 2
  const plotH = svgHeight - margin * 2

  function toSvgX(x: number): number {
    return margin + ((x + currentRange) / (currentRange * 2)) * plotW
  }

  function toSvgY(y: number): number {
    return margin + plotH - ((y + currentRange) / (currentRange * 2)) * plotH
  }

  const cellSize = $derived.by<number>(() => {
    if (!result.decisionGrid || result.decisionGrid.resolution <= 1) return 15
    return (plotW / (result.decisionGrid.resolution - 1)) * zoomLevel * 1.08
  })

  // Filter test predictions
  const filteredPredictions = $derived.by(() => {
    const list = result.testEvaluation?.predictions ?? []
    if (predictionFilter === 'correct') {
      return list.filter((p) => p.isCorrect)
    }
    if (predictionFilter === 'misclassified') {
      return list.filter((p) => !p.isCorrect)
    }
    return list
  })

  // Chart coordinate generators
  const chartW = 440
  const chartH = 170
  const cPadLeft = 40
  const cPadRight = 15
  const cPadTop = 15
  const cPadBottom = 30
  const cPlotW = chartW - cPadLeft - cPadRight
  const cPlotH = chartH - cPadTop - cPadBottom

  const maxEpoch = $derived(
    Math.max(result.config.training.epochs, result.history.epochs.length - 1, 1)
  )

  const maxLoss = $derived.by<number>(() => {
    let m = 0.5
    for (const h of result.history.epochs) {
      if (h.trainLoss > m) m = h.trainLoss
      if (h.valLoss > m) m = h.valLoss
    }
    return Math.ceil(m * 1.2 * 10) / 10
  })

  const lossTrainPoints = $derived.by<string>(() => {
    return result.history.epochs
      .map((h) => {
        const x = cPadLeft + (h.epoch / maxEpoch) * cPlotW
        const y = cPadTop + cPlotH - (Math.min(h.trainLoss, maxLoss) / maxLoss) * cPlotH
        return `${x.toFixed(1)},${y.toFixed(1)}`
      })
      .join(' ')
  })

  const lossValPoints = $derived.by<string>(() => {
    return result.history.epochs
      .map((h) => {
        const x = cPadLeft + (h.epoch / maxEpoch) * cPlotW
        const y = cPadTop + cPlotH - (Math.min(h.valLoss, maxLoss) / maxLoss) * cPlotH
        return `${x.toFixed(1)},${y.toFixed(1)}`
      })
      .join(' ')
  })

  const accTrainPoints = $derived.by<string>(() => {
    return result.history.epochs
      .map((h) => {
        const x = cPadLeft + (h.epoch / maxEpoch) * cPlotW
        const y = cPadTop + cPlotH - h.trainAccuracy * cPlotH
        return `${x.toFixed(1)},${y.toFixed(1)}`
      })
      .join(' ')
  })

  const accValPoints = $derived.by<string>(() => {
    return result.history.epochs
      .map((h) => {
        const x = cPadLeft + (h.epoch / maxEpoch) * cPlotW
        const y = cPadTop + cPlotH - h.valAccuracy * cPlotH
        return `${x.toFixed(1)},${y.toFixed(1)}`
      })
      .join(' ')
  })
</script>

<div class="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
  <!-- Panel Navigation Bar -->
  <div
    class="flex flex-wrap items-center justify-between border-b border-slate-200 bg-slate-50/80 px-4 py-2"
  >
    <div class="flex items-center gap-2">
      <div
        class="flex h-6 w-6 items-center justify-center rounded-md bg-emerald-100 text-emerald-700"
      >
        <CheckCircle2 class="h-4 w-4" />
      </div>
      <div>
        <span class="text-xs font-semibold text-slate-800">Workflow Execution Complete</span>
        <span class="ml-2 text-[11px] text-slate-500">
          ({result.history.epochs.length - 1} epochs in {result.executionTimeMs} ms)
        </span>
      </div>
    </div>

    <!-- Tab Buttons -->
    <div class="flex items-center gap-1">
      <button
        type="button"
        onclick={() => (activeTab = 'summary')}
        class="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium transition-colors {activeTab ===
        'summary'
          ? 'bg-blue-600 text-white shadow-xs'
          : 'text-slate-600 hover:bg-slate-200/60'}"
      >
        <Activity class="h-3.5 w-3.5" />
        Summary
      </button>

      <button
        type="button"
        onclick={() => (activeTab = 'boundary')}
        class="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium transition-colors {activeTab ===
        'boundary'
          ? 'bg-blue-600 text-white shadow-xs'
          : 'text-slate-600 hover:bg-slate-200/60'}"
      >
        <PieChart class="h-3.5 w-3.5" />
        Decision Boundary
      </button>

      <button
        type="button"
        onclick={() => (activeTab = 'curves')}
        class="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium transition-colors {activeTab ===
        'curves'
          ? 'bg-blue-600 text-white shadow-xs'
          : 'text-slate-600 hover:bg-slate-200/60'}"
      >
        <LineChart class="h-3.5 w-3.5" />
        Learning Curves
      </button>

      <button
        type="button"
        onclick={() => {
          activeTab = 'predictions'
          progressStore.earnAchievement('prediction-detective')
        }}
        class="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium transition-colors {activeTab ===
        'predictions'
          ? 'bg-blue-600 text-white shadow-xs'
          : 'text-slate-600 hover:bg-slate-200/60'}"
      >
        <Table class="h-3.5 w-3.5" />
        Predictions ({result.testEvaluation?.predictions.length ?? 0})
      </button>

      <button
        type="button"
        onclick={() => (activeTab = 'architecture')}
        class="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium transition-colors {activeTab ===
        'architecture'
          ? 'bg-blue-600 text-white shadow-xs'
          : 'text-slate-600 hover:bg-slate-200/60'}"
      >
        <Layers class="h-3.5 w-3.5" />
        Network Architecture
      </button>
    </div>
  </div>

  <div class="p-5">
    {#if activeTab === 'summary'}
      <!-- Overview & Key Metrics -->
      <div class="space-y-5">
        <p
          class="rounded-xl border border-slate-100 bg-slate-50 px-3.5 py-2 text-xs text-slate-600"
        >
          <strong>How to read this:</strong> Lower <strong>Loss</strong> means smaller prediction
          errors. High <strong>Test Accuracy</strong> means your network generalised well to unseen examples-not
          just memorised training dots.
        </p>

        <div class="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div class="rounded-xl border border-slate-200 bg-slate-50/60 p-3.5">
            <div class="text-[11px] font-semibold text-slate-500 uppercase">
              Final Training Loss
            </div>
            <div class="mt-1 text-xl font-bold text-slate-800">
              {finalEpoch?.trainLoss.toFixed(4) ?? '0.0000'}
            </div>
            <div class="mt-0.5 text-[11px] text-slate-500">
              Initial: {result.history.epochs[0]?.trainLoss.toFixed(4)}
            </div>
          </div>

          <div class="rounded-xl border border-slate-200 bg-slate-50/60 p-3.5">
            <div class="text-[11px] font-semibold text-slate-500 uppercase">Train Accuracy</div>
            <div class="mt-1 text-xl font-bold text-blue-600">
              {((finalEpoch?.trainAccuracy ?? 0) * 100).toFixed(1)}%
            </div>
            <div class="mt-0.5 text-[11px] text-slate-500">
              Initial: {((result.history.epochs[0]?.trainAccuracy ?? 0) * 100).toFixed(1)}%
            </div>
          </div>

          <div class="rounded-xl border border-slate-200 bg-slate-50/60 p-3.5">
            <div class="text-[11px] font-semibold text-slate-500 uppercase">
              Validation Accuracy
            </div>
            <div class="mt-1 text-xl font-bold text-indigo-600">
              {((finalEpoch?.valAccuracy ?? 0) * 100).toFixed(1)}%
            </div>
            <div class="mt-0.5 text-[11px] text-slate-500">
              Val Loss: {finalEpoch?.valLoss.toFixed(4) ?? '0.0000'}
            </div>
          </div>

          <div class="rounded-xl border border-slate-200 bg-slate-50/60 p-3.5">
            <div class="text-[11px] font-semibold text-slate-500 uppercase">Test Evaluation</div>
            <div class="mt-1 text-xl font-bold text-emerald-600">
              {result.testEvaluation
                ? `${(result.testEvaluation.accuracy * 100).toFixed(1)}%`
                : 'Skipped'}
            </div>
            <div class="mt-0.5 text-[11px] text-slate-500">
              {result.testEvaluation
                ? `Test Loss: ${result.testEvaluation.loss.toFixed(4)}`
                : 'Evaluation disabled'}
            </div>
          </div>
        </div>

        <!-- Workflow Summary Card -->
        <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div class="rounded-xl border border-slate-200 bg-white p-4">
            <h4 class="text-xs font-semibold text-slate-800 uppercase">Dataset Configuration</h4>
            <div class="mt-2 space-y-1.5 text-xs text-slate-600">
              <div class="flex justify-between">
                <span>Dataset Type:</span>
                <strong class="font-semibold text-slate-800">
                  {result.config.dataset.datasetId}
                </strong>
              </div>
              <div class="flex justify-between">
                <span>Total Samples:</span>
                <span>{result.datasetSplit.counts.total}</span>
              </div>
              <div class="flex justify-between">
                <span>Data Partition:</span>
                <span>
                  Train ({result.datasetSplit.counts.train}) / Val ({result.datasetSplit.counts
                    .validation}) / Test ({result.datasetSplit.counts.test})
                </span>
              </div>
              <div class="flex justify-between">
                <span>Noise Level:</span>
                <span>{result.config.dataset.noise}</span>
              </div>
            </div>
          </div>

          <div class="rounded-xl border border-slate-200 bg-white p-4">
            <h4 class="text-xs font-semibold text-slate-800 uppercase">Optimization Parameters</h4>
            <div class="mt-2 space-y-1.5 text-xs text-slate-600">
              <div class="flex justify-between">
                <span>Learning Rate:</span>
                <strong class="font-semibold text-slate-800">
                  {result.config.training.learningRate}
                </strong>
              </div>
              <div class="flex justify-between">
                <span>Loss Function:</span>
                <span>{result.config.training.lossFunction}</span>
              </div>
              <div class="flex justify-between">
                <span>Weight Initialisation:</span>
                <span>{result.config.training.initStrategy}</span>
              </div>
              <div class="flex justify-between">
                <span>Execution Time:</span>
                <span class="inline-flex items-center gap-1 font-medium text-slate-700">
                  <Clock class="h-3 w-3 text-slate-400" />
                  {result.executionTimeMs} ms
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    {:else if activeTab === 'boundary'}
      <!-- Decision Boundary Spatial Canvas -->
      <div class="flex flex-col items-center">
        <p
          class="mb-3 w-full max-w-[460px] rounded-xl border border-slate-100 bg-slate-50 px-3.5 py-2 text-xs text-slate-600"
        >
          <strong>How to read this:</strong> Background shading shows what your trained network predicts
          across the whole 2D map. Ideally, blue dots sit inside blue regions and amber dots sit inside
          amber regions.
        </p>

        <div class="mb-3 flex w-full max-w-[460px] items-center justify-between">
          <div class="text-xs font-semibold text-slate-700">2D Decision Boundary Field</div>
          <div class="flex items-center gap-1.5">
            <Button
              variant="ghost"
              size="sm"
              onclick={() => (zoomLevel = Math.min(zoomLevel * 1.25, 3.0))}
              ariaLabel="Zoom In Plot"
              class="h-7 w-7 p-0"
            >
              <ZoomIn class="h-3.5 w-3.5" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onclick={() => (zoomLevel = Math.max(zoomLevel / 1.25, 0.75))}
              ariaLabel="Zoom Out Plot"
              class="h-7 w-7 p-0"
            >
              <ZoomOut class="h-3.5 w-3.5" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onclick={() => (zoomLevel = 1.0)}
              ariaLabel="Reset Zoom"
              class="h-7 w-7 p-0"
            >
              <RotateCcw class="h-3.5 w-3.5" />
            </Button>
          </div>
        </div>

        <div
          class="relative overflow-hidden rounded-xl border border-slate-200 bg-slate-900 shadow-md"
        >
          <svg
            width={svgWidth}
            height={svgHeight}
            viewBox="0 0 {svgWidth} {svgHeight}"
            class="block select-none"
            aria-label="Trained Neural Network Decision Boundary Canvas"
          >
            <!-- Background Grid Points Heatmap -->
            {#each result.decisionGrid.points as pt, i (`grid-${i}`)}
              {@const px = toSvgX(pt.x)}
              {@const py = toSvgY(pt.y)}
              {@const p = pt.probability}
              <rect
                x={px - cellSize / 2}
                y={py - cellSize / 2}
                width={cellSize}
                height={cellSize}
                fill={p >= 0.5
                  ? `rgba(245, 158, 11, ${0.15 + (p - 0.5) * 1.5})`
                  : `rgba(59, 130, 246, ${0.15 + (0.5 - p) * 1.5})`}
              />
            {/each}

            <!-- Coordinate Axes -->
            <line
              x1={margin}
              y1={toSvgY(0)}
              x2={margin + plotW}
              y2={toSvgY(0)}
              stroke="rgba(255,255,255,0.2)"
              stroke-width="1"
              stroke-dasharray="2,2"
            />
            <line
              x1={toSvgX(0)}
              y1={margin}
              x2={toSvgX(0)}
              y2={margin + plotH}
              stroke="rgba(255,255,255,0.2)"
              stroke-width="1"
              stroke-dasharray="2,2"
            />

            <!-- Training Data Points -->
            {#each result.datasetSplit.train as pt (pt.id)}
              <circle
                cx={toSvgX(pt.features[0])}
                cy={toSvgY(pt.features[1])}
                r="4.5"
                fill={pt.label === 1 ? '#f59e0b' : '#3b82f6'}
                stroke="#ffffff"
                stroke-width="1.2"
                opacity="0.85"
              />
            {/each}

            <!-- Test Data Points (if present) -->
            {#if result.testEvaluation}
              {#each result.datasetSplit.test as pt (pt.id)}
                <circle
                  cx={toSvgX(pt.features[0])}
                  cy={toSvgY(pt.features[1])}
                  r="5"
                  fill={pt.label === 1 ? '#fbbf24' : '#60a5fa'}
                  stroke="#10b981"
                  stroke-width="2"
                  opacity="0.95"
                />
              {/each}
            {/if}
          </svg>
        </div>

        <!-- Legend -->
        <div class="mt-3 flex items-center justify-center gap-6 text-xs text-slate-600">
          <div class="flex items-center gap-1.5">
            <span class="inline-block h-3 w-3 rounded-full bg-blue-500"></span>
            <span>Class 0 (Blue)</span>
          </div>
          <div class="flex items-center gap-1.5">
            <span class="inline-block h-3 w-3 rounded-full bg-amber-500"></span>
            <span>Class 1 (Amber)</span>
          </div>
          {#if result.testEvaluation}
            <div class="flex items-center gap-1.5">
              <span
                class="inline-block h-3 w-3 rounded-full border-2 border-emerald-500 bg-slate-200"
              ></span>
              <span>Test Points (Green Ring)</span>
            </div>
          {/if}
        </div>
      </div>
    {:else if activeTab === 'curves'}
      <!-- Training Metrics Curves -->
      <div class="space-y-6">
        <p
          class="rounded-xl border border-slate-100 bg-slate-50 px-3.5 py-2 text-xs text-slate-600"
        >
          <strong>How to read these charts:</strong> Each step left-to-right is one training epoch.
          Healthy learning shows <strong>Loss dropping</strong> and <strong>Accuracy rising</strong>
          together for both Training (solid) and Validation (dashed) lines.
        </p>

        <div>
          <h4 class="mb-2 text-xs font-semibold text-slate-700 uppercase">
            Loss Curves (Objective Minimisation)
          </h4>
          <div class="overflow-hidden rounded-xl border border-slate-200 bg-white p-3 shadow-xs">
            <svg
              width="100%"
              height={chartH}
              viewBox="0 0 {chartW} {chartH}"
              class="w-full overflow-visible"
            >
              <!-- Grid lines -->
              {#each [0.25, 0.5, 0.75, 1.0] as frac (frac)}
                {@const y = cPadTop + cPlotH - frac * cPlotH}
                <line
                  x1={cPadLeft}
                  y1={y}
                  x2={cPadLeft + cPlotW}
                  y2={y}
                  stroke="#f1f5f9"
                  stroke-width="1"
                />
                <text x={cPadLeft - 6} y={y + 3} text-anchor="end" font-size="9" fill="#94a3b8">
                  {(frac * maxLoss).toFixed(2)}
                </text>
              {/each}

              <!-- Polylines -->
              <polyline
                fill="none"
                stroke="#2563eb"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                points={lossTrainPoints}
              />
              <polyline
                fill="none"
                stroke="#6366f1"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-dasharray="3,3"
                points={lossValPoints}
              />
            </svg>
            <div class="mt-2 flex items-center justify-center gap-6 text-[11px] text-slate-600">
              <div class="flex items-center gap-1.5">
                <span class="h-0.5 w-4 bg-blue-600"></span>
                <span>Training Loss</span>
              </div>
              <div class="flex items-center gap-1.5">
                <span class="h-0.5 w-4 border-t-2 border-dashed border-indigo-500"></span>
                <span>Validation Loss</span>
              </div>
            </div>
          </div>
        </div>

        <div>
          <h4 class="mb-2 text-xs font-semibold text-slate-700 uppercase">
            Accuracy Curves (% Correct Classification)
          </h4>
          <div class="overflow-hidden rounded-xl border border-slate-200 bg-white p-3 shadow-xs">
            <svg
              width="100%"
              height={chartH}
              viewBox="0 0 {chartW} {chartH}"
              class="w-full overflow-visible"
            >
              <!-- Grid lines -->
              {#each [0.25, 0.5, 0.75, 1.0] as frac (frac)}
                {@const y = cPadTop + cPlotH - frac * cPlotH}
                <line
                  x1={cPadLeft}
                  y1={y}
                  x2={cPadLeft + cPlotW}
                  y2={y}
                  stroke="#f1f5f9"
                  stroke-width="1"
                />
                <text x={cPadLeft - 6} y={y + 3} text-anchor="end" font-size="9" fill="#94a3b8">
                  {Math.round(frac * 100)}%
                </text>
              {/each}

              <!-- Polylines -->
              <polyline
                fill="none"
                stroke="#10b981"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                points={accTrainPoints}
              />
              <polyline
                fill="none"
                stroke="#0d9488"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-dasharray="3,3"
                points={accValPoints}
              />
            </svg>
            <div class="mt-2 flex items-center justify-center gap-6 text-[11px] text-slate-600">
              <div class="flex items-center gap-1.5">
                <span class="h-0.5 w-4 bg-emerald-500"></span>
                <span>Training Accuracy</span>
              </div>
              <div class="flex items-center gap-1.5">
                <span class="h-0.5 w-4 border-t-2 border-dashed border-teal-500"></span>
                <span>Validation Accuracy</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    {:else if activeTab === 'predictions'}
      <!-- Predictions Table -->
      <div>
        <p
          class="mb-3 rounded-xl border border-slate-100 bg-slate-50 px-3.5 py-2 text-xs text-slate-600"
        >
          <strong>How to read this table:</strong> Each row is a held-out <strong>Test</strong> dot
          the model never saw during training. Probabilities above <code>0.500</code> predict Class
          1; below <code>0.500</code> predict Class 0.
        </p>

        <div class="mb-3 flex items-center justify-between">
          <h4 class="text-xs font-semibold text-slate-800 uppercase">Test Set Predictions</h4>
          <div class="flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 p-0.5">
            <button
              type="button"
              onclick={() => (predictionFilter = 'all')}
              class="rounded-md px-2 py-0.5 text-xs font-medium {predictionFilter === 'all'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600'}"
            >
              All ({result.testEvaluation?.predictions.length ?? 0})
            </button>
            <button
              type="button"
              onclick={() => (predictionFilter = 'correct')}
              class="rounded-md px-2 py-0.5 text-xs font-medium {predictionFilter === 'correct'
                ? 'bg-white text-emerald-700 shadow-xs'
                : 'text-slate-600'}"
            >
              Correct
            </button>
            <button
              type="button"
              onclick={() => (predictionFilter = 'misclassified')}
              class="rounded-md px-2 py-0.5 text-xs font-medium {predictionFilter ===
              'misclassified'
                ? 'bg-white text-rose-700 shadow-xs'
                : 'text-slate-600'}"
            >
              Misclassified
            </button>
          </div>
        </div>

        {#if !result.testEvaluation}
          <div
            class="rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-8 text-center text-xs text-slate-600"
          >
            <p class="font-semibold text-slate-800">Test evaluation was turned off for this run</p>
            <p class="mt-1">
              Check <strong>Evaluate on Test Split</strong> on the Machine Learning Pipeline block
              and click <strong>Run Pipeline</strong> to inspect predictions on unseen test points.
            </p>
          </div>
        {:else if filteredPredictions.length === 0}
          <div
            class="rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-8 text-center text-xs text-slate-600"
          >
            No test samples match the <strong>{predictionFilter}</strong> filter.
          </div>
        {:else}
          <div class="max-h-72 overflow-y-auto rounded-xl border border-slate-200">
            <table class="w-full text-left text-xs">
              <thead
                class="sticky top-0 border-b border-slate-200 bg-slate-50 text-[11px] font-semibold text-slate-600"
              >
                <tr>
                  <th class="px-3 py-2">Point (x₁, x₂)</th>
                  <th class="px-3 py-2">Actual Label</th>
                  <th class="px-3 py-2">Predicted P(y=1)</th>
                  <th class="px-3 py-2">Prediction</th>
                  <th class="px-3 py-2">Status</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100">
                {#each filteredPredictions as p (p.id)}
                  <tr class="hover:bg-slate-50/70">
                    <td class="px-3 py-2 font-mono text-slate-700">
                      ({p.features[0].toFixed(2)}, {p.features[1].toFixed(2)})
                    </td>
                    <td class="px-3 py-2">
                      <span
                        class="inline-flex rounded-full px-2 py-0.5 text-[10px] font-semibold {p.actualLabel ===
                        1
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-blue-100 text-blue-800'}"
                      >
                        Class {p.actualLabel}
                      </span>
                    </td>
                    <td class="px-3 py-2 font-mono text-slate-700">
                      {p.predictedProbability.toFixed(3)}
                    </td>
                    <td class="px-3 py-2">
                      <span
                        class="inline-flex rounded-full px-2 py-0.5 text-[10px] font-semibold {p.predictedClass ===
                        1
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-blue-100 text-blue-800'}"
                      >
                        Class {p.predictedClass}
                      </span>
                    </td>
                    <td class="px-3 py-2">
                      {#if p.isCorrect}
                        <span class="font-semibold text-emerald-600">✓ Correct</span>
                      {:else}
                        <span class="font-semibold text-rose-600">✗ Wrong</span>
                      {/if}
                    </td>
                  </tr>
                {/each}
              </tbody>
            </table>
          </div>
        {/if}
      </div>
    {:else if activeTab === 'architecture'}
      <!-- Network Architecture & Final Parameters -->
      <div class="space-y-4">
        <p
          class="rounded-xl border border-slate-100 bg-slate-50 px-3.5 py-2 text-xs text-slate-600"
        >
          <strong>How to read this:</strong> Every arrow between layers has a learned weight and every
          hidden/output neuron has a learned bias updated by backpropagation.
        </p>

        <h4 class="text-xs font-semibold text-slate-800 uppercase">Trained Layer Parameters</h4>
        <div class="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {#each result.finalState.layers as layer, idx (layer.id || `layer-${idx}`)}
            <div class="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-semibold text-slate-800 capitalize">
                  Layer {idx}: {layer.type}
                </span>
                <span
                  class="rounded bg-slate-200 px-1.5 py-0.5 text-[10px] font-semibold text-slate-700"
                >
                  {layer.neuronCount}
                  {layer.neuronCount === 1 ? 'neuron' : 'neurons'}
                </span>
              </div>
              <div class="mt-2 text-xs text-slate-600">
                <div>
                  <strong>Activation:</strong>
                  {layer.activation ?? 'none (pass-through)'}
                </div>
                {#if idx > 0}
                  {@const w = result.finalState.weights[idx - 1]}
                  {@const b = result.finalState.biases[idx - 1]}
                  <div class="mt-1">
                    <strong>Weights Matrix:</strong>
                    {w?.length} × {w?.[0]?.length}
                  </div>
                  <div>
                    <strong>Biases Vector:</strong>
                    {b?.length} entries
                  </div>
                {/if}
              </div>
            </div>
          {/each}
        </div>
      </div>
    {/if}
  </div>
</div>
