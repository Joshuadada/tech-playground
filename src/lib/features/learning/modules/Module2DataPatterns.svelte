<script lang="ts">
  import { getGuidedModuleById } from '../../../data/guided-curriculum'
  import DatasetSelector from '../../training-lab/DatasetSelector.svelte'
  import DatasetControls from '../../training-lab/DatasetControls.svelte'
  import DatasetScatterPlot from '../../training-lab/DatasetScatterPlot.svelte'
  import DatasetInspector from '../../training-lab/DatasetInspector.svelte'
  import DatasetSplitPanel from '../../training-lab/DatasetSplitPanel.svelte'
  import GuidedModuleShell from '../GuidedModuleShell.svelte'

  const module = getGuidedModuleById('module-2-data')
</script>

<GuidedModuleShell {module}>
  {#snippet simulation()}
    <!-- Reused Data & Training Lab Dataset Explorer Components -->
    <DatasetSelector />
    <DatasetControls />

    <div class="grid grid-cols-1 gap-6 lg:grid-cols-12">
      <div class="lg:col-span-7">
        <DatasetScatterPlot />
      </div>
      <div class="lg:col-span-5">
        <DatasetInspector />
      </div>
    </div>

    <DatasetSplitPanel />
  {/snippet}
</GuidedModuleShell>
