<script lang="ts">
  import { networkExplorerStore } from './network-explorer-state.svelte'
  import { cn } from '../../utils/cn'

  interface Props {
    class?: string
  }

  const { class: className = '' }: Props = $props()

  // SVG canvas dimensions
  const SVG_WIDTH = 840
  const SVG_HEIGHT = 460
  const PADDING_X = 90
  const PADDING_Y = 70
  const NEURON_RADIUS = 26

  const layers = $derived(networkExplorerStore.layers)
  const weights = $derived(networkExplorerStore.weights)
  const biases = $derived(networkExplorerStore.biases)
  const forwardPass = $derived(networkExplorerStore.forwardPass)
  const currentStep = $derived(networkExplorerStore.currentStep)
  const selectedNeuron = $derived(networkExplorerStore.selectedNeuron)
  const selectedConnection = $derived(networkExplorerStore.selectedConnection)

  /**
   * Calculate (x, y) coordinates for all neurons in all layers.
   */
  const neuronCoordinates = $derived.by(() => {
    const numLayers = layers.length
    if (numLayers === 0) return []

    const xSpacing = numLayers > 1 ? (SVG_WIDTH - PADDING_X * 2) / (numLayers - 1) : SVG_WIDTH / 2

    return layers.map((layer, lIdx) => {
      const x = PADDING_X + lIdx * xSpacing
      const count = layer.neuronCount
      const availableHeight = SVG_HEIGHT - PADDING_Y * 2
      const ySpacing = availableHeight / (count + 1)

      return Array.from({ length: count }, (_, nIdx) => {
        const y = PADDING_Y + (nIdx + 1) * ySpacing
        const label =
          layer.type === 'input'
            ? `x${nIdx + 1}`
            : layer.type === 'output'
              ? `y${nIdx + 1}`
              : `h${lIdx},${nIdx + 1}`

        // Activation value from real engine forward pass
        const activation = forwardPass.layerOutputs[lIdx]?.[nIdx] ?? 0
        // Weighted sum for non-input neurons
        const weightedSum = lIdx > 0 ? (forwardPass.layerWeightedSums[lIdx]?.[nIdx] ?? null) : null
        // Bias for non-input neurons
        const bias = lIdx > 0 ? (biases[lIdx - 1]?.[nIdx] ?? 0) : null

        return {
          layerIndex: lIdx,
          neuronIndex: nIdx,
          x,
          y,
          label,
          activation,
          weightedSum,
          bias,
        }
      })
    })
  })

  /**
   * Helper to determine if a connection is currently active in the forward pass step.
   */
  function isConnectionActive(lIdx: number, targetIdx: number, _sourceIdx: number): boolean {
    if (!currentStep) return false
    return currentStep.layerIndex === lIdx + 1 && currentStep.neuronIndex === targetIdx
  }

  /**
   * Helper to check if a connection is selected by the user.
   */
  function isConnectionSelected(lIdx: number, targetIdx: number, sourceIdx: number): boolean {
    if (!selectedConnection) return false
    return (
      selectedConnection.layerIndex === lIdx &&
      selectedConnection.targetNeuronIndex === targetIdx &&
      selectedConnection.sourceNeuronIndex === sourceIdx
    )
  }

  /**
   * Helper to check if a neuron is currently active in the animation step.
   */
  function isNeuronActive(lIdx: number, nIdx: number): boolean {
    if (!currentStep) return false
    return currentStep.layerIndex === lIdx && currentStep.neuronIndex === nIdx
  }

  /**
   * Helper to check if a neuron is selected by the user.
   */
  function isNeuronSelected(lIdx: number, nIdx: number): boolean {
    if (!selectedNeuron) return false
    return selectedNeuron.layerIndex === lIdx && selectedNeuron.neuronIndex === nIdx
  }
</script>

<div
  class={cn(
    'relative flex flex-col overflow-hidden rounded-3xl border border-slate-200/90 bg-gradient-to-b from-slate-50/70 via-white to-slate-50/50 shadow-xs',
    className
  )}
