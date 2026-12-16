<script lang="ts">
  import {
    Play,
    Pause,
    SkipForward,
    RotateCcw,
    Sparkles,
    Gauge,
    CheckCircle2,
    Calculator,
  } from '@lucide/svelte'
  import { networkExplorerStore, type PlaybackSpeed } from './network-explorer-state.svelte'
  import Button from '../../components/ui/Button.svelte'
  import Badge from '../../components/ui/Badge.svelte'
  import Card from '../../components/ui/Card.svelte'

  const isPlaying = $derived(networkExplorerStore.isPlaying)
  const currentStep = $derived(networkExplorerStore.currentStep)
  const totalSteps = $derived(networkExplorerStore.forwardPass.steps.length)
  const activeStepIndex = $derived(networkExplorerStore.activeStepIndex)
  const finalPrediction = $derived(networkExplorerStore.forwardPass.finalPrediction)
  const playbackSpeed = $derived(networkExplorerStore.playbackSpeed)
</script>

<Card
  padding="md"
  class="border-indigo-100 bg-gradient-to-r from-slate-50 via-white to-indigo-50/30"
>
  <div class="flex flex-col gap-4">
    <!-- Playback Control Bar -->
    <div class="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
      <!-- Left: Step Progress & Status -->
      <div class="flex items-center gap-2.5">
        <div
          class="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-xs"
        >
          <Calculator class="h-4 w-4" />
        </div>
        <div>
          <div class="flex items-center gap-2">
            <span class="text-xs font-semibold tracking-wider text-slate-500 uppercase">
              Forward Propagation Tracer
            </span>
            {#if isPlaying}
              <Badge variant="info" class="animate-pulse">Simulating...</Badge>
            {:else if activeStepIndex >= 0}
              <Badge variant="warning">Step-by-Step Paused</Badge>
            {:else}
              <Badge variant="success">Complete Output</Badge>
            {/if}
          </div>
          <p class="text-xs font-medium text-slate-600">
            {#if activeStepIndex >= 0}
              Computing calculation {activeStepIndex + 1} of {totalSteps}
            {:else}
              All layer activations calculated in real time.
            {/if}
          </p>
        </div>
      </div>

      <!-- Center & Right: Player Buttons -->
      <div class="flex flex-wrap items-center gap-2">
        {#if isPlaying}
          <Button
            variant="secondary"
            size="sm"
            onclick={() => networkExplorerStore.pause()}
            ariaLabel="Pause simulation"
          >
            <Pause class="h-4 w-4" />
            <span>Pause</span>
          </Button>
        {:else}
          <Button
            variant="primary"
            size="sm"
            onclick={() => networkExplorerStore.play()}
            ariaLabel={activeStepIndex >= 0 ? 'Resume simulation' : 'Run simulation'}
          >
            <Play class="h-4 w-4" />
            <span>{activeStepIndex >= 0 ? 'Resume' : 'Run Simulation'}</span>
          </Button>
        {/if}

        <Button
          variant="outline"
          size="sm"
          onclick={() => networkExplorerStore.stepForward()}
          ariaLabel="Step forward one neuron calculation"
        >
          <SkipForward class="h-4 w-4" />
          <span>Step</span>
        </Button>

        <Button
          variant="ghost"
          size="sm"
          onclick={() => networkExplorerStore.resetPlayback()}
          ariaLabel="Reset simulation view"
        >
          <RotateCcw class="h-3.5 w-3.5" />
          <span>Reset</span>
        </Button>

        <!-- Speed Selector -->
        <div
          class="flex items-center gap-1 rounded-xl border border-slate-200 bg-white p-1 text-xs font-medium"
        >
          <Gauge class="ml-1.5 h-3.5 w-3.5 text-slate-400" />
          {#each ['slow', 'normal', 'fast'] as speed (speed)}
            <button
              type="button"
              class="rounded-lg px-2 py-0.5 capitalize transition-colors {playbackSpeed === speed
                ? 'bg-indigo-100 font-semibold text-indigo-700'
                : 'text-slate-500 hover:text-slate-900'}"
              onclick={() => networkExplorerStore.setPlaybackSpeed(speed as PlaybackSpeed)}
            >
              {speed}
            </button>
          {/each}
        </div>
      </div>
    </div>

    <!-- Active Step Math Callout (Educational Breakdown) -->
    {#if currentStep}
      <div class="rounded-2xl border border-indigo-200 bg-indigo-50/70 p-4 transition-all">
        <div class="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div class="flex items-center gap-2">
            <Badge variant="info">
              {currentStep.layerLabel} • Neuron {currentStep.neuronLabel}
            </Badge>
            <span class="text-xs font-semibold text-indigo-900">
              Activation: {currentStep.activationFunction.toUpperCase()}
            </span>
          </div>
          <span class="font-mono text-xs font-semibold text-indigo-950">
            Step {currentStep.stepIndex + 1} / {totalSteps}
          </span>
        </div>

        <!-- Formula visualization -->
        <div class="mt-3 space-y-2 text-xs">
          <!-- Step 1: Weighted Sum Equation -->
          <div class="rounded-xl bg-white/90 p-3 font-mono text-slate-800 shadow-2xs">
            <span class="mb-1 block font-sans text-[11px] font-semibold text-slate-400 uppercase">
              1. Weighted Sum: z = Σ(w · x) + b
            </span>
            <div class="flex flex-wrap items-center gap-1.5 leading-relaxed">
              <span>z = </span>
              {#each currentStep.productTerms as term, i (i)}
                <span class="rounded bg-slate-100 px-1 py-0.5">
                  ({term.input.toFixed(2)} × {term.weight.toFixed(2)})
                </span>
                {#if i < currentStep.productTerms.length - 1}
                  <span class="text-slate-400">+</span>
                {/if}
              {/each}
              <span class="text-slate-400">+</span>
              <span class="rounded bg-amber-50 px-1 py-0.5 font-semibold text-amber-900">
                bias({currentStep.bias.toFixed(2)})
              </span>
              <span class="font-semibold text-indigo-700">
                = {currentStep.weightedSum.toFixed(4)}
              </span>
            </div>
          </div>

          <!-- Step 2: Activation Function Application -->
          <div class="rounded-xl bg-white/90 p-3 font-mono text-slate-800 shadow-2xs">
            <span class="mb-1 block font-sans text-[11px] font-semibold text-slate-400 uppercase">
              2. Activation Function: a = {currentStep.activationFunction.toUpperCase()}(z)
            </span>
            <div class="flex items-center gap-2">
              <span>
                a = {currentStep.activationFunction}({currentStep.weightedSum.toFixed(4)}) =
              </span>
              <span
                class="rounded-md bg-emerald-50 px-2 py-0.5 text-sm font-semibold text-emerald-700"
              >
                {currentStep.activationOutput.toFixed(4)}
              </span>
            </div>
          </div>
        </div>
      </div>
    {:else}
      <!-- Complete Network Output Summary -->
      <div
        class="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-3.5"
      >
        <div class="flex items-center gap-2 text-xs font-medium text-slate-600">
          <CheckCircle2 class="h-4 w-4 text-emerald-600" />
          <span>Final Network Prediction:</span>
          <div class="flex items-center gap-1.5">
            {#each finalPrediction as val, idx (idx)}
              <span
                class="rounded-lg border border-emerald-200 bg-emerald-50 px-2 py-1 font-mono text-xs font-semibold text-emerald-800"
              >
                y{idx + 1} = {val.toFixed(4)}
              </span>
            {/each}
          </div>
        </div>

        <div class="flex items-center gap-1.5 text-xs text-slate-400">
          <Sparkles class="h-3.5 w-3.5 text-indigo-500" />
          <span>Hit "Run Simulation" or "Step" to see signal propagation</span>
        </div>
      </div>
    {/if}
  </div>
</Card>
