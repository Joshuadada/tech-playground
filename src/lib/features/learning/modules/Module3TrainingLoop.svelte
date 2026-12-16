<script lang="ts">
  import { onMount, onDestroy } from 'svelte'
  import { getGuidedModuleById } from '../../../data/guided-curriculum'
  import { datasetExplorerStore } from '../../training-lab/dataset-explorer-state.svelte'
  import { trainingLabStore } from '../../training-lab/training-lab-state.svelte'
  import TrainingHyperparametersConfig from '../../training-lab/TrainingHyperparametersConfig.svelte'
  import TrainingControlsPanel from '../../training-lab/TrainingControlsPanel.svelte'
  import TrainingMetricsCharts from '../../training-lab/TrainingMetricsCharts.svelte'
  import DecisionBoundaryCanvas from '../../training-lab/DecisionBoundaryCanvas.svelte'
  import PredictionInspectionCard from '../../training-lab/PredictionInspectionCard.svelte'
  import TrainingParameterDiffModal from '../../training-lab/TrainingParameterDiffModal.svelte'
  import GuidedModuleShell from '../GuidedModuleShell.svelte'

  const module = getGuidedModuleById('module-3-training')
  let showParamModal = $state(false)

  onMount(() => {
    datasetExplorerStore.selectDataset('xor')
    trainingLabStore.loadPreset('xor-mlp-sigmoid')
  })

  onDestroy(() => {
    trainingLabStore.pauseTraining()
  })
</script>

<GuidedModuleShell {module}>
  {#snippet simulation()}
    <!-- Reused Live Backpropagation & Gradient Descent Lab Components -->
    <TrainingHyperparametersConfig />
    <TrainingControlsPanel oninspectparams={() => (showParamModal = true)} />
    <TrainingMetricsCharts />

    <div class="grid grid-cols-1 gap-6 lg:grid-cols-12">
      <div class="lg:col-span-7">
        <DecisionBoundaryCanvas />
      </div>
      <div class="lg:col-span-5">
        <PredictionInspectionCard />
      </div>
    </div>

    <TrainingParameterDiffModal open={showParamModal} onclose={() => (showParamModal = false)} />
  {/snippet}
</GuidedModuleShell>
