<script lang="ts">
  import { X, Info, ArrowRight, CircleDot, Link2 } from '@lucide/svelte'
  import { networkExplorerStore } from './network-explorer-state.svelte'
  import Card from '../../components/ui/Card.svelte'
  import Badge from '../../components/ui/Badge.svelte'
  import Button from '../../components/ui/Button.svelte'

  const layers = $derived(networkExplorerStore.layers)
  const weights = $derived(networkExplorerStore.weights)
  const biases = $derived(networkExplorerStore.biases)
  const forwardPass = $derived(networkExplorerStore.forwardPass)
  const selectedNeuron = $derived(networkExplorerStore.selectedNeuron)
  const selectedConnection = $derived(networkExplorerStore.selectedConnection)

  // Details for selected neuron if one is active
  const neuronDetails = $derived.by(() => {
    if (!selectedNeuron) return null
    const { layerIndex, neuronIndex } = selectedNeuron
    const layer = layers[layerIndex]
    if (!layer) return null

    const label =
      layer.type === 'input'
        ? `x${neuronIndex + 1}`
        : layer.type === 'output'
          ? `y${neuronIndex + 1}`
          : `h${layerIndex},${neuronIndex + 1}`

    const activation = forwardPass.layerOutputs[layerIndex]?.[neuronIndex] ?? 0
    const weightedSum =
      layerIndex > 0 ? (forwardPass.layerWeightedSums[layerIndex]?.[neuronIndex] ?? null) : null
    const bias = layerIndex > 0 ? (biases[layerIndex - 1]?.[neuronIndex] ?? 0) : null

    // Incoming weights from previous layer
    const incomingWeights = layerIndex > 0 ? (weights[layerIndex - 1]?.[neuronIndex] ?? []) : []
    const prevLayerOutputs = layerIndex > 0 ? (forwardPass.layerOutputs[layerIndex - 1] ?? []) : []

    const incomingTerms = incomingWeights.map((w, sIdx) => {
      const inp = prevLayerOutputs[sIdx] ?? 0
      const prevLayer = layers[layerIndex - 1]
      const sourceLabel =
        prevLayer?.type === 'input' ? `x${sIdx + 1}` : `h${layerIndex - 1},${sIdx + 1}`
      return {
        sourceIdx: sIdx,
        sourceLabel,
        weight: w,
        input: inp,
        product: inp * w,
      }
    })

    return {
      layerIndex,
      neuronIndex,
      label,
      layerLabel: layer.label,
      layerType: layer.type,
      activationFunction: layer.activation,
      activation,
      weightedSum,
      bias,
      incomingTerms,
    }
  })

  // Details for selected connection if one is active
  const connectionDetails = $derived.by(() => {
    if (!selectedConnection) return null
    const { layerIndex, targetNeuronIndex, sourceNeuronIndex } = selectedConnection
    const sourceLayer = layers[layerIndex]
    const targetLayer = layers[layerIndex + 1]
    if (!sourceLayer || !targetLayer) return null

    const weight = weights[layerIndex]?.[targetNeuronIndex]?.[sourceNeuronIndex] ?? 0
    const sourceVal = forwardPass.layerOutputs[layerIndex]?.[sourceNeuronIndex] ?? 0
    const sourceLabel =
      sourceLayer.type === 'input'
        ? `x${sourceNeuronIndex + 1}`
        : `h${layerIndex},${sourceNeuronIndex + 1}`
    const targetLabel =
      targetLayer.type === 'output'
        ? `y${targetNeuronIndex + 1}`
        : `h${layerIndex + 1},${targetNeuronIndex + 1}`

    return {
      layerIndex,
      targetNeuronIndex,
      sourceNeuronIndex,
      sourceLabel,
      targetLabel,
      weight,
      sourceVal,
      product: sourceVal * weight,
    }
  })
</script>