>
  <!-- Accessible Visual Legend Bar -->
  <div
    class="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/80 bg-white/80 px-6 py-3 text-xs text-slate-600 backdrop-blur-xs"
  >
    <div class="flex items-center gap-2">
      <span class="font-semibold text-slate-800">Visual Graph Legend:</span>
      <span class="text-slate-400">Click any neuron or line to inspect/tune</span>
    </div>

    <div class="flex flex-wrap items-center gap-4 text-[11px] font-medium">
      <!-- Positive Weight -->
      <div class="flex items-center gap-1.5">
        <span class="h-0.5 w-5 rounded-full bg-blue-600"></span>
        <span class="font-semibold text-blue-900">Positive Weight (+)</span>
      </div>

      <!-- Negative Weight -->
      <div class="flex items-center gap-1.5">
        <span class="h-0.5 w-5 rounded-full border-t-2 border-dashed border-rose-500"></span>
        <span class="font-semibold text-rose-900">Negative Weight (-)</span>
      </div>

      <!-- Thickness -->
      <div class="flex items-center gap-1 text-slate-500">
        <span class="text-[10px]">Thicker line = Larger magnitude |w|</span>
      </div>
    </div>
  </div>

  <!-- SVG Diagram Area -->
  <div class="relative flex w-full justify-center overflow-x-auto p-4 sm:p-6">
    <svg
      viewBox={`0 0 ${SVG_WIDTH} ${SVG_HEIGHT}`}
      class="h-auto max-h-[520px] w-full min-w-[650px] select-none"
      role="img"
      aria-label="Interactive Neural Network forward-propagation diagram"
    >
      <defs>
        <!-- Glow filter for active neuron during propagation -->
        <filter id="active-glow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="0" stdDeviation="4" flood-color="#4f46e5" flood-opacity="0.6" />
        </filter>
        <filter id="selection-glow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="0" stdDeviation="5" flood-color="#f59e0b" flood-opacity="0.8" />
        </filter>
      </defs>

      <!-- 1. Connection lines between adjacent layers -->
      <g class="connections" role="presentation">
        {#each weights as layerWeights, lIdx (`weights-layer-${lIdx}`)}
          {@const sourceNeurons = neuronCoordinates[lIdx] ?? []}
          {@const targetNeurons = neuronCoordinates[lIdx + 1] ?? []}

          {#each layerWeights as neuronWeights, targetIdx (`target-${lIdx}-${targetIdx}`)}
            {@const targetPos = targetNeurons[targetIdx]}
            {#if targetPos}
              {#each neuronWeights as weight, sourceIdx (`conn-${lIdx}-${targetIdx}-${sourceIdx}`)}
                {@const sourcePos = sourceNeurons[sourceIdx]}
                {#if sourcePos}
                  {@const isPos = weight >= 0}
                  {@const absWeight = Math.abs(weight)}
                  {@const strokeWidth = Math.min(6, Math.max(1.5, absWeight * 2.6))}
                  {@const active = isConnectionActive(lIdx, targetIdx, sourceIdx)}
                  {@const selected = isConnectionSelected(lIdx, targetIdx, sourceIdx)}

                  <!-- Invisible wide stroke for easy clicking/tapping -->
                  <line
                    x1={sourcePos.x}
                    y1={sourcePos.y}
                    x2={targetPos.x}
                    y2={targetPos.y}
                    stroke="transparent"
                    stroke-width="16"
                    role="button"
                    tabindex="0"
                    aria-label={`Connection from ${sourcePos.label} to ${targetPos.label}, weight: ${weight}`}
                    class="cursor-pointer focus:outline-none"
                    onclick={() =>
                      networkExplorerStore.selectConnection(lIdx, targetIdx, sourceIdx)}
                    onkeydown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault()
                        networkExplorerStore.selectConnection(lIdx, targetIdx, sourceIdx)
                      }
                    }}
                  />

                  <!-- Visible connection wire -->
                  <line
                    x1={sourcePos.x}
                    y1={sourcePos.y}
                    x2={targetPos.x}
                    y2={targetPos.y}
                    stroke={selected
                      ? '#f59e0b'
                      : active
                        ? '#6366f1'
                        : isPos
                          ? '#3b82f6'
                          : '#e11d48'}
                    stroke-width={selected || active ? strokeWidth + 2 : strokeWidth}
                    stroke-dasharray={!isPos ? '4,3' : undefined}
                    stroke-linecap="round"
                    opacity={selected || active ? 1.0 : 0.65}
                    class="pointer-events-none transition-all duration-200"
                  />
                {/if}
              {/each}
            {/if}
          {/each}
        {/each}
      </g>

      <!-- 2. Layer Group Labels at top -->
      <g class="layer-labels" role="presentation">
        {#each layers as layer, lIdx (layer.id)}
          {@const neurons = neuronCoordinates[lIdx] ?? []}
          {@const x = neurons[0]?.x ?? PADDING_X}
          <text
            {x}
            y={24}
            text-anchor="middle"
            class="fill-slate-700 text-xs font-semibold tracking-wide"
          >
            {layer.label}
          </text>
          <text
            {x}
            y={40}
            text-anchor="middle"
            class="fill-slate-400 text-[10px] font-semibold tracking-wider uppercase"
          >
            {layer.type === 'input' ? 'Inputs' : `${layer.activation} act.`}
          </text>
        {/each}
      </g>

      <!-- 3. Neuron Nodes -->
      <g class="neurons" role="presentation">
        {#each neuronCoordinates as layerNeurons, lIdx (`layer-neurons-${lIdx}`)}
          {@const layer = layers[lIdx]}
          {#each layerNeurons as neuron, nIdx (`neuron-${lIdx}-${nIdx}`)}
            {@const isInput = layer?.type === 'input'}
            {@const isOutput = layer?.type === 'output'}
            {@const active = isNeuronActive(lIdx, nIdx)}
            {@const selected = isNeuronSelected(lIdx, nIdx)}

            <!-- Neuron Container Group -->
            <g
              transform={`translate(${neuron.x}, ${neuron.y})`}
              class="cursor-pointer focus:outline-none"
              tabindex="0"
              role="button"
              aria-label={`Neuron ${neuron.label}, activation output: ${neuron.activation.toFixed(3)}${neuron.bias !== null ? `, bias: ${neuron.bias}` : ''}`}
              onclick={() => networkExplorerStore.selectNeuron(lIdx, nIdx)}
              onkeydown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  networkExplorerStore.selectNeuron(lIdx, nIdx)
                }
              }}
            >
              <!-- Outer Pulse / Selection Ring -->
              {#if selected}
                <circle
                  r={NEURON_RADIUS + 7}
                  fill="none"
                  stroke="#f59e0b"
                  stroke-width="3"
                  stroke-dasharray="4,2"
                  filter="url(#selection-glow)"
                  class="animate-pulse"
                />
              {:else if active}
                <circle
                  r={NEURON_RADIUS + 6}
                  fill="none"
                  stroke="#6366f1"
                  stroke-width="3"
                  filter="url(#active-glow)"
                  class="animate-pulse"
                />
              {/if}

              <!-- Main Neuron Circle -->
              <circle
                r={NEURON_RADIUS}
                fill={isInput ? '#eff6ff' : isOutput ? '#ecfdf5' : '#ffffff'}
                stroke={selected
                  ? '#f59e0b'
                  : active
                    ? '#4f46e5'
                    : isInput
                      ? '#3b82f6'
                      : isOutput
                        ? '#059669'
                        : '#6366f1'}
                stroke-width={active || selected ? '3.5' : '2.5'}
                class="transition-all duration-150 hover:stroke-indigo-500"
              />

              <!-- Activation Output Value Display Inside Neuron -->
              <text
                x="0"
                y="3"
                text-anchor="middle"
                class={cn(
                  'pointer-events-none font-mono text-xs font-semibold select-none',
                  isInput ? 'fill-blue-900' : isOutput ? 'fill-emerald-900' : 'fill-slate-900'
                )}
              >
                {neuron.activation.toFixed(2)}
              </text>

              <!-- Neuron Label (e.g. x1, h1,1, y1) -->
              <text
                x="0"
                y={NEURON_RADIUS + 16}
                text-anchor="middle"
                class="pointer-events-none fill-slate-600 text-[11px] font-semibold select-none"
              >
                {neuron.label}
              </text>

              <!-- Bias Pill for Hidden/Output Neurons -->
              {#if neuron.bias !== null}
                <g transform="translate(0, -32)">
                  <rect
                    x="-20"
                    y="-8"
                    width="40"
                    height="16"
                    rx="8"
                    fill={neuron.bias >= 0 ? '#f0fdf4' : '#fff1f2'}
                    stroke={neuron.bias >= 0 ? '#86efac' : '#fecdd3'}
                    stroke-width="1"
                  />
                  <text
                    x="0"
                    y="3"
                    text-anchor="middle"
                    class={cn(
                      'pointer-events-none font-mono text-[9px] font-semibold select-none',
                      neuron.bias >= 0 ? 'fill-emerald-800' : 'fill-rose-800'
                    )}
                  >
                    b={neuron.bias >= 0 ? `+${neuron.bias}` : neuron.bias}
                  </text>
                </g>
              {/if}
            </g>
          {/each}
        {/each}
      </g>
    </svg>
  </div>
</div>
