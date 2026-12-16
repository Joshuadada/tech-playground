<script lang="ts">
  import { CheckCircle2, HelpCircle, RotateCcw, Sparkles, ArrowRight } from '@lucide/svelte'
  import { getGuidedModuleById } from '../../../data/guided-curriculum'
  import GuidedModuleShell from '../GuidedModuleShell.svelte'
  import Button from '../../../components/ui/Button.svelte'

  const module = getGuidedModuleById('module-0-intro-ai')

  interface MysteryPoint {
    id: string
    label: string
    x: number
    y: number
    trueClass: 'A' | 'B'
    explanation: string
  }

  const mysteryPoints: MysteryPoint[] = [
    {
      id: 'm1',
      label: 'Mystery Dot 1 (-1.8, -1.6)',
      x: 78,
      y: 162,
      trueClass: 'A',
      explanation:
        'Dot 1 sits firmly in the bottom-left Blue cluster (negative x₁ and x₂), so a classifier predicts Group A (Blue).',
    },
    {
      id: 'm2',
      label: 'Mystery Dot 2 (+2.1, +1.9)',
      x: 242,
      y: 44,
      trueClass: 'B',
      explanation:
        'Dot 2 sits in the top-right Orange cluster (positive x₁ and x₂), so a classifier predicts Group B (Orange).',
    },
    {
      id: 'm3',
      label: 'Mystery Dot 3 (-1.4, -0.9)',
      x: 100,
      y: 138,
      trueClass: 'A',
      explanation:
        'Even though Dot 3 is closer to the middle, it is still on the Blue side of the boundary, showing how models generalise to new locations!',
    },
  ]

  let guesses = $state<Record<string, 'A' | 'B'>>({})
  const answeredCount = $derived(Object.keys(guesses).length)

  function makeGuess(id: string, choice: 'A' | 'B') {
    guesses = { ...guesses, [id]: choice }
  }

  function resetChallenge() {
    guesses = {}
  }
</script>