<Card padding="md" class="border-slate-200">
  {#if neuronDetails}
    <!-- NEURON INSPECTOR -->
    <div class="space-y-4">
      <div class="flex items-center justify-between border-b border-slate-100 pb-3">
        <div class="flex items-center gap-2">
          <CircleDot class="h-5 w-5 text-indigo-600" />
          <h4 class="text-sm font-semibold text-slate-900">
            Inspecting Neuron {neuronDetails.label}
          </h4>
          <Badge variant="info">{neuronDetails.layerLabel}</Badge>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onclick={() => networkExplorerStore.clearSelection()}
          ariaLabel="Close inspection panel"
          class="h-7 w-7 p-0"
        >
          <X class="h-4 w-4" />
        </Button>
      </div>

      <!-- Live Calculation Breakdown -->
      <div class="grid grid-cols-1 gap-3 text-xs sm:grid-cols-2">
        <div class="rounded-xl border border-slate-200/80 bg-slate-50 p-3">
          <span class="mb-1 block font-semibold text-slate-500">Activation Output (a):</span>
          <span class="font-mono text-xl font-bold text-emerald-700">
            {neuronDetails.activation.toFixed(4)}
          </span>
          {#if neuronDetails.layerType !== 'input'}
            <p class="mt-1 text-[11px] text-slate-500">
              Computed as <code class="font-semibold">{neuronDetails.activationFunction}(z)</code>
            </p>
          {/if}
        </div>

        {#if neuronDetails.weightedSum !== null}
          <div class="rounded-xl border border-slate-200/80 bg-slate-50 p-3">
            <span class="mb-1 block font-semibold text-slate-500">Weighted Sum (z):</span>
            <span class="font-mono text-xl font-bold text-indigo-700">
              {neuronDetails.weightedSum.toFixed(4)}
            </span>
            <p class="mt-1 text-[11px] text-slate-500">Sum of incoming signals + bias</p>
          </div>
        {/if}
      </div>

      <!-- Input Value Adjustment Slider (for input neurons) -->
      {#if neuronDetails.layerType === 'input'}
        <div class="space-y-2 rounded-xl border border-blue-200/80 bg-blue-50/40 p-3.5">
          <div class="flex items-center justify-between">
            <label
              for={`input-val-${neuronDetails.label}`}
              class="flex items-center gap-1.5 text-xs font-semibold text-blue-950"
            >
              <span>Input Signal ({neuronDetails.label}):</span>
              <span class="font-mono font-bold text-blue-800">
                {neuronDetails.activation.toFixed(2)}
              </span>
            </label>
            <span class="text-[11px] text-blue-800/80">Feeds directly into the next layer</span>
          </div>
          <div class="flex items-center gap-3">
            <input
              id={`input-val-${neuronDetails.label}`}
              type="range"
              min="-2.0"
              max="2.0"
              step="0.05"
              value={neuronDetails.activation}
              oninput={(e) =>
                networkExplorerStore.updateInput(
                  neuronDetails.neuronIndex,
                  parseFloat(e.currentTarget.value)
                )}
              class="h-2 w-full accent-blue-600"
            />
            <input
              type="number"
              step="0.1"
              value={neuronDetails.activation}
              oninput={(e) =>
                networkExplorerStore.updateInput(
                  neuronDetails.neuronIndex,
                  parseFloat(e.currentTarget.value) || 0
                )}
              class="w-16 rounded-md border border-slate-300 bg-white px-2 py-0.5 font-mono text-xs font-semibold text-slate-800"
            />
          </div>
        </div>
      {/if}

      <!-- Bias Adjustment Slider (for non-input neurons) -->
      {#if neuronDetails.bias !== null}
        <div class="space-y-2 rounded-xl border border-amber-200/80 bg-amber-50/40 p-3.5">
          <div class="flex items-center justify-between">
            <label
              for={`bias-input-${neuronDetails.label}`}
              class="flex items-center gap-1.5 text-xs font-semibold text-amber-950"
            >
              <span>Neuron Bias (b):</span>
              <span class="font-mono font-bold text-amber-800">
                {neuronDetails.bias >= 0 ? `+${neuronDetails.bias}` : neuronDetails.bias}
              </span>
            </label>
            <span class="text-[11px] text-amber-800/80">Shifts activation threshold</span>
          </div>
          <div class="flex items-center gap-3">
            <input
              id={`bias-input-${neuronDetails.label}`}
              type="range"
              min="-2.0"
              max="2.0"
              step="0.05"
              value={neuronDetails.bias}
              oninput={(e) =>
                networkExplorerStore.updateBias(
                  neuronDetails.layerIndex,
                  neuronDetails.neuronIndex,
                  parseFloat(e.currentTarget.value)
                )}
              class="h-2 w-full accent-amber-600"
            />
            <input
              type="number"
              step="0.1"
              value={neuronDetails.bias}
              oninput={(e) =>
                networkExplorerStore.updateBias(
                  neuronDetails.layerIndex,
                  neuronDetails.neuronIndex,
                  parseFloat(e.currentTarget.value) || 0
                )}
              class="w-16 rounded-md border border-slate-300 bg-white px-2 py-0.5 font-mono text-xs font-semibold text-slate-800"
            />
          </div>
        </div>
      {/if}

      <!-- Incoming Weights Tuning Table -->
      {#if neuronDetails.incomingTerms.length > 0}
        <div class="space-y-2">
          <span class="block text-xs font-semibold text-slate-700"> Incoming Weights (w): </span>
          <div
            class="divide-y divide-slate-100 overflow-hidden rounded-xl border border-slate-200 bg-white text-xs"
          >
            {#each neuronDetails.incomingTerms as term (term.sourceIdx)}
              <div
                class="flex items-center justify-between p-2.5 transition-colors hover:bg-slate-50"
              >
                <div class="flex items-center gap-2">
                  <span class="font-mono font-semibold text-blue-700">{term.sourceLabel}</span>
                  <span class="text-slate-400">({term.input.toFixed(2)})</span>
                  <ArrowRight class="h-3.5 w-3.5 text-slate-300" />
                  <span class="font-mono font-semibold text-indigo-700">{neuronDetails.label}</span>
                </div>

                <div class="flex items-center gap-2">
                  <span class="font-mono text-[11px] text-slate-400">
                    prod = {term.product.toFixed(2)}
                  </span>
                  <input
                    type="range"
                    min="-2.5"
                    max="2.5"
                    step="0.05"
                    value={term.weight}
                    oninput={(e) =>
                      networkExplorerStore.updateWeight(
                        neuronDetails.layerIndex - 1,
                        neuronDetails.neuronIndex,
                        term.sourceIdx,
                        parseFloat(e.currentTarget.value)
                      )}
                    class="h-1.5 w-20 accent-indigo-600 sm:w-28"
                  />
                  <input
                    type="number"
                    step="0.1"
                    value={term.weight}
                    oninput={(e) =>
                      networkExplorerStore.updateWeight(
                        neuronDetails.layerIndex - 1,
                        neuronDetails.neuronIndex,
                        term.sourceIdx,
                        parseFloat(e.currentTarget.value) || 0
                      )}
                    class="w-14 rounded-md border border-slate-300 px-1 py-0.5 text-center font-mono text-xs font-semibold text-slate-800"
                  />
                </div>
              </div>
            {/each}
          </div>
        </div>
      {/if}
    </div>
  {:else if connectionDetails}
    <!-- CONNECTION INSPECTOR -->
    <div class="space-y-4">
      <div class="flex items-center justify-between border-b border-slate-100 pb-3">
        <div class="flex items-center gap-2">
          <Link2 class="h-5 w-5 text-blue-600" />
          <h4 class="text-sm font-semibold text-slate-900">
            Connection: {connectionDetails.sourceLabel} → {connectionDetails.targetLabel}
          </h4>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onclick={() => networkExplorerStore.clearSelection()}
          ariaLabel="Close inspection panel"
          class="h-7 w-7 p-0"
        >
          <X class="h-4 w-4" />
        </Button>
      </div>

      <div class="grid grid-cols-1 gap-3 text-xs sm:grid-cols-2">
        <div class="rounded-xl border border-slate-200 bg-slate-50 p-3">
          <span class="mb-1 block font-semibold text-slate-500">Source Activation:</span>
          <span class="font-mono text-lg font-semibold text-blue-700">
            {connectionDetails.sourceVal.toFixed(3)}
          </span>
        </div>
        <div class="rounded-xl border border-slate-200 bg-slate-50 p-3">
          <span class="mb-1 block font-semibold text-slate-500">Signal Contribution (w · x):</span>
          <span class="font-mono text-lg font-semibold text-indigo-700">
            {connectionDetails.product.toFixed(3)}
          </span>
        </div>
      </div>

      <!-- Weight Tuning Slider -->
      <div class="space-y-2 rounded-xl border border-blue-200 bg-blue-50/40 p-4">
        <div class="flex items-center justify-between">
          <label
            for="connection-weight-input"
            class="flex items-center gap-1.5 text-xs font-semibold text-blue-950"
          >
            <span>Connection Weight (w):</span>
            <span class="font-mono font-bold text-blue-800">
              {connectionDetails.weight >= 0
                ? `+${connectionDetails.weight}`
                : connectionDetails.weight}
            </span>
          </label>
          <Badge variant={connectionDetails.weight >= 0 ? 'default' : 'warning'}>
            {connectionDetails.weight >= 0 ? 'Excites Neuron (+)' : 'Inhibits Neuron (-)'}
          </Badge>
        </div>

        <div class="flex items-center gap-3">
          <input
            id="connection-weight-input"
            type="range"
            min="-3.0"
            max="3.0"
            step="0.05"
            value={connectionDetails.weight}
            oninput={(e) =>
              networkExplorerStore.updateWeight(
                connectionDetails.layerIndex,
                connectionDetails.targetNeuronIndex,
                connectionDetails.sourceNeuronIndex,
                parseFloat(e.currentTarget.value)
              )}
            class="h-2 w-full accent-blue-600"
          />
          <input
            type="number"
            step="0.1"
            value={connectionDetails.weight}
            oninput={(e) =>
              networkExplorerStore.updateWeight(
                connectionDetails.layerIndex,
                connectionDetails.targetNeuronIndex,
                connectionDetails.sourceNeuronIndex,
                parseFloat(e.currentTarget.value) || 0
              )}
            class="w-16 rounded-md border border-slate-300 bg-white px-2 py-0.5 font-mono text-xs font-semibold text-slate-800"
          />
        </div>
      </div>
    </div>
  {:else}
    <!-- DEFAULT EMPTY / HELPER STATE -->
    <div class="flex items-center justify-between p-2 text-xs text-slate-500">
      <div class="flex items-center gap-2">
        <Info class="h-4 w-4 shrink-0 text-blue-600" />
        <span>
          Click any neuron node or connection line above to inspect equations and slide weights.
        </span>
      </div>
      <Badge variant="neutral">Interactive Tuning</Badge>
    </div>
  {/if}
</Card>
