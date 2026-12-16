<script lang="ts">
  import {
    X,
    CheckCircle2,
    ArrowRight,
    ArrowLeft,
    Compass,
    FlaskConical,
    FolderKanban,
    Award,
    Sparkles,
  } from '@lucide/svelte'
  import { progressStore } from '../../stores/progress.svelte'
  import { navigationStore } from '../../stores/navigation.svelte'
  import { ACTIVE_DOMAINS } from '../../domains/registry'
  import { getGuideByDomain } from '../../features/characters/character-registry'
  import { narrationService } from '../../features/voice/narration.svelte'
  import { audioManager } from '../../features/audio/audio-manager.svelte'
  import type { ActiveDomainId } from '../../types/domain'
  import Button from '../ui/Button.svelte'
  import MascotPip, { type MascotMood } from '../illustrations/MascotPip.svelte'
  import ProgressiveDialogue from '../../features/voice/ProgressiveDialogue.svelte'

  const isOpen = $derived(progressStore.isOnboardingOpen)
  let stepIndex = $state(0)
  let selectedDomainId = $state<ActiveDomainId>('programming')
  let miniAnswer = $state<'sequence' | 'random' | null>(null)
  let isPipSpeaking = $state(false)

  const selectedGuide = $derived(getGuideByDomain(selectedDomainId))

  interface OnboardingScene {
    id: string
    badge: string
    title: string
    mood: MascotMood
    segments: string[]
  }

  const scenes: OnboardingScene[] = [
    {
      id: 'welcome-pip',
      badge: 'Scene 1 of 4 • Meet Pip',
      title: 'Welcome to Tech Playground!',
      mood: 'welcoming',
      segments: [
        'Hey there! Welcome to Tech Playground!',
        "I'm Pip, and I'll be your companion on this technology adventure.",
        'Together, we will explore how code, AI, data, and cybersecurity really work, by experimenting and building real things.',
        "You don't need to know everything already. I'll be right here whenever you want a hint or encouragement!",
      ],
    },
    {
      id: 'explore-worlds',
      badge: 'Scene 2 of 4 • Technology Worlds',
      title: 'Pick a World You Are Curious About',
      mood: 'curious',
      segments: [
        'Tech Playground is made of connected technology worlds, each led by its own anime guide.',
        'Tap any world below to meet its guide and see what you can discover!',
      ],
    },
    {
      id: 'how-it-works',
      badge: 'Scene 3 of 4 • Learn by Doing',
      title: 'See It, Experiment, Build & Level Up',
      mood: 'explaining',
      segments: [
        'Every world blends interactive scenes, live laboratories, practical projects, and real milestones.',
        'Try this tiny warm-up question below before we launch!',
      ],
    },
    {
      id: 'ready-launch',
      badge: 'Scene 4 of 4 • Ready to Explore',
      title: 'Your Adventure Is Ready!',
      mood: 'celebrating',
      segments: [
        'Awesome, you are all set to explore at your own pace!',
        'I will stay right in the bottom-right corner whenever you need a hint, explanation, or next step.',
      ],
    },
  ]

  const currentScene = $derived(scenes[stepIndex] ?? scenes[0]!)
  const activePipMood = $derived<MascotMood>(
    isPipSpeaking ? 'explaining' : currentScene.mood
  )

  function handleClose(): void {
    narrationService.stop()
    stepIndex = 0
    progressStore.completeOnboarding()
  }

  function handleNext(): void {
    audioManager.playSfx('transition')
    stepIndex = Math.min(scenes.length - 1, stepIndex + 1)
  }

  function handleBack(): void {
    audioManager.playSfx('click')
    stepIndex = Math.max(0, stepIndex - 1)
  }

  function handleSelectDomain(domainId: ActiveDomainId): void {
    selectedDomainId = domainId
    audioManager.playSfx('click')
  }

  function handleMiniAnswer(choice: 'sequence' | 'random'): void {
    miniAnswer = choice
    audioManager.playSfx(choice === 'sequence' ? 'correct' : 'incorrect')
  }

  function handleStartProgramming(): void {
    narrationService.stop()
    audioManager.playSfx('celebrate')
    stepIndex = 0
    progressStore.completeOnboarding()
    navigationStore.navigateToDomainLesson('programming', 'prog-1-algorithms')
  }

  function handleStartAI(): void {
    narrationService.stop()
    audioManager.playSfx('celebrate')
    stepIndex = 0
    progressStore.completeOnboarding()
    navigationStore.navigateToModule('module-0-intro-ai')
  }

  function handleKeyDown(e: KeyboardEvent): void {
    if (isOpen && e.key === 'Escape') {
      handleClose()
    }
  }
