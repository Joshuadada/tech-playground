<script lang="ts">
  import type { Component } from 'svelte'
  import { ScatterChart, Table, GraduationCap, Cpu } from '@lucide/svelte'
  import PageHeader from '../../components/ui/PageHeader.svelte'
  import DatasetSelector from './DatasetSelector.svelte'
  import DatasetControls from './DatasetControls.svelte'
  import DatasetScatterPlot from './DatasetScatterPlot.svelte'
  import DatasetInspector from './DatasetInspector.svelte'
  import DatasetStatisticsPanel from './DatasetStatisticsPanel.svelte'
  import DatasetSplitPanel from './DatasetSplitPanel.svelte'
  import DatasetInspectionTable from './DatasetInspectionTable.svelte'
  import DatasetEducationalGuide from './DatasetEducationalGuide.svelte'
  import TrainingControlsPanel from './TrainingControlsPanel.svelte'
  import TrainingHyperparametersConfig from './TrainingHyperparametersConfig.svelte'
  import TrainingMetricsCharts from './TrainingMetricsCharts.svelte'
  import DecisionBoundaryCanvas from './DecisionBoundaryCanvas.svelte'
  import PredictionInspectionCard from './PredictionInspectionCard.svelte'
  import TrainingParameterDiffModal from './TrainingParameterDiffModal.svelte'
  import TrainingEducationalGuide from './TrainingEducationalGuide.svelte'
  import MascotSpeechScene from '../../components/illustrations/MascotSpeechScene.svelte'
  import { datasetExplorerStore, type ActiveDataTab } from './dataset-explorer-state.svelte'

  const activeTab = $derived(datasetExplorerStore.activeTab)

  let showParamModal = $state(false)

  const tabs: Array<{ id: ActiveDataTab; label: string; icon: Component }> = [
    { id: 'explorer', label: 'Interactive Scatter Plot & Lab', icon: ScatterChart },
    { id: 'training', label: 'Neural Network Training', icon: Cpu },
    { id: 'table', label: 'Numerical Records Table', icon: Table },
    { id: 'theory', label: 'Educational Guide & Quiz', icon: GraduationCap },
  ]
</script>

<div class="space-y-6">
  <!-- Page Header -->
  <PageHeader
    title="Data & Training Lab"
    description="Explore synthetic 2D datasets, train multi-layer neural networks with backpropagation, and observe live decision boundaries."
  />

  <!-- Primary Tab Switcher -->
  <div
    class="flex flex-wrap items-center gap-1 rounded-2xl border border-slate-200 bg-white p-1.5 shadow-2xs"
  >
    {#each tabs as tab (tab.id)}
      {@const isActive = activeTab === tab.id}
      {@const Icon = tab.icon}
      <button
        type="button"
        onclick={() => (datasetExplorerStore.activeTab = tab.id)}
        class="flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition-all {isActive
          ? 'bg-blue-600 text-white shadow-xs'
          : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'}"
      >
        <Icon class="h-4 w-4" />
        <span>{tab.label}</span>
      </button>
    {/each}
  </div>

  <!-- Tab: Neural Network Training -->
  {#if activeTab === 'training'}
    <div class="space-y-6">
      <MascotSpeechScene
        mood="thinking"
        accent="orange"
        speakerTag="Live Training Cycle"
        headline="Watch error shrink and the decision boundary bend in real time!"
        dialogue="Each epoch runs forward pass → loss calculation → backpropagation → weight update on the Training Set only, while monitoring the Validation Set."
      />

      <!-- 1. Dataset Selection Bar -->
      <DatasetSelector />

      <!-- 2. Architecture & Hyperparameters Configuration -->
      <TrainingHyperparametersConfig />

      <!-- 3. Training Controls Bar & KPI Badges -->
      <TrainingControlsPanel oninspectparams={() => (showParamModal = true)} />

      <!-- 4. Two-Column Live Simulation Visualizer Grid -->
      <div class="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <!-- Left: 2D Spatial Decision Boundary Canvas -->
        <div class="lg:col-span-7">
          <DecisionBoundaryCanvas />
        </div>

        <!-- Right: Live Metrics Loss/Accuracy Charts & Sample Prediction Inspector -->
        <div class="space-y-6 lg:col-span-5">
          <TrainingMetricsCharts />
          <PredictionInspectionCard />
        </div>
      </div>
    </div>

    <!-- Parameter Evolution Diff Modal -->
    <TrainingParameterDiffModal open={showParamModal} onclose={() => (showParamModal = false)} />

    <!-- Tab: Interactive Scatter Plot & Lab -->
  {:else if activeTab === 'explorer'}
    <div class="space-y-6">
      <MascotSpeechScene
        mood="curious"
        accent="blue"
        speakerTag="Dataset Guide"
        headline="Every dot on this scatter plot is one labelled training example!"
        dialogue="Horizontal and vertical positions are the two input features (x₁, x₂), and the colour shows its true class label. Tap any dot to inspect its exact numbers."
      />

      <!-- 1. Dataset Selection Cards -->
      <DatasetSelector />

      <!-- 2. Manipulation Controls Bar -->
      <DatasetControls />

      <!-- 3. Two-Column Main Lab Grid: Scatter Plot (Left) + Inspector & Statistics (Right) -->
      <div class="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <!-- Left: Interactive 2D Scatter Plot Canvas -->
        <div class="lg:col-span-7">
          <DatasetScatterPlot />
        </div>

        <!-- Right: Sample Inspector & Statistics Panel -->
        <div class="space-y-6 lg:col-span-5">
          <DatasetInspector />
          <DatasetStatisticsPanel />
        </div>
      </div>

      <!-- 4. Dataset Partitioning (Train / Val / Test) -->
      <DatasetSplitPanel />
    </div>

    <!-- Tab: Numerical Records Table -->
  {:else if activeTab === 'table'}
    <div class="space-y-6">
      <DatasetSelector />
      <DatasetControls />
      <div class="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div class="lg:col-span-8">
          <DatasetInspectionTable />
        </div>
        <div class="lg:col-span-4">
          <DatasetInspector />
        </div>
      </div>
    </div>

    <!-- Tab: Educational Guide & Quiz -->
  {:else if activeTab === 'theory'}
    <div class="space-y-12">
      <section>
        <TrainingEducationalGuide />
      </section>

      <section>
        <DatasetEducationalGuide />
      </section>
    </div>
  {/if}
</div>
