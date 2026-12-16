<script lang="ts">
  import { trainingLabStore } from './training-lab-state.svelte'
  import { X, Sliders } from '@lucide/svelte'

  interface Props {
    open: boolean
    onclose: () => void
  }

  let { open = false, onclose }: Props = $props()

  const initialState = $derived(trainingLabStore.initialState)
  const currentState = $derived(trainingLabStore.currentState)
  const currentEpoch = $derived(trainingLabStore.currentEpoch)
</script>

<svelte:window
  onkeydown={(e) => {
    if (open && e.key === 'Escape') onclose()
  }}
/>

{#if open}
  <div
    class="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-xs"
    role="dialog"
    aria-modal="true"
    aria-labelledby="param-diff-title"
  >
    <button
      type="button"
      aria-label="Close dialog backdrop"
      class="fixed inset-0 h-full w-full cursor-default"
      onclick={onclose}
    ></button>
    <div
      class="relative z-10 flex max-h-[85vh] w-full max-w-3xl flex-col rounded-3xl border border-slate-200 bg-white shadow-2xl"
    >
      <!-- Modal Header -->
      <div class="flex items-center justify-between border-b border-slate-100 p-5">
        <div class="flex items-center gap-3">
          <div
            class="flex h-10 w-10 items-center justify-center rounded-2xl bg-blue-100 text-blue-700"
          >
            <Sliders class="h-5 w-5" />
          </div>
          <div>
            <h3 id="param-diff-title" class="text-base font-semibold text-slate-800">
              Parameter Evolution & Gradient Updates
            </h3>
            <p class="text-xs text-slate-500">
              Inspect how weights and biases shifted from Epoch 0 to Epoch {currentEpoch}
            </p>
          </div>
        </div>

        <button
          type="button"
          onclick={onclose}
          aria-label="Close dialog"
          class="flex h-8 w-8 items-center justify-center rounded-xl border border-slate-200 text-slate-500 hover:bg-slate-100 hover:text-slate-800"
        >
          <X class="h-4 w-4" />
        </button>
      </div>

      <!-- Modal Body -->
      <div class="flex-1 space-y-6 overflow-y-auto p-6">
        <!-- Summary Info Box -->
        <div class="rounded-2xl border border-blue-100 bg-blue-50/60 p-4 text-xs text-blue-950">
          <p class="leading-relaxed font-medium">
            During backpropagation, the gradient of the loss with respect to each weight
            (&part;L/&part;w) dictates the step taken by gradient descent:
            <span class="font-mono font-semibold">
              w &larr; w - &eta; &middot; (&part;L/&part;w)
            </span>. Below is the full mathematical record of how each parameter shifted.
          </p>
        </div>

        <!-- Layers Parameter Tables -->
        {#each currentState.weights as layerWeights, l (l)}
          {@const layerBiases = currentState.biases[l] ?? []}
          {@const initLayerWeights = initialState.weights[l] ?? []}
          {@const initLayerBiases = initialState.biases[l] ?? []}
          {@const sourceLayer = currentState.layers[l]}
          {@const targetLayer = currentState.layers[l + 1]}

          <div class="space-y-3 rounded-2xl border border-slate-200 p-4">
            <div class="flex items-center justify-between border-b border-slate-100 pb-2">
              <span class="text-xs font-semibold text-slate-800">
                Layer {l + 1}: {sourceLayer?.label ?? `Layer ${l}`} &rarr; {targetLayer?.label ??
                  `Layer ${l + 1}`}
              </span>
              <span class="font-mono text-[11px] text-slate-500">
                {layerWeights.length} target neurons &times; {layerWeights[0]?.length ?? 0} inputs
              </span>
            </div>

            <!-- Weights & Biases Table -->
            <div class="overflow-x-auto">
              <table class="w-full text-left text-xs">
                <thead>
                  <tr class="border-b border-slate-100 text-slate-400">
                    <th class="py-2 font-medium">Parameter</th>
                    <th class="py-2 font-medium">Initial (Epoch 0)</th>
                    <th class="py-2 font-medium">Current (Epoch {currentEpoch})</th>
                    <th class="py-2 font-medium">&Delta; Shift</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-100 font-mono text-[11px]">
                  {#each layerWeights as row, j (j)}
                    <!-- Bias for neuron j -->
                    {@const bInit = initLayerBiases[j] ?? 0}
                    {@const bCurr = layerBiases[j] ?? 0}
                    {@const bDiff = bCurr - bInit}
                    <tr class="bg-slate-50/50">
                      <td class="py-1.5 font-sans font-semibold text-slate-700">
                        Bias b<sub>{j + 1}</sub>
                      </td>
                      <td class="py-1.5 text-slate-600">{bInit.toFixed(4)}</td>
                      <td class="py-1.5 font-semibold text-slate-900">{bCurr.toFixed(4)}</td>
                      <td
                        class="py-1.5 font-semibold {bDiff >= 0
                          ? 'text-emerald-600'
                          : 'text-rose-600'}"
                      >
                        {bDiff >= 0 ? '+' : ''}{bDiff.toFixed(4)}
                      </td>
                    </tr>

                    <!-- Weights feeding into neuron j -->
                    {#each row as wCurr, i (i)}
                      {@const wInit = initLayerWeights[j]?.[i] ?? 0}
                      {@const wDiff = wCurr - wInit}
                      <tr>
                        <td class="py-1.5 pl-4 text-slate-600">
                          Weight w<sub>{j + 1},{i + 1}</sub>
                        </td>
                        <td class="py-1.5 text-slate-500">{wInit.toFixed(4)}</td>
                        <td class="py-1.5 text-slate-800">{wCurr.toFixed(4)}</td>
                        <td
                          class="py-1.5 font-semibold {wDiff >= 0
                            ? 'text-emerald-600'
                            : 'text-rose-600'}"
                        >
                          {wDiff >= 0 ? '+' : ''}{wDiff.toFixed(4)}
                        </td>
                      </tr>
                    {/each}
                  {/each}
                </tbody>
              </table>
            </div>
          </div>
        {/each}
      </div>

      <!-- Modal Footer -->
      <div class="flex items-center justify-end border-t border-slate-100 p-4">
        <button
          type="button"
          onclick={onclose}
          class="rounded-xl bg-slate-900 px-5 py-2 text-xs font-semibold text-white hover:bg-slate-800"
        >
          Close Inspector
        </button>
      </div>
    </div>
  </div>
{/if}
