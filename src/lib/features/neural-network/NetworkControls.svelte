<script lang="ts">
  import { Plus, Trash2, Dices, Layers, ListTree, BookOpen, Trophy, Network } from '@lucide/svelte'
  import { PRESET_NETWORKS } from '../../engines/neural-network/presets'
  import {
    ACTIVATION_FUNCTIONS,
    type ActivationFunctionName,
  } from '../../engines/neural-network/activations'
  import { networkExplorerStore } from './network-explorer-state.svelte'
  import Button from '../../components/ui/Button.svelte'
  import Card from '../../components/ui/Card.svelte'
  import Badge from '../../components/ui/Badge.svelte'

  const layers = $derived(networkExplorerStore.layers)
  const inputs = $derived(networkExplorerStore.inputs)
  const selectedPresetId = $derived(networkExplorerStore.selectedPresetId)
  const activeTab = $derived(networkExplorerStore.activeTab)
</script>

<div class="space-y-4">
  <!-- View Mode Switcher: Visual Canvas, Number Table, Educational Guide, Interactive Challenge -->
  <div
    class="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-1.5 shadow-2xs"
  >
    <div class="flex flex-wrap items-center gap-1">
      <button
        type="button"
        class="flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-all {activeTab ===
        'visual'
          ? 'bg-blue-600 text-white shadow-xs'
          : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'}"
        onclick={() => (networkExplorerStore.activeTab = 'visual')}
      >
        <Network class="h-4 w-4" />
        <span>Interactive Canvas</span>
      </button>

      <button
        type="button"
        class="flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-all {activeTab ===
        'table'
          ? 'bg-blue-600 text-white shadow-xs'
          : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'}"
        onclick={() => (networkExplorerStore.activeTab = 'table')}
      >
        <ListTree class="h-4 w-4" />
        <span>Numerical Matrix View</span>
      </button>

      <button
        type="button"
        class="flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-all {activeTab ===
        'guide'
          ? 'bg-blue-600 text-white shadow-xs'
          : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'}"
        onclick={() => (networkExplorerStore.activeTab = 'guide')}
      >
        <BookOpen class="h-4 w-4" />
        <span>Worked Example & Theory</span>
      </button>

      <button
        type="button"
        class="flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-all {activeTab ===
        'challenge'
          ? 'bg-blue-600 text-white shadow-xs'
          : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'}"
        onclick={() => (networkExplorerStore.activeTab = 'challenge')}
      >
        <Trophy class="h-4 w-4" />
        <span>Interactive Challenge</span>
      </button>
    </div>

    <!-- Quick Architecture Preset Dropdown -->
    <div class="flex items-center gap-2 px-2">
      <span class="text-xs font-medium text-slate-500">Preset:</span>
      <select
        value={selectedPresetId}
        onchange={(e) => networkExplorerStore.loadPreset(e.currentTarget.value)}
        class="rounded-xl border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-800 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-none"
      >
        {#each PRESET_NETWORKS as preset (preset.id)}
          <option value={preset.id}>{preset.name}</option>
        {/each}
        {#if selectedPresetId === 'custom'}
          <option value="custom" disabled>Custom Tuned Architecture</option>
        {/if}
      </select>
    </div>
  </div>

  <!-- Architecture Configuration Controls (Always accessible) -->
  <Card padding="md" class="border-slate-200">
    <div class="flex flex-col gap-4">
      <div class="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
        <div class="flex items-center gap-2">
          <Layers class="h-4 w-4 text-blue-600" />
          <h3 class="text-sm font-semibold text-slate-900">Network Architecture & Inputs</h3>
        </div>

        <div class="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onclick={() => networkExplorerStore.randomizeWeightsAndBiases()}
            ariaLabel="Randomize all weights and biases"
          >
            <Dices class="h-3.5 w-3.5" />
            <span>Randomize Parameters</span>
          </Button>

          <Button
            variant="secondary"
            size="sm"
            onclick={() => networkExplorerStore.addHiddenLayer()}
            disabled={layers.filter((l) => l.type === 'hidden').length >= 3}
            ariaLabel="Add hidden layer"
          >
            <Plus class="h-3.5 w-3.5" />
            <span>Add Hidden Layer</span>
          </Button>
        </div>
      </div>

      <!-- Layer-by-Layer Tuning Cards -->
      <div class="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {#each layers as layer, lIdx (layer.id)}
          <div
            class="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-slate-50/70 p-3.5"
          >
            <div>
              <div class="flex items-center justify-between">
                <span class="text-xs font-semibold text-slate-800">{layer.label}</span>
                {#if layer.type === 'hidden'}
                  <button
                    type="button"
                    class="rounded-lg p-1 text-slate-400 transition-colors hover:bg-red-50 hover:text-red-600"
                    onclick={() => networkExplorerStore.removeHiddenLayer(lIdx)}
                    aria-label={`Remove ${layer.label}`}
                  >
                    <Trash2 class="h-3.5 w-3.5" />
                  </button>
                {:else}
                  <Badge variant={layer.type === 'input' ? 'default' : 'success'}>
                    {layer.type}
                  </Badge>
                {/if}
              </div>

              <!-- Neuron Count Tuning -->
              <div class="mt-3 flex items-center justify-between text-xs text-slate-600">
                <span class="font-medium">Neurons:</span>
                <div class="flex items-center gap-1.5">
                  <button
                    type="button"
                    class="flex h-6 w-6 items-center justify-center rounded-lg border border-slate-300 bg-white font-semibold text-slate-700 hover:bg-slate-100 disabled:opacity-40"
                    onclick={() => networkExplorerStore.updateNeuronCount(lIdx, -1)}
                    disabled={layer.neuronCount <= 1}
                    aria-label={`Decrease neuron count in ${layer.label}`}
                  >
                    -
                  </button>
                  <span class="w-5 text-center font-semibold text-slate-900">
                    {layer.neuronCount}
                  </span>
                  <button
                    type="button"
                    class="flex h-6 w-6 items-center justify-center rounded-lg border border-slate-300 bg-white font-semibold text-slate-700 hover:bg-slate-100 disabled:opacity-40"
                    onclick={() => networkExplorerStore.updateNeuronCount(lIdx, 1)}
                    disabled={layer.type === 'input'
                      ? layer.neuronCount >= 4
                      : layer.type === 'hidden'
                        ? layer.neuronCount >= 5
                        : layer.neuronCount >= 3}
                    aria-label={`Increase neuron count in ${layer.label}`}
                  >
                    +
                  </button>
                </div>
              </div>

              <!-- Activation Function Picker (for hidden and output layers) -->
              {#if layer.type !== 'input'}
                <div class="mt-3">
                  <label
                    for={`activation-select-${layer.id}`}
                    class="mb-1 block text-[11px] font-semibold text-slate-500"
                  >
                    Activation Function:
                  </label>
                  <select
                    id={`activation-select-${layer.id}`}
                    value={layer.activation}
                    onchange={(e) =>
                      networkExplorerStore.updateLayerActivation(
                        lIdx,
                        e.currentTarget.value as ActivationFunctionName
                      )}
                    class="w-full rounded-xl border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-slate-800 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-none"
                  >
                    {#each Object.values(ACTIVATION_FUNCTIONS) as act (act.name)}
                      <option value={act.name}>{act.name.toUpperCase()} ({act.range})</option>
                    {/each}
                  </select>
                </div>
              {/if}
            </div>

            <!-- Input Value Sliders (for input layer only) -->
            {#if layer.type === 'input'}
              <div class="mt-3 space-y-2 border-t border-slate-200/80 pt-2.5">
                <span
                  class="block text-[11px] font-semibold tracking-wider text-slate-600 uppercase"
                >
                  Test Inputs (x):
                </span>
                {#each inputs as inputVal, inpIdx (inpIdx)}
                  <div class="flex items-center justify-between gap-2 text-xs">
                    <span class="font-mono font-semibold text-blue-700">x{inpIdx + 1}:</span>
                    <input
                      type="range"
                      min="-2.0"
                      max="2.0"
                      step="0.05"
                      value={inputVal}
                      oninput={(e) =>
                        networkExplorerStore.updateInput(inpIdx, parseFloat(e.currentTarget.value))}
                      class="h-1.5 w-24 accent-blue-600"
                    />
                    <input
                      type="number"
                      step="0.1"
                      value={inputVal}
                      oninput={(e) =>
                        networkExplorerStore.updateInput(
                          inpIdx,
                          parseFloat(e.currentTarget.value) || 0
                        )}
                      class="w-14 rounded-md border border-slate-300 bg-white px-1.5 py-0.5 font-mono text-xs font-semibold text-slate-800"
                    />
                  </div>
                {/each}
              </div>
            {/if}
          </div>
        {/each}
      </div>
    </div>
  </Card>
</div>
