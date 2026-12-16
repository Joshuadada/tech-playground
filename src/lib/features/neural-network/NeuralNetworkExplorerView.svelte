<script lang="ts">
  import { networkExplorerStore } from './network-explorer-state.svelte'
  import PageHeader from '../../components/ui/PageHeader.svelte'
  import NetworkSvgGraph from './NetworkSvgGraph.svelte'
  import PropagationPlayer from './PropagationPlayer.svelte'
  import NetworkControls from './NetworkControls.svelte'
  import NeuronInspectorPanel from './NeuronInspectorPanel.svelte'
  import NumericalTableView from './NumericalTableView.svelte'
  import EducationalGuide from './EducationalGuide.svelte'
  import MascotSpeechScene from '../../components/illustrations/MascotSpeechScene.svelte'

  const activeTab = $derived(networkExplorerStore.activeTab)
</script>

<div class="space-y-6">
  <!-- Page Header -->
  <PageHeader
    title="Neural Network Explorer"
    description="Experiment with layers, weights, biases, and activation functions to see how signals move through a neural network."
  />

  <!-- Illustrated Visual Legend Banner -->
  <MascotSpeechScene
    mood="explaining"
    accent="purple"
    speakerTag="Visual Guide"
    headline="Click any neuron or wire to inspect the live math!"
    dialogue="Blue nodes hold input clues, purple hidden nodes combine weighted signals plus bias, and green output nodes produce a 0%–100% prediction."
  />

  <!-- Network Architecture & Tab Controls (Always visible at top) -->
  <NetworkControls />

  <!-- Tab Content -->
  {#if activeTab === 'visual'}
    <div class="space-y-6">
      <!-- 1. Forward Propagation Step-by-Step Player -->
      <PropagationPlayer />

      <!-- 2. Interactive SVG Network Visualizer -->
      <NetworkSvgGraph />

      <!-- 3. Contextual Inspector Panel (Appears or updates on node/wire click) -->
      <NeuronInspectorPanel />
    </div>
  {:else if activeTab === 'table'}
    <!-- Accessible Numerical Table Matrix -->
    <NumericalTableView />
  {:else if activeTab === 'guide'}
    <!-- Theory, Explanations & Worked Example -->
    <EducationalGuide mode="guide" />
  {:else if activeTab === 'challenge'}
    <!-- Dedicated Challenge View -->
    <EducationalGuide mode="challenge" />
  {/if}
</div>
