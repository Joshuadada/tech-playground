<script lang="ts">
  import { ArrowRight, Compass, Play, Square, Sparkles, Volume2, VolumeX } from '@lucide/svelte'
  import { progressStore } from '$lib/stores/progress.svelte'
  import { navigationStore } from '$lib/stores/navigation.svelte'
  import { computeLevelProgress } from '$lib/features/gamification/gamification-engine'
  import { narrationService } from '$lib/features/voice/narration.svelte'
  import { PROGRAMMING_LESSONS } from '$lib/domains/curriculum'
  import MascotPip from '$lib/components/illustrations/MascotPip.svelte'
  import LearnerAvatarSvg from '$lib/features/characters/LearnerAvatarSvg.svelte'
  import Button from '$lib/components/ui/Button.svelte'

  const avatar = $derived(progressStore.data.avatar)
  const completedIds = $derived(progressStore.data.completedModuleIds)
  const levelInfo = $derived(computeLevelProgress(progressStore.data.xpLedger.totalXp))
  const isReturning = $derived(completedIds.length > 0 || levelInfo.currentXp > 0)

  const nextProgLesson = $derived(
    PROGRAMMING_LESSONS.find((l) => !completedIds.includes(l.id)) ?? PROGRAMMING_LESSONS[0]!
  )

  const pipGreeting = $derived(
    isReturning
      ? `Welcome back, ${avatar.displayName}! You are Level ${levelInfo.level} with ${levelInfo.currentXp} XP. Ready for your next discovery?`
      : 'Hey, explorer! Ready to see how code, AI, data, and cybersecurity really work? Let’s start your adventure!'
  )

  const isPipSpeaking = $derived(
    narrationService.status === 'speaking' && narrationService.activeText === pipGreeting
  )

  function togglePipVoice(): void {
    if (isPipSpeaking) {
      narrationService.stop()
    } else {
      narrationService.speak(pipGreeting, 'pip')
    }
  }
</script>

<section
  aria-label="Welcome to Tech Playground"
  class="relative overflow-hidden rounded-3xl border border-slate-800 bg-slate-950 text-white shadow-xl"
