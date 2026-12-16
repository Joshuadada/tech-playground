<script lang="ts">
  import { onMount, onDestroy } from 'svelte'
  import { Layers, Plus, Trash2 } from '@lucide/svelte'
  import { getGuidedModuleById } from '../../../data/guided-curriculum'
  import { datasetExplorerStore } from '../../training-lab/dataset-explorer-state.svelte'
  import { trainingLabStore } from '../../training-lab/training-lab-state.svelte'
  import { networkExplorerStore } from '../../neural-network/network-explorer-state.svelte'
  import {
    ACTIVATION_FUNCTIONS,
    type ActivationFunctionName,
  } from '../../../engines/neural-network/activations'
  import TrainingControlsPanel from '../../training-lab/TrainingControlsPanel.svelte'
  import DecisionBoundaryCanvas from '../../training-lab/DecisionBoundaryCanvas.svelte'
  import PredictionInspectionCard from '../../training-lab/PredictionInspectionCard.svelte'
  import PropagationPlayer from '../../neural-network/PropagationPlayer.svelte'
  import NetworkSvgGraph from '../../neural-network/NetworkSvgGraph.svelte'
  import NeuronInspectorPanel from '../../neural-network/NeuronInspectorPanel.svelte'
  import GuidedModuleShell from '../GuidedModuleShell.svelte'
  import Button from '../../../components/ui/Button.svelte'

  const module = getGuidedModuleById('module-4-layers')

  const selectedTrainingPreset = $derived(trainingLabStore.selectedPresetId)
  const explorerLayers = $derived(networkExplorerStore.layers)

  const boundaryCompareOptions = [
    {
      id: 'linear-perceptron',
      label: '0 Hidden Layers (2 → 1 Straight Line)',
      note: 'Can only draw one straight cut - gets stuck near 50% on XOR.',
    },
    {
      id: 'xor-mlp-sigmoid',
      label: '1 Hidden Layer (2 → 4 → 1 Sigmoid)',
      note: 'Bends smoothly around opposite XOR corners.',
    },
    {
      id: 'xor-mlp-relu',
      label: '1 Hidden Layer (2 → 4 → 1 ReLU)',
      note: 'Creates crisp hinged boundaries using ReLU activations.',
    },
  ]

  onMount(() => {
    datasetExplorerStore.selectDataset('xor')
    trainingLabStore.loadPreset('linear-perceptron')
    networkExplorerStore.loadPreset('feature-extractor')
  })

  onDestroy(() => {
    trainingLabStore.pauseTraining()
    networkExplorerStore.stopPlayback()
  })
</script>

<GuidedModuleShell {module}>
  {#snippet simulation()}
    <!-- Part 1: Live Decision Boundary Comparison (0 Hidden Layers vs Hidden Layers) -->
    <div class="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs">
      <div class="border-b border-slate-100 pb-3">
        <span class="text-[11px] font-semibold tracking-wider text-blue-600 uppercase">
          Part 1 • Compare Decision Boundaries on XOR
        </span>
        <h3 class="mt-0.5 text-base font-semibold text-slate-900">
          Straight Line vs. Curved Multi-Layer Boundary
        </h3>
        <p class="mt-1 text-xs text-slate-600">
          Pick an architecture below and press <strong>Start Training</strong> to watch whether the shaded
          region can separate the blue and amber XOR clusters.
        </p>
      </div>

      <div class="grid grid-cols-1 gap-2.5 md:grid-cols-3">
        {#each boundaryCompareOptions as option (option.id)}
          {@const isSelected = selectedTrainingPreset === option.id}
          <button
            type="button"
            onclick={() => trainingLabStore.loadPreset(option.id)}
            disabled={trainingLabStore.status === 'running'}
            class="rounded-xl border p-3.5 text-left transition-all disabled:opacity-50 {isSelected
              ? 'border-blue-500 bg-blue-50/70 ring-2 ring-blue-500/20'
              : 'border-slate-200 bg-slate-50/60 hover:border-slate-300 hover:bg-white'}"
          >
            <div class="text-xs font-semibold {isSelected ? 'text-blue-900' : 'text-slate-800'}">
              {option.label}
            </div>
            <p class="mt-1 text-[11px] leading-relaxed text-slate-600">{option.note}</p>
          </button>
        {/each}
      </div>

      <TrainingControlsPanel />

      <div class="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div class="lg:col-span-7">
          <DecisionBoundaryCanvas />
        </div>
        <div class="lg:col-span-5">
          <PredictionInspectionCard />
        </div>
      </div>
    </div>

    <!-- Part 2: Multi-Layer Signal Flow & Activation Function Explorer -->
    <div class="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs">
      <div class="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
        <div>
          <span class="text-[11px] font-semibold tracking-wider text-indigo-600 uppercase">
            Part 2 • Inspect Hidden Layers & Activations
          </span>
          <h3 class="mt-0.5 text-base font-semibold text-slate-900">
            Experiment with Hidden Layers & Activation Functions
          </h3>
        </div>

        <Button
          variant="secondary"
          size="sm"
          onclick={() => networkExplorerStore.addHiddenLayer()}
          disabled={explorerLayers.filter((l) => l.type === 'hidden').length >= 3}
        >
          <Plus class="h-3.5 w-3.5" />
          <span>Add Hidden Layer</span>
        </Button>
      </div>

      <!-- Compact Hidden Layer Activation Switchers -->
      <div class="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {#each explorerLayers as layer, lIdx (layer.id)}
          {#if layer.type === 'hidden'}
            <div class="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5">
              <div class="flex items-center justify-between">
                <div class="flex items-center gap-1.5 text-xs font-semibold text-slate-800">
                  <Layers class="h-3.5 w-3.5 text-indigo-600" />
                  <span>{layer.label} ({layer.neuronCount} neurons)</span>
                </div>
                <button
                  type="button"
                  onclick={() => networkExplorerStore.removeHiddenLayer(lIdx)}
                  class="rounded p-1 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                  aria-label={`Remove ${layer.label}`}
                >
                  <Trash2 class="h-3.5 w-3.5" />
                </button>
              </div>

              <div class="mt-2.5">
                <label
                  for={`m4-act-${layer.id}`}
                  class="mb-1 block text-[11px] font-semibold text-slate-500"
                >
                  Activation Function
                </label>
                <select
                  id={`m4-act-${layer.id}`}
                  value={layer.activation}
                  onchange={(e) =>
                    networkExplorerStore.updateLayerActivation(
                      lIdx,
                      e.currentTarget.value as ActivationFunctionName
                    )}
                  class="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-800"
                >
                  {#each Object.values(ACTIVATION_FUNCTIONS) as act (act.name)}
                    <option value={act.name}>{act.name.toUpperCase()} ({act.range})</option>
                  {/each}
                </select>
              </div>
            </div>
          {/if}
        {/each}
      </div>

      <PropagationPlayer />
      <NetworkSvgGraph />
      <NeuronInspectorPanel />
    </div>
  {/snippet}
</GuidedModuleShell>
