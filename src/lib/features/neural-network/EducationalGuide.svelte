<script lang="ts">
  import { BrainCircuit, CheckCircle2, ArrowRight, Trophy, RotateCcw } from '@lucide/svelte'
  import { networkExplorerStore } from './network-explorer-state.svelte'
  import Card from '../../components/ui/Card.svelte'
  import Badge from '../../components/ui/Badge.svelte'
  import Button from '../../components/ui/Button.svelte'

  interface Props {
    mode?: 'guide' | 'challenge'
  }

  const { mode = 'guide' }: Props = $props()

  // Interactive challenge state
  let challengeInput1 = $state(1.0)
  let challengeInput2 = $state(0.5)
  let challengeWeight1 = $state(0.4)
  let challengeWeight2 = $state(0.2)
  let challengeBias = $state(-0.1)

  // Target: Output >= 0.85 using Sigmoid
  const challengeZ = $derived(
    challengeInput1 * challengeWeight1 + challengeInput2 * challengeWeight2 + challengeBias
  )
  const challengeA = $derived(1 / (1 + Math.exp(-challengeZ)))
  const isChallengeSolved = $derived(challengeA >= 0.85)

  function loadWorkedExampleIntoCanvas() {
    networkExplorerStore.loadPreset('single-neuron')
    networkExplorerStore.activeTab = 'visual'
  }
</script>

