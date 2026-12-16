<script lang="ts">
  import { networkExplorerStore } from './network-explorer-state.svelte'
  import Card from '../../components/ui/Card.svelte'
  import Badge from '../../components/ui/Badge.svelte'

  const layers = $derived(networkExplorerStore.layers)
  const weights = $derived(networkExplorerStore.weights)
  const biases = $derived(networkExplorerStore.biases)
  const forwardPass = $derived(networkExplorerStore.forwardPass)
</script>

<div class="space-y-6">
  <Card padding="md" class="border-slate-200">
    <div class="mb-4 border-b border-slate-100 pb-3">
      <h3 class="text-sm font-semibold text-slate-900">Numerical Layer Matrix Breakdown</h3>
      <p class="text-xs text-slate-500">
        Complete mathematical table of all weights, biases, weighted sums (z), and activation
        outputs (a).
      </p>
    </div>

    <div class="space-y-6">
      <!-- 1. Input Layer Table -->
      <div class="space-y-2">
        <h4 class="text-xs font-semibold tracking-wider text-blue-900 uppercase">
          Layer 0: Input Values (x)
        </h4>
        <div class="overflow-x-auto rounded-xl border border-slate-200">
          <table class="w-full text-left font-mono text-xs">
            <thead
              class="border-b border-slate-200 bg-slate-50 text-[11px] font-semibold text-slate-500"
            >
              <tr>
                <th class="p-2.5">Neuron</th>
                <th class="p-2.5">Variable</th>
                <th class="p-2.5">Raw Value</th>
                <th class="p-2.5">Activation Output (a)</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              {#each forwardPass.inputs as inputVal, i (i)}
                <tr class="hover:bg-slate-50">
                  <td class="p-2.5 font-sans font-medium text-slate-600">Input {i + 1}</td>
                  <td class="p-2.5 font-semibold text-blue-700">x{i + 1}</td>
                  <td class="p-2.5">{inputVal.toFixed(3)}</td>
                  <td class="p-2.5 font-semibold text-emerald-700">{inputVal.toFixed(3)}</td>
                </tr>
              {/each}
            </tbody>
          </table>
        </div>
      </div>

      <!-- 2. Subsequent Hidden and Output Layers -->
      {#each layers.slice(1) as layer, lOffset (layer.id)}
        {@const lIdx = lOffset + 1}
        {@const layerOutputs = forwardPass.layerOutputs[lIdx] ?? []}
        {@const layerSums = forwardPass.layerWeightedSums[lIdx] ?? []}
        {@const layerWeights = weights[lIdx - 1] ?? []}
        {@const layerBiases = biases[lIdx - 1] ?? []}

        <div class="space-y-2">
          <div class="flex items-center justify-between">
            <h4 class="text-xs font-semibold tracking-wider text-indigo-900 uppercase">
              Layer {lIdx}: {layer.label} ({layer.activation.toUpperCase()} Activation)
            </h4>
            <Badge variant={layer.type === 'output' ? 'success' : 'info'}>
              {layer.type}
            </Badge>
          </div>

          <div class="overflow-x-auto rounded-xl border border-slate-200">
            <table class="w-full text-left font-mono text-xs">
              <thead
                class="border-b border-slate-200 bg-slate-50 text-[11px] font-semibold text-slate-500"
              >
                <tr>
                  <th class="p-2.5">Neuron</th>
                  <th class="p-2.5">Incoming Weights (w)</th>
                  <th class="p-2.5">Bias (b)</th>
                  <th class="p-2.5">Weighted Sum (z = Σw·x + b)</th>
                  <th class="p-2.5">Activation (a = f(z))</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100">
                {#each Array.from({ length: layer.neuronCount }) as _, j (j)}
                  {@const neuronWeights = layerWeights[j] ?? []}
                  {@const biasVal = layerBiases[j] ?? 0}
                  {@const sumVal = layerSums[j] ?? 0}
                  {@const outVal = layerOutputs[j] ?? 0}
                  {@const label = layer.type === 'output' ? `y${j + 1}` : `h${lIdx},${j + 1}`}

                  <tr class="hover:bg-slate-50">
                    <td class="p-2.5 font-sans font-semibold text-slate-800">{label}</td>
                    <td class="p-2.5">
                      <div class="flex flex-wrap gap-1">
                        {#each neuronWeights as w, i (i)}
                          <span
                            class="rounded px-1.5 py-0.5 text-[11px] {w >= 0
                              ? 'border border-blue-200 bg-blue-50 text-blue-800'
                              : 'border border-rose-200 bg-rose-50 text-rose-800'}"
                          >
                            w{i + 1}={w >= 0 ? `+${w.toFixed(2)}` : w.toFixed(2)}
                          </span>
                        {/each}
                      </div>
                    </td>
                    <td
                      class="p-2.5 font-semibold {biasVal >= 0
                        ? 'text-emerald-700'
                        : 'text-rose-700'}"
                    >
                      {biasVal >= 0 ? `+${biasVal.toFixed(2)}` : biasVal.toFixed(2)}
                    </td>
                    <td class="p-2.5 font-semibold text-indigo-700">{sumVal.toFixed(4)}</td>
                    <td class="p-2.5 text-sm font-semibold text-emerald-700">
                      {outVal.toFixed(4)}
                    </td>
                  </tr>
                {/each}
              </tbody>
            </table>
          </div>
        </div>
      {/each}
    </div>
  </Card>
</div>
