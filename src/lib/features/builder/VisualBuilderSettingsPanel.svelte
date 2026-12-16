<script lang="ts">
  import { ChevronDown, RotateCcw, ShieldCheck } from '@lucide/svelte'
  import type { WorkflowConfig } from '../../engines/workflow/workflow-types'
  import type { LossFunctionName, WeightInitStrategy } from '../../engines/training/training-types'
  import type { AdvancedBuilderSettings } from './visual-builder-state.svelte'

  interface Props {
    config: WorkflowConfig | null
    advancedSettings: AdvancedBuilderSettings
    disabled?: boolean
    onupdateadvanced: (partial: Partial<AdvancedBuilderSettings>) => void
    onresetadvanced: () => void
  }

  const {
    config,
    advancedSettings,
    disabled = false,
    onupdateadvanced,
    onresetadvanced,
  }: Props = $props()

  const hiddenLayers = $derived(
    config?.architecture?.layers?.filter((l) => l.type === 'hidden') ?? []
  )

  const datasetLabel = $derived.by(() => {
    const id = config?.dataset?.datasetId
    if (id === 'xor') return 'XOR Pattern'
    if (id === 'linearly-separable') return 'Linearly Separable'
    if (id === 'circle') return 'Concentric Circles'
    if (id === 'spiral') return 'Two Spirals'
    return 'Not connected'
  })

  const hiddenSummary = $derived.by(() => {
    if (hiddenLayers.length === 0) return 'None (straight line)'
    return hiddenLayers.map((l) => `${l.neuronCount} (${l.activation.toUpperCase()})`).join(' → ')
  })
</script>

<div class="rounded-xl border border-slate-200 bg-white">
  <!-- Slim Core Settings Summary Bar -->
  <div class="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-2.5 text-xs">
    <span class="text-[11px] font-semibold tracking-wide text-slate-500 uppercase">
      Core Pipeline Settings (Editable in Blocks Below)
    </span>

    <div class="flex flex-wrap items-center gap-x-4 gap-y-1 text-slate-600">
      <span>Dataset: <strong class="text-slate-900">{datasetLabel}</strong></span>
      <span>
        Samples: <strong class="font-mono text-slate-900">
          {config?.dataset?.sampleCount ?? '-'}
        </strong>
      </span>
      <span>Hidden: <strong class="text-indigo-700">{hiddenSummary}</strong></span>
      <span>
        LR: <strong class="font-mono text-teal-700">{config?.training?.learningRate ?? '-'}</strong>
      </span>
      <span>
        Epochs: <strong class="font-mono text-teal-700">{config?.training?.epochs ?? '-'}</strong>
      </span>
    </div>
  </div>

  <!-- Progressive Disclosure: Collapsed Advanced Settings -->
  <details class="group border-t border-slate-100">
    <summary
      class="flex cursor-pointer list-none items-center justify-between gap-2 px-4 py-2 text-xs font-medium text-slate-600 select-none hover:bg-slate-50 hover:text-slate-900 [&::-webkit-details-marker]:hidden"
    >
      <span class="flex items-center gap-1.5">
        <ChevronDown
          class="h-3.5 w-3.5 text-slate-400 transition-transform duration-200 group-open:rotate-180"
        />
        <span>Advanced Settings (Seed, Weight Initialisation, Loss & Stability)</span>
      </span>
      <span class="text-[11px] text-slate-400">Optional</span>
    </summary>

    <div class="space-y-4 border-t border-slate-100 bg-slate-50/40 p-4">
      <div class="grid grid-cols-1 gap-4 md:grid-cols-3">
        <!-- Random Seed -->
        <div class="space-y-1">
          <label for="builder-adv-seed" class="block text-xs font-semibold text-slate-800">
            Random Seed
          </label>
          <input
            id="builder-adv-seed"
            type="number"
            min="0"
            max="999999"
            step="1"
            {disabled}
            value={advancedSettings.seed}
            oninput={(e) => {
              const parsed = Number(e.currentTarget.value)
              if (Number.isFinite(parsed) && parsed >= 0) {
                onupdateadvanced({ seed: Math.floor(parsed) })
              }
            }}
            class="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-mono text-xs font-semibold text-slate-900 focus:border-blue-500 focus:outline-none disabled:opacity-50"
          />
          <p class="text-[11px] leading-relaxed text-slate-500">
            Keeps random starting weights and data splits identical so you can reproduce results.
          </p>
        </div>

        <!-- Weight Initialisation -->
        <div class="space-y-1">
          <label for="builder-adv-init" class="block text-xs font-semibold text-slate-800">
            Weight Initialisation
          </label>
          <select
            id="builder-adv-init"
            {disabled}
            value={advancedSettings.initStrategy}
            onchange={(e) =>
              onupdateadvanced({ initStrategy: e.currentTarget.value as WeightInitStrategy })}
            class="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-900 focus:border-blue-500 focus:outline-none disabled:opacity-50"
          >
            <option value="xavier">Xavier / Glorot (Balanced Default)</option>
            <option value="he">He Initialisation (Good for ReLU)</option>
            <option value="uniform">Uniform Random</option>
          </select>
          <p class="text-[11px] leading-relaxed text-slate-500">
            Sets how large the starting random weights are before Epoch 1 begins.
          </p>
        </div>

        <!-- Loss Function -->
        <div class="space-y-1">
          <label for="builder-adv-loss" class="block text-xs font-semibold text-slate-800">
            Loss Function
          </label>
          <select
            id="builder-adv-loss"
            {disabled}
            value={advancedSettings.lossFunction}
            onchange={(e) =>
              onupdateadvanced({ lossFunction: e.currentTarget.value as LossFunctionName })}
            class="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-900 focus:border-blue-500 focus:outline-none disabled:opacity-50"
          >
            <option value="binary-cross-entropy">Binary Cross-Entropy (Best for 2 classes)</option>
            <option value="mean-squared-error">Mean Squared Error (MSE)</option>
          </select>
          <p class="text-[11px] leading-relaxed text-slate-500">
            The formula used to score how far off each prediction is during training.
          </p>
        </div>
      </div>

      <div class="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-600">
        <div class="flex items-center gap-1.5">
          <ShieldCheck class="h-3.5 w-3.5 shrink-0 text-emerald-600" />
          <span>
            <strong>Gradient Clipping (±5.0)</strong> is built in automatically to keep training stable.
          </span>
        </div>

        <button
          type="button"
          {disabled}
          onclick={onresetadvanced}
          class="inline-flex items-center gap-1 font-semibold text-blue-600 hover:text-blue-800 disabled:opacity-50"
        >
          <RotateCcw class="h-3 w-3" />
          <span>Reset Defaults</span>
        </button>
      </div>
    </div>
  </details>
</div>