>
  <!-- Atmospheric Modern Anime Academy Backdrop -->
  <img
    src="/images/hero-academy-bg.jpg"
    alt=""
    aria-hidden="true"
    class="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-35"
  />
  <div
    class="pointer-events-none absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-950/85 to-indigo-950/75"
  ></div>
  <div class="bg-navy-grid pointer-events-none absolute inset-0 opacity-45"></div>

  <div class="relative grid grid-cols-1 items-center gap-7 p-6 sm:p-8 lg:grid-cols-12 lg:p-10">
    <!-- Left: Personalised Welcome & Adventure CTAs -->
    <div class="space-y-5 lg:col-span-7">
      <div class="flex flex-wrap items-center gap-2.5 text-xs font-semibold">
        <a
          href="/dashboard/passport"
          class="inline-flex items-center gap-2 rounded-full bg-white/10 py-1 pr-3 pl-1.5 text-white ring-1 ring-white/20 backdrop-blur-xs transition-colors hover:bg-white/20"
        >
          <LearnerAvatarSvg {avatar} size="sm" class="h-6 w-6 rounded-full" />
          <span>{avatar.displayName}</span>
          <span class="rounded-full bg-cyan-400/20 px-2 py-0.5 text-[10px] font-extrabold text-cyan-200">
            Lvl {levelInfo.level} • {levelInfo.currentXp} XP
          </span>
        </a>

        <span
          class="inline-flex items-center gap-1.5 rounded-full bg-blue-500/20 px-3 py-1 text-sky-200 ring-1 ring-sky-400/30"
        >
          <Sparkles class="h-3.5 w-3.5 text-cyan-300" />
          {isReturning ? levelInfo.title : 'Welcome to Tech Playground!'}
        </span>
      </div>

      <div class="space-y-2.5">
        <h1 class="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
          Your next discovery starts here.
        </h1>
        <p class="max-w-xl text-sm leading-relaxed text-slate-200 sm:text-base">
          Explore technology. Experiment with ideas. Build things that matter - across Programming,
          AI, Data Science, and Cybersecurity.
        </p>
      </div>

      <div class="flex flex-wrap items-center gap-3 pt-1">
        <Button
          variant="primary"
          size="lg"
          onclick={() => navigationStore.navigateToDomainLesson('programming', nextProgLesson.id)}
          class="bg-cyan-400 font-bold text-slate-950 shadow-md hover:bg-cyan-300"
        >
          <span>{isReturning ? 'Continue Your Adventure' : 'Start Your Adventure'}</span>
          <ArrowRight class="h-4 w-4 shrink-0" />
        </Button>

        <Button
          variant="outline"
          size="lg"
          onclick={() => navigationStore.navigate('explore')}
          class="border-slate-500/80 bg-slate-900/70 text-white hover:bg-slate-800"
        >
          <Compass class="h-4 w-4 text-cyan-300" />
          <span>Explore Technology Worlds</span>
        </Button>
      </div>
    </div>

    <!-- Right: Pip Companion Holographic Stage with Real Voice Greeting -->
    <div class="lg:col-span-5">
      <div
        class="rounded-2xl border border-cyan-400/30 bg-slate-900/80 p-5 shadow-lg backdrop-blur-md"
      >
        <div class="flex flex-col items-center gap-4 sm:flex-row">
          <div class="animate-gentle-float relative shrink-0">
            <MascotPip
              mood={isPipSpeaking ? 'explaining' : isReturning ? 'celebrating' : 'welcoming'}
              size="lg"
              label="Pip your Tech Playground robot companion"
            />
            {#if isPipSpeaking}
              <div
                class="absolute right-0 bottom-1 flex h-6 items-end gap-0.5 rounded-full bg-cyan-400 px-2 py-1 text-slate-950"
                aria-label="Pip speaking"
              >
                <span class="animate-voice-bar-1 h-3 w-0.5 rounded-full bg-slate-950"></span>
                <span class="animate-voice-bar-2 h-3.5 w-0.5 rounded-full bg-slate-950"></span>
                <span class="animate-voice-bar-3 h-2.5 w-0.5 rounded-full bg-slate-950"></span>
              </div>
            {/if}
          </div>

          <div class="flex-1 space-y-3 text-center sm:text-left">
            <div
              class="rounded-2xl border border-slate-700 bg-slate-800/90 px-4 py-3 text-xs leading-relaxed text-slate-100"
            >
              <span class="font-bold text-cyan-300">Pip:</span>
              “{pipGreeting}”
            </div>

            <div class="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
              <button
                type="button"
                onclick={togglePipVoice}
                aria-label={isPipSpeaking ? 'Stop Pip greeting' : 'Hear Pip greeting'}
                class="inline-flex items-center gap-1.5 rounded-xl bg-white/10 px-3 py-1.5 text-xs font-semibold text-cyan-200 ring-1 ring-cyan-400/30 transition-colors hover:bg-white/20"
              >
                {#if isPipSpeaking}
                  <Square class="h-3 w-3" />
                  <span>Stop Voice</span>
                {:else}
                  <Play class="h-3 w-3" />
                  <span>Hear Pip</span>
                {/if}
              </button>

              <button
                type="button"
                onclick={() => narrationService.toggleMute()}
                aria-pressed={narrationService.prefs.muted}
                aria-label={narrationService.prefs.muted ? 'Unmute voice narration' : 'Mute voice narration'}
                class="inline-flex items-center gap-1 rounded-xl border border-slate-700 bg-slate-800/80 px-2.5 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:bg-slate-700 hover:text-white"
              >
                {#if narrationService.prefs.muted}
                  <VolumeX class="h-3.5 w-3.5 text-amber-300" />
                  <span>Muted</span>
                {:else}
                  <Volume2 class="h-3.5 w-3.5 text-cyan-300" />
                  <span class="sr-only">Sound on</span>
                {/if}
              </button>

              <a
                href="/dashboard/passport"
                class="rounded-xl px-2.5 py-1.5 text-xs font-semibold text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
              >
                Customise Avatar →
              </a>
            </div>

            {#if narrationService.notice && narrationService.activeCharacterId === 'pip'}
              <p role="status" aria-live="polite" class="text-[11px] font-medium text-amber-200">
                {narrationService.notice}
              </p>
            {/if}
          </div>
        </div>
      </div>
    </div>
  </div>
</section>
