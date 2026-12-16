<script lang="ts">
  import {
    X,
    Compass,
    Code2,
    BrainCircuit,
    Database,
    CheckCircle2,
    ArrowRight,
    ArrowLeft,
  } from '@lucide/svelte'
  import { progressStore } from '../../stores/progress.svelte'
  import { navigationStore } from '../../stores/navigation.svelte'
  import Button from '../ui/Button.svelte'
  import MascotPip, { type MascotMood } from '../illustrations/MascotPip.svelte'

  const isOpen = $derived(progressStore.isOnboardingOpen)
  let stepIndex = $state(0)

  const steps: Array<{
    title: string
    badge: string
    mood: MascotMood
    icon: typeof Compass
    accentBg: string
    description: string
    tip: string
  }> = [
    {
      title: 'Welcome to Tech Playground!',
      badge: 'Step 1 of 4 • Orientation',
      mood: 'welcoming',
      icon: Compass,
      accentBg: 'bg-blue-50 text-blue-700 border-blue-200',
      description:
        'Learn technology by seeing how it works, experimenting with real simulations, and building practical projects—from Programming and AI to Data Science and Cybersecurity.',
      tip: 'Use "Explore" to browse domains, "Learn" for guided lessons, and "Playground" to experiment freely.',
    },
    {
      title: 'Programming & Problem Solving',
      badge: 'Step 2 of 4 • Programming (Teal)',
      mood: 'curious',
      icon: Code2,
      accentBg: 'bg-teal-50 text-teal-700 border-teal-200',
      description:
        'Watch how computers follow step-by-step instructions. Trace live variables, test if/else decisions, and step through loops before writing real JavaScript.',
      tip: 'You do not need prior coding experience to begin Programming Foundations.',
    },
    {
      title: 'Artificial Intelligence & Machine Learning',
      badge: 'Step 3 of 4 • AI & ML (Purple)',
      mood: 'explaining',
      icon: BrainCircuit,
      accentBg: 'bg-purple-50 text-purple-700 border-purple-200',
      description:
        'Inspect artificial neurons, train real neural networks with gradient descent, and assemble visual Blockly AI pipelines—all right in your browser.',
      tip: 'AI Foundations has a visual entry point so you can explore it anytime, even before coding.',
    },
    {
      title: 'Data Science, Cyber Safety & Projects',
      badge: 'Step 4 of 4 • Build & Defend',
      mood: 'celebrating',
      icon: Database,
      accentBg: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      description:
        'Query interactive tables with SQL, practise defensive cybersecurity (password entropy, phishing detection, ciphers), and apply your skills in guided projects.',
      tip: 'Your progress is saved privately in this browser—no account required.',
    },
  ]

  const currentStep = $derived(steps[stepIndex] ?? steps[0]!)

  function handleClose() {
    stepIndex = 0
    progressStore.completeOnboarding()
  }

  function handleStartProgramming() {
    stepIndex = 0
    progressStore.completeOnboarding()
    navigationStore.navigateToDomainLesson('programming', 'prog-1-algorithms')
  }

  function handleStartAI() {
    stepIndex = 0
    progressStore.completeOnboarding()
    navigationStore.navigateToModule('module-0-intro-ai')
  }

  function handleKeyDown(e: KeyboardEvent) {
    if (isOpen && e.key === 'Escape') {
      handleClose()
    }
  }
</script>

<svelte:window onkeydown={handleKeyDown} />

{#if isOpen}
  <div
    class="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs"
    role="dialog"
    aria-modal="true"
    aria-labelledby="onboarding-title"
  >
    <div
      class="relative w-full max-w-lg overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl"
    >
      <!-- Top Bar -->
      <div class="flex items-center justify-between border-b border-slate-100 px-6 py-4">
        <span
          class="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold {currentStep.accentBg}"
        >
          {currentStep.badge}
        </span>
        <button
          type="button"
          onclick={handleClose}
          aria-label="Skip orientation tour"
          class="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
        >
          <X class="h-4 w-4" />
        </button>
      </div>

      <!-- Content -->
      <div class="space-y-4 px-6 py-6">
        <div class="flex flex-col items-center gap-4 sm:flex-row sm:items-start">
          <div class="shrink-0">
            <MascotPip mood={currentStep.mood} size="md" label={`Pip ${currentStep.mood}`} />
          </div>
          <div class="space-y-1.5 text-center sm:text-left">
            <h2 id="onboarding-title" class="text-xl font-bold text-slate-900">
              {currentStep.title}
            </h2>
            <p class="text-sm leading-relaxed text-slate-600">
              {currentStep.description}
            </p>
          </div>
        </div>

        <div
          class="rounded-xl border border-slate-200/80 bg-slate-50 px-4 py-3 text-xs text-slate-700"
        >
          <strong class="font-semibold text-slate-900">Tip:</strong>
          {currentStep.tip}
        </div>

        <!-- Step Dots -->
        <div class="flex items-center justify-center gap-2 pt-2" aria-label="Tour progress">
          {#each steps as _, idx (idx)}
            <button
              type="button"
              onclick={() => (stepIndex = idx)}
              aria-label={`Go to tour step ${idx + 1}`}
              class="h-2 rounded-full transition-all {idx === stepIndex
                ? 'w-7 bg-blue-600'
                : 'w-2 bg-slate-200 hover:bg-slate-300'}"
            ></button>
          {/each}
        </div>
      </div>

      <!-- Footer Controls -->
      <div
        class="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 bg-slate-50/70 px-6 py-4"
      >
        <button
          type="button"
          onclick={handleClose}
          class="text-xs font-medium text-slate-500 transition-colors hover:text-slate-800"
        >
          Skip for now
        </button>

        <div class="flex items-center gap-2">
          {#if stepIndex > 0}
            <Button variant="outline" size="sm" onclick={() => (stepIndex -= 1)}>
              <ArrowLeft class="h-3.5 w-3.5" />
              <span>Back</span>
            </Button>
          {/if}

          {#if stepIndex < steps.length - 1}
            <Button variant="primary" size="sm" onclick={() => (stepIndex += 1)}>
              <span>Next</span>
              <ArrowRight class="h-3.5 w-3.5" />
            </Button>
          {:else}
            <Button variant="outline" size="sm" onclick={handleStartAI}>
              <span>Start AI Track</span>
            </Button>
            <Button variant="primary" size="sm" onclick={handleStartProgramming}>
              <CheckCircle2 class="h-4 w-4" />
              <span>Start Programming</span>
            </Button>
          {/if}
        </div>
      </div>
    </div>
  </div>
{/if}
