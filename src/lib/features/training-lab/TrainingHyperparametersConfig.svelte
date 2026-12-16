<script lang="ts">
  import { trainingLabStore, TRAINING_ARCHITECTURE_PRESETS } from './training-lab-state.svelte'
  import { Sliders, HelpCircle } from '@lucide/svelte'
  import type { LossFunctionName } from '../../engines/training'

  const selectedPresetId = $derived(trainingLabStore.selectedPresetId)
  const learningRate = $derived(trainingLabStore.learningRate)
  const totalEpochs = $derived(trainingLabStore.totalEpochs)
  const lossFunction = $derived(trainingLabStore.lossFunction)
  const status = $derived(trainingLabStore.status)
  const layers = $derived(trainingLabStore.layers)

  const isTraining = $derived(status === 'running')
</script>

<div class="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs">
  <div class="flex items-center justify-between border-b border-slate-100 pb-3">
    <div class="flex items-center gap-2">
      <Sliders class="h-4 w-4 text-blue-600" />
      <h3 class="text-sm font-semibold text-slate-800">Network & Training Configuration</h3>
    </div>
    <span class="text-xs font-medium text-slate-400">
      Architecture: {layers.map((l) => l.neuronCount).join(' → ')}
    </span>
  </div>

  <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
    <!-- Architecture Preset -->
    <div class="space-y-1.5">
      <label for="arch-preset-select" class="block text-xs font-semibold text-slate-700">
        Architecture Preset
      </label>
      <select
        id="arch-preset-select"
        disabled={isTraining}
        value={selectedPresetId}
        onchange={(e) => trainingLabStore.loadPreset(e.currentTarget.value)}
        class="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-800 focus:border-blue-500 focus:outline-none disabled:opacity-50"
      >
        {#each TRAINING_ARCHITECTURE_PRESETS as preset (preset.id)}
          <option value={preset.id}>{preset.name}</option>
        {/each}
      </select>
    </div>

    <!-- Learning Rate Slider -->
    <div class="space-y-1.5">
      <div class="flex items-center justify-between text-xs">
        <label for="lr-slider" class="font-semibold text-slate-700">
          Learning Rate (η): <b class="font-mono text-blue-700">{learningRate}</b>
        </label>
      </div>
      <input
        id="lr-slider"
        type="range"
        min="0.05"
        max="1.5"
        step="0.05"
        disabled={isTraining}
        value={learningRate}
        oninput={(e) => trainingLabStore.setLearningRate(Number(e.currentTarget.value))}
        class="h-1.5 w-full cursor-pointer accent-blue-600 disabled:opacity-50"
      />
      <div class="flex justify-between font-mono text-[10px] text-slate-400">
        <span>0.05 (Slow)</span>
        <span>1.5 (Aggressive)</span>
      </div>
    </div>

    <!-- Epochs Slider -->
    <div class="space-y-1.5">
      <div class="flex items-center justify-between text-xs">
        <label for="epochs-slider" class="font-semibold text-slate-700">
          Total Epochs: <b class="font-mono text-blue-700">{totalEpochs}</b>
        </label>
      </div>
      <input
        id="epochs-slider"
        type="range"
        min="20"
        max="500"
        step="20"
        disabled={isTraining}
        value={totalEpochs}
        oninput={(e) => trainingLabStore.setTotalEpochs(Number(e.currentTarget.value))}
        class="h-1.5 w-full cursor-pointer accent-blue-600 disabled:opacity-50"
      />
      <div class="flex justify-between font-mono text-[10px] text-slate-400">
        <span>20</span>
        <span>500 epochs</span>
      </div>
    </div>

    <!-- Loss Function -->
    <div class="space-y-1.5">
      <label for="loss-fn-select" class="block text-xs font-semibold text-slate-700">
        Loss Function
      </label>
      <select
        id="loss-fn-select"
        disabled={isTraining}
        value={lossFunction}
        onchange={(e) => {
          trainingLabStore.lossFunction = e.currentTarget.value as LossFunctionName
          trainingLabStore.resetParameters()
        }}
        class="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-800 focus:border-blue-500 focus:outline-none disabled:opacity-50"
      >
        <option value="binary-cross-entropy">Binary Cross-Entropy (Recommended)</option>
        <option value="mean-squared-error">Mean Squared Error (MSE)</option>
      </select>
    </div>
  </div>

  <!-- Educational Explanatory Callout -->
  <div
    class="flex items-start gap-2.5 rounded-xl border border-blue-100 bg-blue-50/40 p-3 text-xs text-blue-900"
  >
    <HelpCircle class="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
    <p class="text-[11px] leading-relaxed">
      <b>Recommended for XOR:</b> Use <b>{TRAINING_ARCHITECTURE_PRESETS[0]!.name}</b> with
      <b>η = 0.8</b>
      and <b>250 epochs</b>. A single linear perceptron cannot separate XOR diagonal clusters, but 4
      hidden neurons bend the decision boundary smoothly around the quadrant points.
    </p>
  </div>
</div>