<GuidedModuleShell {module}>
  {#snippet simulation()}
    <!-- Visual Infographic: Traditional Rules vs. Machine Learning -->
    <div class="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs sm:p-6">
      <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
        <div>
          <span class="text-[11px] font-bold tracking-wider text-blue-600 uppercase">
            Visual Comparison
          </span>
          <h3 class="mt-0.5 text-base font-bold text-slate-900">
            Traditional Programming vs. Machine Learning
          </h3>
        </div>
        <span class="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-600">
          Conceptual Diagram
        </span>
      </div>

      <div class="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
        <!-- Traditional Programming -->
        <div class="rounded-2xl border border-slate-200 bg-slate-50/80 p-4">
          <p class="text-xs font-bold tracking-wide text-slate-500 uppercase">
            1. Traditional Programming
          </p>
          <p class="mt-1 text-xs text-slate-600">
            A human writes exact step-by-step rules (e.g., <em>
              "if weight &gt; 150g and round → apple"
            </em>).
          </p>
          <div class="mt-3 flex flex-wrap items-center gap-2 text-xs font-semibold">
            <span class="rounded-lg bg-blue-100 px-2.5 py-1.5 text-blue-800">Data</span>
            <span class="text-slate-400">+</span>
            <span class="rounded-lg bg-slate-200 px-2.5 py-1.5 text-slate-800">Human Rules</span>
            <ArrowRight class="h-3.5 w-3.5 text-slate-400" />
            <span class="rounded-lg bg-emerald-100 px-2.5 py-1.5 text-emerald-800">Answers</span>
          </div>
        </div>

        <!-- Machine Learning -->
        <div class="rounded-2xl border border-purple-200 bg-purple-50/50 p-4">
          <p class="text-xs font-bold tracking-wide text-purple-700 uppercase">
            2. Supervised Machine Learning
          </p>
          <p class="mt-1 text-xs text-slate-700">
            We show labelled examples (data + answers), and the computer adjusts internal weights to
            discover the pattern!
          </p>
          <div class="mt-3 flex flex-wrap items-center gap-2 text-xs font-semibold">
            <span class="rounded-lg bg-blue-100 px-2.5 py-1.5 text-blue-800">Examples</span>
            <span class="text-slate-400">+</span>
            <span class="rounded-lg bg-orange-100 px-2.5 py-1.5 text-orange-800">Labels</span>
            <ArrowRight class="h-3.5 w-3.5 text-purple-500" />
            <span class="rounded-lg bg-purple-600 px-2.5 py-1.5 text-white">Learned Model</span>
          </div>
        </div>
      </div>

      <p
        class="mt-4 rounded-xl border border-blue-100 bg-blue-50/60 px-3.5 py-2.5 text-xs text-blue-900"
      >
        <strong>Note on what AI Playground runs:</strong> Everyday examples like sorting fruits or
        recognising cats and dogs help explain the concept. In our interactive labs, you will train
        real neural networks on <strong>2D numerical datasets</strong> so you can actually see every weight,
        gradient, and boundary!
      </p>
    </div>

    <!-- Interactive Challenge 1: Find the Pattern -->
    <div class="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs sm:p-6">
      <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
        <div class="flex items-center gap-2">
          <Sparkles class="h-4 w-4 text-orange-600" />
          <div>
            <h3 class="text-base font-bold text-slate-900">
              Mini-Challenge: Can You Spot the Pattern?
            </h3>
            <p class="text-xs text-slate-500">
              Predict which group each mystery dot belongs to based on the labelled examples.
            </p>
          </div>
        </div>

        {#if answeredCount > 0}
          <Button variant="ghost" size="sm" onclick={resetChallenge}>
            <RotateCcw class="h-3.5 w-3.5" />
            <span>Try Again</span>
          </Button>
        {/if}
      </div>

      <div class="mt-5 grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
        <!-- SVG Visual Plot -->
        <div class="lg:col-span-6">
          <svg
            viewBox="0 0 320 220"
            class="w-full rounded-xl border border-slate-200 bg-slate-50"
            role="img"
            aria-label="Scatter plot showing Group A blue dots in bottom-left, Group B orange dots in top-right, and three mystery dots"
          >
            <!-- Dashed Separation Boundary -->
            <line
              x1="40"
              y1="20"
              x2="280"
              y2="200"
              stroke="#94a3b8"
              stroke-width="1.5"
              stroke-dasharray="5 5"
            />
            <text x="200" y="168" font-size="10" fill="#64748b" font-weight="600">
              Decision Boundary
            </text>

            <!-- Group A (Blue) Examples -->
            <g fill="#2563eb" opacity="0.85">
              <circle cx="62" cy="145" r="5" />
              <circle cx="88" cy="180" r="5" />
              <circle cx="115" cy="166" r="5" />
              <circle cx="54" cy="176" r="5" />
              <circle cx="128" cy="188" r="5" />
              <circle cx="72" cy="128" r="5" />
            </g>

            <!-- Group B (Orange) Examples -->
            <g fill="#ea580c" opacity="0.85">
              <circle cx="212" cy="54" r="5" />
              <circle cx="258" cy="68" r="5" />
              <circle cx="232" cy="30" r="5" />
              <circle cx="272" cy="48" r="5" />
              <circle cx="196" cy="36" r="5" />
              <circle cx="244" cy="84" r="5" />
            </g>

            <!-- Mystery Dots -->
            {#each mysteryPoints as pt, idx (pt.id)}
              {@const guess = guesses[pt.id]}
              {@const isCorrect = guess === pt.trueClass}
              <g>
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r="11"
                  fill={guess ? (isCorrect ? '#dcfce7' : '#fee2e2') : '#ffffff'}
                  stroke={guess ? (isCorrect ? '#059669' : '#dc2626') : '#7c3aed'}
                  stroke-width="2.2"
                />
                <text
                  x={pt.x}
                  y={pt.y + 4}
                  text-anchor="middle"
                  font-size="10"
                  font-weight="800"
                  fill={guess ? (isCorrect ? '#047857' : '#b91c1c') : '#6d28d9'}
                >
                  {idx + 1}
                </text>
              </g>
            {/each}
          </svg>
        </div>

        <!-- Interactive Guessing Controls -->
        <div class="space-y-3 lg:col-span-6">
          {#each mysteryPoints as pt (pt.id)}
            {@const guess = guesses[pt.id]}
            {@const isCorrect = guess === pt.trueClass}
            <div class="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <span class="text-xs font-bold text-slate-900">{pt.label}</span>
                <div class="flex items-center gap-1.5">
                  <button
                    type="button"
                    onclick={() => makeGuess(pt.id, 'A')}
                    class="rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors {guess ===
                    'A'
                      ? 'border-blue-600 bg-blue-600 text-white'
                      : 'border-blue-200 bg-white text-blue-700 hover:bg-blue-50'}"
                  >
                    Group A (Blue)
                  </button>
                  <button
                    type="button"
                    onclick={() => makeGuess(pt.id, 'B')}
                    class="rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors {guess ===
                    'B'
                      ? 'border-orange-600 bg-orange-600 text-white'
                      : 'border-orange-200 bg-white text-orange-700 hover:bg-orange-50'}"
                  >
                    Group B (Orange)
                  </button>
                </div>
              </div>

              {#if guess}
                <div
                  class="mt-2.5 flex items-start gap-2 rounded-lg p-2.5 text-xs {isCorrect
                    ? 'bg-emerald-50 text-emerald-900'
                    : 'bg-amber-50 text-amber-900'}"
                >
                  {#if isCorrect}
                    <CheckCircle2 class="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  {:else}
                    <HelpCircle class="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                  {/if}
                  <p>
                    <strong>{isCorrect ? 'Nice observation!' : 'Good try, look closer:'}</strong>
                    {pt.explanation}
                  </p>
                </div>
              {/if}
            </div>
          {/each}
        </div>
      </div>
    </div>
  {/snippet}
</GuidedModuleShell>
