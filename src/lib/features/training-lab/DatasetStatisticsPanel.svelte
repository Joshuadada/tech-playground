<script lang="ts">
  import { datasetExplorerStore } from './dataset-explorer-state.svelte'
  import { BarChart3 } from '@lucide/svelte'

  const statistics = $derived(datasetExplorerStore.statistics)
  const metadata = $derived(datasetExplorerStore.metadata)

  const class0 = $derived(statistics.classDistribution[0])
  const class1 = $derived(statistics.classDistribution[1])
</script>

<div class="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs">
  <div class="flex items-center justify-between border-b border-slate-100 pb-3">
    <div class="flex items-center gap-2">
      <BarChart3 class="h-4 w-4 text-blue-600" />
      <h3 class="text-sm font-semibold text-slate-800">Dataset Statistics & Profile</h3>
    </div>
    <span class="text-xs text-slate-400">Live Descriptive Stats</span>
  </div>

  <!-- Key Metrics Row -->
  <div class="grid grid-cols-3 gap-3">
    <div class="rounded-xl border border-slate-100 bg-slate-50/60 p-3 text-center">
      <div class="text-[11px] font-medium text-slate-500">Total Samples (N)</div>
      <div class="mt-1 text-lg font-semibold text-slate-800">{statistics.totalSamples}</div>
    </div>

    <div class="rounded-xl border border-slate-100 bg-slate-50/60 p-3 text-center">
      <div class="text-[11px] font-medium text-slate-500">Features (D)</div>
      <div class="mt-1 text-lg font-semibold text-blue-600">
        2 <span class="text-xs font-normal text-slate-400">
          ({metadata.featureSymbols[0]}, {metadata.featureSymbols[1]})
        </span>
      </div>
    </div>

    <div class="rounded-xl border border-slate-100 bg-slate-50/60 p-3 text-center">
      <div class="text-[11px] font-medium text-slate-500">Target Classes (K)</div>
      <div class="mt-1 text-lg font-semibold text-emerald-600">{statistics.classCount}</div>
    </div>
  </div>

  <!-- Class Frequency & Balance Progress Bar -->
  <div class="space-y-2">
    <div class="flex items-center justify-between text-xs">
      <span class="font-semibold text-slate-700">Class Balance Distribution</span>
      <span class="text-slate-400">
        {class0?.count ?? 0} Class A vs {class1?.count ?? 0} Class B
      </span>
    </div>

    <!-- Stacked bar -->
    <div class="flex h-3 w-full overflow-hidden rounded-full bg-slate-100">
      <div
        class="bg-blue-500 transition-all duration-300"
        style="width: {class0?.percentage ?? 50}%"
        title="Class A: {class0?.percentage ?? 50}%"
      ></div>
      <div
        class="bg-amber-400 transition-all duration-300"
        style="width: {class1?.percentage ?? 50}%"
        title="Class B: {class1?.percentage ?? 50}%"
      ></div>
    </div>

    <div class="flex justify-between text-[11px] font-medium text-slate-500">
      <span class="font-semibold text-blue-700">
        ● {metadata.classLabels[0]}: {class0?.percentage ?? 50}%
      </span>
      <span class="font-semibold text-amber-700">
        ◆ {metadata.classLabels[1]}: {class1?.percentage ?? 50}%
      </span>
    </div>
  </div>

  <!-- Feature Level Summaries Table -->
  <div class="space-y-2 pt-1">
    <div class="text-xs font-semibold text-slate-700">Feature Distributions</div>
    <div class="overflow-x-auto">
      <table class="w-full text-left text-xs">
        <thead>
          <tr class="border-b border-slate-100 text-[11px] font-semibold text-slate-400">
            <th class="pb-1.5 font-medium">Feature</th>
            <th class="pb-1.5 text-right font-medium">Min</th>
            <th class="pb-1.5 text-right font-medium">Max</th>
            <th class="pb-1.5 text-right font-medium">Mean (μ)</th>
            <th class="pb-1.5 text-right font-medium">Range (Δ)</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-slate-100/70 font-mono text-slate-700">
          {#each statistics.featureStats as f (f.featureIndex)}
            <tr>
              <td class="py-1.5 font-sans font-medium text-slate-800">
                <span class="font-semibold text-blue-600">{f.symbol}</span>: {f.name}
              </td>
              <td class="py-1.5 text-right text-slate-600">{f.min.toFixed(2)}</td>
              <td class="py-1.5 text-right text-slate-600">{f.max.toFixed(2)}</td>
              <td class="py-1.5 text-right font-semibold text-slate-800">{f.mean.toFixed(2)}</td>
              <td class="py-1.5 text-right text-slate-500">{f.range.toFixed(2)}</td>
            </tr>
          {/each}
        </tbody>
      </table>
    </div>
  </div>
</div>
