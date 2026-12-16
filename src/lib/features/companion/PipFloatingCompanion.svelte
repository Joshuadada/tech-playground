<script lang="ts">
  import { onMount } from 'svelte'
  import { page } from '$app/state'
  import {
    ArrowRight,
    Compass,
    HelpCircle,
    Lightbulb,
    Minimize2,
    Sparkles,
    X,
  } from '@lucide/svelte'
  import { safeStorage } from '$lib/utils/storage'
  import { progressStore } from '$lib/stores/progress.svelte'
  import { PROGRAMMING_LESSONS } from '$lib/domains/curriculum'
  import { getLessonUrl } from '$lib/platform/routing'
  import { experienceBus } from '$lib/features/experience/event-bus'
  import { audioManager } from '$lib/features/audio/audio-manager.svelte'
  import { narrationService } from '$lib/features/voice/narration.svelte'
  import ProgressiveDialogue from '$lib/features/voice/ProgressiveDialogue.svelte'
  import MascotPip, { type MascotMood } from '$lib/components/illustrations/MascotPip.svelte'

  const MINIMIZED_KEY = 'tech_playground_pip_minimized_v1'

  let isPanelOpen = $state(false)
  let isMinimized = $state(false)
  let transientMood = $state<MascotMood | null>(null)
  let speechBubble = $state<string | null>(null)
  let activeResponse = $state<{
    title: string
    segments: string[]
    ctaHref?: string
    ctaLabel?: string
  } | null>(null)

  const pathname = $derived(page.url.pathname)
  const completedIds = $derived(progressStore.data.completedModuleIds)
  const nextProgLesson = $derived(
    PROGRAMMING_LESSONS.find((l) => !completedIds.includes(l.id)) ?? PROGRAMMING_LESSONS[0]!
  )

  // Context-aware guidance derived directly from current SvelteKit URL
  const contextInfo = $derived.by(() => {
    if (pathname.startsWith('/learn/programming') || pathname === '/playground/programming') {
      return {
        area: 'Programming Workshop',
        hint: [
          'Trace each instruction one step at a time and watch how variables change in memory.',
          'If a loop or condition surprises you, change one input value and re-run to test your prediction!',
        ],
        explain: [
          'In Programming Workshop, you turn everyday logic into step-by-step algorithms.',
          'Start with visual blocks or step traces, then inspect the real JavaScript running underneath.',
        ],
      }
    }
    if (
      pathname.startsWith('/learn/artificial-intelligence') ||
      pathname.startsWith('/playground/ai')
    ) {
      return {
        area: 'AI Experimentation Lab',
        hint: [
          'Watch the decision boundary and loss curve together: if loss stops dropping, try tweaking the learning rate or adding a hidden neuron.',
          'Remember: linear models draw straight lines, while multi-layer networks can curve around patterns like XOR!',
        ],
        explain: [
          'In the AI Lab, real neural networks train right inside your browser using forward pass and backpropagation.',
          'Every slider and block changes real weights, biases, and predictions - nothing is faked.',
        ],
      }
    }
    if (pathname.startsWith('/learn/data-science') || pathname === '/playground/data') {
      return {
        area: 'Data Discovery Observatory',
        hint: [
          'Scan the chart first to spot the highest or lowest bar, then test a SQL query with ORDER BY or WHERE to prove it.',
          'Clean data and clear questions always come before fancy charts!',
        ],
        explain: [
          'Data Science turns raw tables into clear insights using sorting, filtering, charts, and SQL queries.',
          'Try editing a query or clicking a preset to see the live result table update instantly.',
        ],
      }
    }
    if (pathname.startsWith('/learn/cybersecurity') || pathname === '/playground/cybersecurity') {
      return {
        area: 'Cyber Defence Command',
        hint: [
          'When checking a suspicious message, inspect the sender address and look for artificial urgency or fake links.',
          'For strong passwords, length and unpredictability beat short complex words every time.',
        ],
        explain: [
          'Cyber Defence Command teaches defensive digital safety: strong authentication, phishing detection, and encryption basics.',
          'Every simulation here is 100% safe and educational.',
        ],
      }
    }
    if (pathname.startsWith('/projects')) {
      return {
        area: 'Creator’s Laboratory',
        hint: [
          'Break your project into tiny steps: get one calculation or prediction working first, then test edge cases.',
        ],
        explain: [
          'Guided Projects let you combine concepts from multiple lessons to build something practical you can be proud of.',
        ],
      }
    }
    return {
      area: 'Tech Playground',
      hint: [
        'Try guiding Pip across the 3-level Robot Grid on the homepage, or enter any Technology World to start Mission 1!',
      ],
      explain: [
        'Tech Playground is your interactive adventure across Programming, AI, Data Science, and Cybersecurity.',
        'Explore worlds, run real experiments in the Laboratories, and earn XP as you master new skills.',
      ],
    }
  })

  const pipMood = $derived<MascotMood>(
    transientMood ?? (isPanelOpen ? 'explaining' : 'welcoming')
  )

  onMount(() => {
    isMinimized = safeStorage.get<boolean>({
      key: MINIMIZED_KEY,
      version: 1,
      fallback: false,
    })

    let bubbleTimer: ReturnType<typeof setTimeout> | null = null
    const triggerReaction = (mood: MascotMood, message?: string) => {
      transientMood = mood
      if (message) {
        speechBubble = message
      }
      if (bubbleTimer) clearTimeout(bubbleTimer)
      bubbleTimer = setTimeout(() => {
        transientMood = null
        speechBubble = null
      }, 4500)
    }

    const unsubscribe = experienceBus.subscribe((event) => {
      if (event.type === 'achievement_unlocked') {
        triggerReaction('celebrating', `Woohoo! You unlocked "${event.title}"!`)
      } else if (event.type === 'xp_earned') {
        triggerReaction(
          event.leveledUp ? 'celebrating' : 'encouraging',
          event.leveledUp
            ? `Level ${event.newLevel} reached - ${event.levelTitle}!`
            : `+${event.amount} XP! ${event.reason}`
        )
      } else if (event.type === 'domain_visited') {
        triggerReaction('curious', `Welcome to ${event.worldName}!`)
      } else if (event.type === 'pip_react') {
        triggerReaction(event.mood, event.message)
      }
    })

    return () => {
      unsubscribe()
      if (bubbleTimer) clearTimeout(bubbleTimer)
    }
  })

  function setMinimized(value: boolean): void {
    isMinimized = value
    if (value) isPanelOpen = false
    safeStorage.set(MINIMIZED_KEY, value, 1)
  }

  function togglePanel(): void {
    isPanelOpen = !isPanelOpen
    speechBubble = null
    audioManager.playSfx(isPanelOpen ? 'pip_hello' : 'click')
    if (!isPanelOpen) {
      narrationService.stop()
    }
  }

  function showHint(): void {
    audioManager.playSfx('hint')
    transientMood = 'thinking'
    activeResponse = {
      title: `Hint for ${contextInfo.area}`,
      segments: contextInfo.hint,
    }
  }

  function showExplanation(): void {
    audioManager.playSfx('click')
    transientMood = 'explaining'
    activeResponse = {
      title: `About ${contextInfo.area}`,
      segments: contextInfo.explain,
    }
  }

  function showNextStep(): void {
    audioManager.playSfx('click')
    transientMood = 'encouraging'
    activeResponse = {
      title: 'Suggested Next Step',
      segments: [
        completedIds.length > 0
          ? `You've completed ${completedIds.length} mission${completedIds.length === 1 ? '' : 's'} so far - great momentum!`
          : "Let's start with Mission 1 in Programming Workshop - no experience needed!",
        `Next up: ${nextProgLesson.title}.`,
      ],
      ctaHref: getLessonUrl('programming', nextProgLesson.id),
      ctaLabel: `Open Mission ${nextProgLesson.number}`,
    }
  }
