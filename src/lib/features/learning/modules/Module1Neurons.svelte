<script lang="ts">
  import { onMount, onDestroy } from 'svelte'
  import { RotateCcw, SlidersHorizontal } from '@lucide/svelte'
  import { getGuidedModuleById } from '../../../data/guided-curriculum'
  import { networkExplorerStore } from '../../neural-network/network-explorer-state.svelte'
  import PropagationPlayer from '../../neural-network/PropagationPlayer.svelte'
  import NetworkSvgGraph from '../../neural-network/NetworkSvgGraph.svelte'
  import NeuronInspectorPanel from '../../neural-network/NeuronInspectorPanel.svelte'
  import GuidedModuleShell from '../GuidedModuleShell.svelte'
  import Button from '../../../components/ui/Button.svelte'

  const module = getGuidedModuleById('module-1-neurons')
  const inputs = $derived(networkExplorerStore.inputs)

  onMount(() => {
    networkExplorerStore.loadPreset('single-neuron')
  })

  onDestroy(() => {
    networkExplorerStore.stopPlayback()
  })
</script>

<GuidedModuleShell {module}>
  {#snippet simulation()}
    <!-- Beginner-Focused Input Clue Sliders -->
    <div class="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs sm:p-5">
      <div class="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
        <div class="flex items-center gap-2">
          <SlidersHorizontal class="h-4 w-4 text-blue-600" />
          <h3 class="text-sm font-semibold text-slate-900">Adjust the Two Input Clues (x₁, x₂)</h3>
        </div>
        <Button
          variant="outline"
          size="sm"
          onclick={() => networkExplorerStore.loadPreset('single-neuron')}
        >
          <RotateCcw class="h-3.5 w-3.5" />
          <span>Reset Single Neuron</span>
        </Button>
      </div>

      <div class="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {#each inputs as inputVal, idx (idx)}
          <div class="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5">
            <div class="flex items-center justify-between text-xs">
              <label for={`m1-input-${idx}`} class="font-semibold text-slate-800">
                Input x{idx + 1}
                <span class="font-normal text-slate-500">
                  ({idx === 0 ? 'e.g., Sunny Weather' : 'e.g., Spare Time'})
                </span>
              </label>
              <span class="font-mono font-semibold text-blue-700">{inputVal.toFixed(2)}</span>
            </div>
            <input
              id={`m1-input-${idx}`}
              type="range"
              min="-2.0"
              max="2.0"
              step="0.05"
              value={inputVal}
              oninput={(e) =>
                networkExplorerStore.updateInput(idx, parseFloat(e.currentTarget.value))}
              class="mt-2 h-2 w-full cursor-pointer accent-blue-600"
            />
          </div>
        {/each}
      </div>
    </div>

    <!-- Reused Neural Network Explorer Forward Propagation Stepper & SVG Graph -->
    <PropagationPlayer />
    <NetworkSvgGraph />
    <NeuronInspectorPanel />
  {/snippet}
</GuidedModuleShell>