</script>

<svelte:window onkeydown={handleKeyDown} />

{#if isOpen}
  <div
    class="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm"
    role="dialog"
    aria-modal="true"
    aria-labelledby="onboarding-title"
  >
    <div
      class="relative max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-slate-700/80 bg-slate-950 text-white shadow-2xl"
    >
      <div class="bg-navy-grid pointer-events-none absolute inset-0 opacity-35"></div>

      <!-- Top Bar -->
      <div
        class="relative flex items-center justify-between border-b border-slate-800 px-6 py-4"
      >
        <span
          class="inline-flex items-center gap-1.5 rounded-full bg-cyan-500/15 px-3 py-1 text-xs font-bold text-cyan-200 ring-1 ring-cyan-400/30"
        >
          <Sparkles class="h-3 w-3" />
          {currentScene.badge}
        </span>
        <button
          type="button"
          onclick={handleClose}
          aria-label="Skip orientation tour"
          class="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-800 hover:text-white"
        >
          <X class="h-4 w-4" />
        </button>
      </div>

      <!-- Scene Content -->
      <div class="relative space-y-5 px-6 py-6">
        <div class="flex flex-col items-center gap-4 sm:flex-row sm:items-start">
          <div class="animate-gentle-float shrink-0">
            <MascotPip mood={activePipMood} size="md" label={`Pip ${activePipMood}`} />
          </div>
          <div class="min-w-0 flex-1 space-y-2.5 text-center sm:text-left">
            <h2 id="onboarding-title" class="text-xl font-extrabold tracking-tight text-white">
              {currentScene.title}
            </h2>
            <ProgressiveDialogue
              segments={currentScene.segments}
              characterId="pip"
              speakerName="Pip"
              autoSpeak={stepIndex === 0}
              dark={true}
              onSpeakingChange={(speaking) => (isPipSpeaking = speaking)}
            />
          </div>
        </div>

        <!-- Scene 2 Interactive World Picker -->
        {#if stepIndex === 1}
          <div class="space-y-3">
            <div class="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {#each ACTIVE_DOMAINS as dom (dom.id)}
                {@const isPicked = selectedDomainId === dom.id}
                <button
                  type="button"
                  onclick={() => handleSelectDomain(dom.id as ActiveDomainId)}
                  class="rounded-xl border px-3 py-2 text-xs font-bold transition-all {isPicked
                    ? 'border-cyan-400 bg-cyan-500/20 text-white shadow-sm'
                    : 'border-slate-800 bg-slate-900/80 text-slate-300 hover:border-slate-700 hover:text-white'}"
                >
                  {dom.shortName}
                </button>
              {/each}
            </div>

            <div
              class="flex items-center gap-3.5 rounded-2xl border border-slate-800 bg-slate-900/80 p-3.5"
            >
              {#if selectedGuide.portraitPath}
                <img
                  src={selectedGuide.portraitPath}
                  alt={`${selectedGuide.codename} - ${selectedGuide.worldName}`}
                  class="h-14 w-14 shrink-0 rounded-xl border border-cyan-400/30 object-cover"
                />
              {/if}
              <div class="min-w-0 flex-1">
                <p class="text-xs font-extrabold text-cyan-300">
                  {selectedGuide.codename} • {selectedGuide.worldName}
                </p>
                <p class="mt-0.5 text-xs leading-relaxed text-slate-200">
                  “{selectedGuide.welcomeLine}”
                </p>
              </div>
            </div>
            <p class="text-[11px] text-slate-400">
              More worlds like Web Development & Robotics are on the roadmap and clearly marked as
              Coming Later.
            </p>
          </div>
        {/if}

        <!-- Scene 3 Platform Features + Tiny Discovery Warm-Up -->
        {#if stepIndex === 2}
          <div class="grid grid-cols-2 gap-2.5 text-xs">
            <div class="rounded-xl border border-slate-800 bg-slate-900/70 p-3">
              <Compass class="mb-1 h-4 w-4 text-cyan-400" />
              <p class="font-bold text-white">Technology Worlds</p>
              <p class="mt-0.5 text-[11px] text-slate-400">Visual roadmaps & guided scenes</p>
            </div>
            <div class="rounded-xl border border-slate-800 bg-slate-900/70 p-3">
              <FlaskConical class="mb-1 h-4 w-4 text-purple-400" />
              <p class="font-bold text-white">6 Live Laboratories</p>
              <p class="mt-0.5 text-[11px] text-slate-400">Code, neural nets, SQL & ciphers</p>
            </div>
            <div class="rounded-xl border border-slate-800 bg-slate-900/70 p-3">
              <FolderKanban class="mb-1 h-4 w-4 text-teal-400" />
              <p class="font-bold text-white">Practical Projects</p>
              <p class="mt-0.5 text-[11px] text-slate-400">Build real simulations & tools</p>
            </div>
            <div class="rounded-xl border border-slate-800 bg-slate-900/70 p-3">
              <Award class="mb-1 h-4 w-4 text-amber-400" />
              <p class="font-bold text-white">XP & Achievements</p>
              <p class="mt-0.5 text-[11px] text-slate-400">Earned from real learning milestones</p>
            </div>
          </div>

          <div class="space-y-2 rounded-2xl border border-slate-800 bg-slate-900/80 p-3.5">
            <p class="text-xs font-bold text-cyan-200">
              Quick warm-up: How does a computer execute a list of instructions?
            </p>
            <div class="flex flex-wrap gap-2">
              <button
                type="button"
                onclick={() => handleMiniAnswer('sequence')}
                class="rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors {miniAnswer ===
                'sequence'
                  ? 'border-emerald-400 bg-emerald-500/20 text-emerald-200'
                  : 'border-slate-700 bg-slate-800 text-slate-200 hover:border-cyan-400'}"
              >
                Step by step, in exact order
              </button>
              <button
                type="button"
                onclick={() => handleMiniAnswer('random')}
                class="rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors {miniAnswer ===
                'random'
                  ? 'border-amber-400 bg-amber-500/20 text-amber-200'
                  : 'border-slate-700 bg-slate-800 text-slate-200 hover:border-cyan-400'}"
              >
                In random order
              </button>
            </div>
            {#if miniAnswer === 'sequence'}
              <p class="text-xs font-medium text-emerald-300">
                Spot on! Computers follow instructions in exact sequence - that is the foundation of
                every algorithm.
              </p>
            {:else if miniAnswer === 'random'}
              <p class="text-xs font-medium text-amber-200">
                Almost! Computers are very literal - they follow instructions one by one in exact
                order. Try the other option!
              </p>
            {/if}
          </div>
        {/if}

        <!-- Step Progress Dots -->
        <div class="flex items-center justify-center gap-2 pt-1" aria-label="Tour progress">
          {#each scenes as scene, idx (scene.id)}
            <button
              type="button"
              onclick={() => (stepIndex = idx)}
              aria-label={`Go to tour step ${idx + 1}`}
              class="h-2 rounded-full transition-all {idx === stepIndex
                ? 'w-7 bg-cyan-400'
                : 'w-2 bg-slate-700 hover:bg-slate-500'}"
            ></button>
          {/each}
        </div>
      </div>

      <!-- Footer Controls -->
      <div
        class="relative flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 bg-slate-900/70 px-6 py-4"
      >
        <button
          type="button"
          onclick={handleClose}
          class="text-xs font-medium text-slate-400 transition-colors hover:text-white"
        >
          Skip for now
        </button>

        <div class="flex items-center gap-2">
          {#if stepIndex > 0}
            <Button
              variant="outline"
              size="sm"
              onclick={handleBack}
              class="border-slate-700 bg-slate-800 text-slate-200 hover:bg-slate-700"
            >
              <ArrowLeft class="h-3.5 w-3.5" />
              <span>Back</span>
            </Button>
          {/if}

          {#if stepIndex < scenes.length - 1}
            <Button
              variant="primary"
              size="sm"
              onclick={handleNext}
              class="bg-cyan-400 font-bold text-slate-950 hover:bg-cyan-300"
            >
              <span>Next</span>
              <ArrowRight class="h-3.5 w-3.5" />
            </Button>
          {:else}
            <Button
              variant="outline"
              size="sm"
              onclick={handleStartAI}
              class="border-slate-700 bg-slate-800 text-slate-200 hover:bg-slate-700"
            >
              <span>Start AI Track</span>
            </Button>
            <Button
              variant="primary"
              size="sm"
              onclick={handleStartProgramming}
              class="bg-cyan-400 font-bold text-slate-950 hover:bg-cyan-300"
            >
              <CheckCircle2 class="h-4 w-4" />
              <span>Start Programming</span>
            </Button>
          {/if}
        </div>
      </div>
    </div>
  </div>
{/if}