<div class="space-y-6">
  {#if mode === 'guide'}
    <!-- 1. Introduction to Neural Networks -->
    <Card
      padding="md"
      class="border-indigo-100 bg-gradient-to-br from-white via-indigo-50/20 to-blue-50/30"
    >
      <div class="flex items-start gap-4">
        <div
          class="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-indigo-600 text-white shadow-sm"
        >
          <BrainCircuit class="h-6 w-6" />
        </div>
        <div class="space-y-2">
          <div class="flex items-center gap-2">
            <Badge variant="info">Concept Guide</Badge>
            <span class="text-xs font-semibold text-slate-500">Beginner-Friendly Walkthrough</span>
          </div>
          <h3 class="text-lg font-semibold text-slate-900">
            How Artificial Neural Networks Actually Think
          </h3>
          <p class="max-w-3xl text-sm leading-relaxed text-slate-600">
            An artificial neural network is a mathematical model inspired by biological brain
            neurons. Instead of writing fixed rules for every problem, a neural network processes
            incoming numbers through layers of connected nodes, weighting important signals and
            ignoring irrelevant noise.
          </p>
        </div>
      </div>
    </Card>

    <!-- 2. The Core Building Blocks (Interactive Cards) -->
    <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <!-- Inputs -->
      <Card padding="sm" class="border-blue-100">
        <span class="text-xs font-semibold tracking-wider text-blue-700 uppercase">
          1. Inputs (x)
        </span>
        <h4 class="mt-1 text-sm font-semibold text-slate-900">Raw Data Features</h4>
        <p class="mt-1 text-xs leading-relaxed text-slate-500">
          Measurements feeding into the network (e.g. house square footage, exam hours, image pixel
          values).
        </p>
      </Card>

      <!-- Weights -->
      <Card padding="sm" class="border-indigo-100">
        <span class="text-xs font-semibold tracking-wider text-indigo-700 uppercase">
          2. Weights (w)
        </span>
        <h4 class="mt-1 text-sm font-semibold text-slate-900">Connection Strength</h4>
        <p class="mt-1 text-xs leading-relaxed text-slate-500">
          Positive weights strengthen signals; negative weights inhibit them. They act as volume
          knobs on incoming information.
        </p>
      </Card>

      <!-- Biases -->
      <Card padding="sm" class="border-amber-100">
        <span class="text-xs font-semibold tracking-wider text-amber-700 uppercase">
          3. Bias (b)
        </span>
        <h4 class="mt-1 text-sm font-semibold text-slate-900">Activation Threshold</h4>
        <p class="mt-1 text-xs leading-relaxed text-slate-500">
          A baseline preference added to the sum, controlling how easily the neuron fires even when
          inputs are zero.
        </p>
      </Card>

      <!-- Activation -->
      <Card padding="sm" class="border-emerald-100">
        <span class="text-xs font-semibold tracking-wider text-emerald-700 uppercase">
          4. Activation (a)
        </span>
        <h4 class="mt-1 text-sm font-semibold text-slate-900">Non-Linearity</h4>
        <p class="mt-1 text-xs leading-relaxed text-slate-500">
          Functions like ReLU or Sigmoid that transform raw sums into meaningful decisions or
          bounded probabilities.
        </p>
      </Card>
    </div>

    <!-- 3. Worked Example: Single Artificial Neuron Step-by-Step -->
    <Card padding="lg" class="border-slate-200">
      <div
        class="mb-4 flex flex-col gap-4 border-b border-slate-100 pb-4 sm:flex-row sm:items-center sm:justify-between"
      >
        <div>
          <div class="flex items-center gap-2">
            <Badge variant="default">Worked Example</Badge>
            <span class="text-xs font-semibold text-slate-700">
              The Anatomy of a Single Calculation
            </span>
          </div>
          <p class="mt-1 text-xs text-slate-500">
            Walk through the exact math executed behind the scenes.
          </p>
        </div>

        <Button variant="secondary" size="sm" onclick={loadWorkedExampleIntoCanvas}>
          <span>Load into Explorer Canvas</span>
          <ArrowRight class="h-4 w-4" />
        </Button>
      </div>

      <div class="space-y-4 text-xs">
        <!-- Step 1 -->
        <div class="flex items-start gap-3">
          <span
            class="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-100 font-semibold text-blue-800"
          >
            1
          </span>
          <div>
            <strong class="text-slate-900">Given Inputs and Parameters:</strong>
            <div class="mt-1.5 flex flex-wrap gap-2 font-mono text-[11px]">
              <span class="rounded bg-slate-100 px-2 py-0.5">Input x₁ = 1.0</span>
              <span class="rounded bg-slate-100 px-2 py-0.5">Input x₂ = 0.5</span>
              <span class="rounded bg-blue-50 px-2 py-0.5 text-blue-800">Weight w₁ = 0.8</span>
              <span class="rounded bg-rose-50 px-2 py-0.5 text-rose-800">Weight w₂ = -0.6</span>
              <span class="rounded bg-amber-50 px-2 py-0.5 text-amber-900">Bias b = 0.2</span>
            </div>
          </div>
        </div>

        <!-- Step 2 -->
        <div class="flex items-start gap-3">
          <span
            class="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-100 font-semibold text-blue-800"
          >
            2
          </span>
          <div>
            <strong class="text-slate-900">Calculate the Weighted Sum (z):</strong>
            <p class="mt-0.5 text-slate-600">
              Multiply each input by its weight, then add the bias:
            </p>
            <div
              class="mt-1.5 rounded-xl border border-slate-200/80 bg-slate-50 p-2.5 font-mono text-slate-800"
            >
              z = (x₁ · w₁) + (x₂ · w₂) + b<br />
              z = (1.0 · 0.8) + (0.5 · -0.6) + 0.2<br />
              z = 0.80 - 0.30 + 0.20 = <strong class="text-indigo-700">0.70</strong>
            </div>
          </div>
        </div>

        <!-- Step 3 -->
        <div class="flex items-start gap-3">
          <span
            class="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-100 font-semibold text-blue-800"
          >
            3
          </span>
          <div>
            <strong class="text-slate-900">Apply Activation Function (Sigmoid):</strong>
            <p class="mt-0.5 text-slate-600">
              Squash z into the range [0, 1] using the logistic function:
            </p>
            <div
              class="mt-1.5 rounded-xl border border-slate-200/80 bg-slate-50 p-2.5 font-mono text-slate-800"
            >
              a = 1 / (1 + e^(-z))<br />
              a = 1 / (1 + e^(-0.70))<br />
              a = 1 / (1 + 0.4966) = <strong class="text-emerald-700">0.6682</strong>
            </div>
          </div>
        </div>
      </div>
    </Card>
  {/if}

  <!-- 4. Interactive Learning Challenge -->
  <Card
    padding="lg"
    class="border-emerald-200 bg-gradient-to-br from-emerald-50/40 via-white to-teal-50/30"
  >
    <div class="flex items-start justify-between gap-4">
      <div>
        <div class="flex items-center gap-2">
          <Badge variant="success">
            <Trophy class="h-3 w-3" />
            Interactive Mini-Challenge
          </Badge>
          <h4 class="text-base font-semibold text-slate-900">The Target Output Gatekeeper</h4>
        </div>
        <p class="mt-1 max-w-xl text-xs leading-relaxed text-slate-600">
          <strong>Mission:</strong> Tune the weights and bias so the neuron fires with an activation
          output of <strong>at least 0.85</strong> (85% certainty) using the Sigmoid activation!
        </p>
      </div>

      {#if isChallengeSolved}
        <Badge
          variant="success"
          size="md"
          class="animate-bounce bg-emerald-100 px-3 py-1 text-xs text-emerald-800"
        >
          <CheckCircle2 class="h-4 w-4" />
          Challenge Solved!
        </Badge>
      {/if}
    </div>

    <!-- Interactive Tuning Controls -->
    <div
      class="mt-5 grid grid-cols-1 gap-4 rounded-2xl border border-emerald-100 bg-white p-4 shadow-2xs sm:grid-cols-3"
    >
      <div>
        <label for="ch-weight-1" class="mb-1 block text-xs font-semibold text-slate-600">
          Weight 1 (w₁):
        </label>
        <div class="flex items-center gap-2">
          <input
            id="ch-weight-1"
            type="range"
            min="-2.0"
            max="3.0"
            step="0.1"
            bind:value={challengeWeight1}
            class="h-1.5 w-full accent-indigo-600"
          />
          <span class="w-10 font-mono text-xs font-semibold text-slate-800">
            {challengeWeight1.toFixed(1)}
          </span>
        </div>
      </div>

      <div>
        <label for="ch-weight-2" class="mb-1 block text-xs font-semibold text-slate-600">
          Weight 2 (w₂):
        </label>
        <div class="flex items-center gap-2">
          <input
            id="ch-weight-2"
            type="range"
            min="-2.0"
            max="3.0"
            step="0.1"
            bind:value={challengeWeight2}
            class="h-1.5 w-full accent-indigo-600"
          />
          <span class="w-10 font-mono text-xs font-semibold text-slate-800">
            {challengeWeight2.toFixed(1)}
          </span>
        </div>
      </div>

      <div>
        <label for="ch-bias" class="mb-1 block text-xs font-semibold text-slate-600">
          Bias (b):
        </label>
        <div class="flex items-center gap-2">
          <input
            id="ch-bias"
            type="range"
            min="-2.0"
            max="2.0"
            step="0.1"
            bind:value={challengeBias}
            class="h-1.5 w-full accent-amber-600"
          />
          <span class="w-10 font-mono text-xs font-semibold text-slate-800">
            {challengeBias.toFixed(1)}
          </span>
        </div>
      </div>
    </div>

    <!-- Live Result Meter -->
    <div class="mt-4 flex flex-wrap items-center justify-between gap-3 pt-2">
      <div class="flex items-center gap-3 text-xs">
        <span class="font-mono font-semibold text-slate-600">z = {challengeZ.toFixed(3)}</span>
        <span class="text-slate-300">→</span>
        <span class="font-semibold text-slate-700">Activation Output:</span>
        <span
          class="font-mono text-base font-bold {isChallengeSolved
            ? 'text-emerald-600'
            : 'text-slate-800'}"
        >
          {challengeA.toFixed(4)}
        </span>
        <span class="font-sans text-slate-400">(Target: &ge; 0.8500)</span>
      </div>

      <Button
        variant="ghost"
        size="sm"
        onclick={() => {
          challengeWeight1 = 0.4
          challengeWeight2 = 0.2
          challengeBias = -0.1
        }}
        class="text-xs text-slate-500"
      >
        <RotateCcw class="h-3.5 w-3.5" />
        <span>Reset Challenge</span>
      </Button>
    </div>
  </Card>
</div>