</script>

<!-- Persistent Floating Pip Companion (Bottom-Right, Unobtrusive) -->
<div class="fixed right-4 bottom-4 z-40 flex flex-col items-end gap-2.5">
  {#if isPanelOpen && !isMinimized}
    <div
      role="dialog"
      aria-label="Pip learning companion"
      class="w-80 max-w-[calc(100vw-2rem)] overflow-hidden rounded-3xl border border-slate-700/80 bg-slate-950 text-white shadow-2xl"
    >
      <div class="flex items-center justify-between border-b border-slate-800 px-4 py-3">
        <div class="flex items-center gap-2">
          <Sparkles class="h-4 w-4 text-cyan-300" />
          <div>
            <p class="text-xs font-extrabold text-white">Pip • Learning Companion</p>
            <p class="text-[10px] font-medium text-slate-400">{contextInfo.area}</p>
          </div>
        </div>
        <div class="flex items-center gap-1">
          <button
            type="button"
            onclick={() => setMinimized(true)}
            aria-label="Minimise Pip companion"
            title="Minimise Pip"
            class="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-800 hover:text-white"
          >
            <Minimize2 class="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onclick={togglePanel}
            aria-label="Close Pip panel"
            class="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-800 hover:text-white"
          >
            <X class="h-4 w-4" />
          </button>
        </div>
      </div>

      <div class="space-y-3 p-4">
        {#if activeResponse}
          <div class="space-y-2">
            <p class="text-[11px] font-bold tracking-wide text-cyan-300 uppercase">
              {activeResponse.title}
            </p>
            <ProgressiveDialogue
              segments={activeResponse.segments}
              characterId="pip"
              speakerName="Pip"
              autoSpeak={false}
              dark={true}
            />
            {#if activeResponse.ctaHref && activeResponse.ctaLabel}
              <a
                href={activeResponse.ctaHref}
                onclick={() => (isPanelOpen = false)}
                class="inline-flex items-center gap-1.5 rounded-xl bg-cyan-400 px-3.5 py-2 text-xs font-bold text-slate-950 transition-colors hover:bg-cyan-300"
              >
                <span>{activeResponse.ctaLabel}</span>
                <ArrowRight class="h-3.5 w-3.5" />
              </a>
            {/if}
          </div>
        {:else}
          <p class="rounded-2xl border border-slate-800 bg-slate-900/90 p-3 text-xs leading-relaxed text-slate-200">
            <strong class="text-cyan-300">Pip:</strong> Hey! You’re in
            <strong class="text-white">{contextInfo.area}</strong>. How can I help right now?
          </p>
        {/if}

        <div class="grid grid-cols-1 gap-1.5">
          <button
            type="button"
            onclick={showHint}
            class="flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/80 px-3 py-2 text-left text-xs font-semibold text-slate-200 transition-colors hover:border-cyan-400/40 hover:bg-slate-800 hover:text-white"
          >
            <Lightbulb class="h-3.5 w-3.5 text-amber-300" />
            <span>Give me a hint</span>
          </button>
          <button
            type="button"
            onclick={showExplanation}
            class="flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/80 px-3 py-2 text-left text-xs font-semibold text-slate-200 transition-colors hover:border-cyan-400/40 hover:bg-slate-800 hover:text-white"
          >
            <HelpCircle class="h-3.5 w-3.5 text-cyan-300" />
            <span>Explain this area</span>
          </button>
          <button
            type="button"
            onclick={showNextStep}
            class="flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/80 px-3 py-2 text-left text-xs font-semibold text-slate-200 transition-colors hover:border-cyan-400/40 hover:bg-slate-800 hover:text-white"
          >
            <Compass class="h-3.5 w-3.5 text-emerald-300" />
            <span>What should I do next?</span>
          </button>
          <button
            type="button"
            onclick={() => {
              isPanelOpen = false
              progressStore.openOnboarding()
            }}
            class="flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/60 px-3 py-1.5 text-left text-[11px] font-medium text-slate-400 transition-colors hover:bg-slate-800 hover:text-slate-200"
          >
            <Sparkles class="h-3 w-3 text-purple-300" />
            <span>Replay Pip’s Welcome Tour</span>
          </button>
        </div>
      </div>
    </div>
  {/if}

  <!-- Contextual Transient Speech Bubble (only when panel is closed & Pip is visible) -->
  {#if speechBubble && !isPanelOpen && !isMinimized}
    <div
      role="status"
      aria-live="polite"
      class="max-w-64 rounded-2xl border border-cyan-400/40 bg-slate-950/95 px-3.5 py-2 text-xs font-medium text-white shadow-xl backdrop-blur-md"
    >
      <span class="font-bold text-cyan-300">Pip:</span>
      {speechBubble}
    </div>
  {/if}

  <!-- Minimised Pill vs Full Floating Character Button -->
  {#if isMinimized}
    <button
      type="button"
      onclick={() => setMinimized(false)}
      aria-label="Restore Pip companion"
      class="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/40 bg-slate-950 px-3 py-1.5 text-xs font-bold text-cyan-200 shadow-lg transition-transform hover:scale-105 motion-reduce:transition-none"
    >
      <Sparkles class="h-3.5 w-3.5 text-cyan-300" />
      <span>Pip</span>
    </button>
  {:else}
    <button
      type="button"
      onclick={togglePanel}
      aria-expanded={isPanelOpen}
      aria-label={isPanelOpen ? 'Close Pip companion' : 'Ask Pip companion for help'}
      class="group relative flex h-14 w-14 items-center justify-center rounded-full border-2 border-cyan-400/50 bg-slate-950 shadow-xl shadow-cyan-500/20 transition-transform hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 motion-reduce:transition-none"
    >
      <div class="animate-gentle-float motion-reduce:animate-none">
        <MascotPip mood={pipMood} size="sm" label="Pip floating companion" />
      </div>
      <span
        class="absolute -top-0.5 -right-0.5 flex h-3.5 w-3.5 rounded-full border-2 border-slate-950 bg-cyan-400"
        aria-hidden="true"
      ></span>
    </button>
  {/if}
</div>
