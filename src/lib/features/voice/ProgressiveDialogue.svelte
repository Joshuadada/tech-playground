<script lang="ts">
  import { FastForward, Pause, Play, RotateCcw, Volume2, VolumeX } from '@lucide/svelte'
  import { narrationService, type VoiceCharacterId } from './narration.svelte'
  import { audioManager } from '$lib/features/audio/audio-manager.svelte'

  interface Props {
    segments: string[]
    characterId?: VoiceCharacterId
    speakerName?: string
    autoSpeak?: boolean
    dark?: boolean
    onSpeakingChange?: (speaking: boolean) => void
  }

  const {
    segments,
    characterId = 'pip',
    speakerName = 'Pip',
    autoSpeak = false,
    dark = true,
    onSpeakingChange,
  }: Props = $props()

  let revealedCount = $state(1)
  let autoplayPromptVisible = $state(false)

  const fullText = $derived(segments.join(' '))
  const isAllRevealed = $derived(revealedCount >= segments.length)
  const isThisSpeaking = $derived(
    narrationService.status === 'speaking' && narrationService.activeText === fullText
  )
  const isThisPaused = $derived(
    narrationService.status === 'paused' && narrationService.activeText === fullText
  )

  $effect(() => {
    onSpeakingChange?.(isThisSpeaking)
  })

  // Reset progressive reveal whenever segments change and step through naturally
  $effect(() => {
    const segs = segments
    revealedCount = 1
    autoplayPromptVisible = false

    const timers: Array<ReturnType<typeof setTimeout>> = []
    let elapsedMs = 0

    // Natural sentence pacing (~1.6s–2.6s per sentence based on word count)
    for (let i = 1; i < segs.length; i++) {
      const prevWords = (segs[i - 1] ?? '').split(/\s+/).length
      elapsedMs += Math.max(1100, Math.min(2600, prevWords * 165))
      const nextCount = i + 1
      timers.push(
        setTimeout(() => {
          if (revealedCount < nextCount) {
            revealedCount = nextCount
          }
        }, elapsedMs)
      )
    }

    if (autoSpeak && typeof window !== 'undefined') {
      if (narrationService.isSupported && !narrationService.prefs.muted) {
        narrationService.speak(segs.join(' '), characterId)
        // If browser blocked autoplay without user gesture, surface a gentle tap-to-hear prompt
        timers.push(
          setTimeout(() => {
            if (narrationService.status !== 'speaking' && !narrationService.prefs.muted) {
              autoplayPromptVisible = true
            }
          }, 450)
        )
      } else if (!narrationService.prefs.muted) {
        autoplayPromptVisible = false
      }
    }

    return () => {
      for (const t of timers) clearTimeout(t)
    }
  })

  function handleSpeak(): void {
    autoplayPromptVisible = false
    if (audioManager.settings.voiceMuted) {
      audioManager.updateSettings({ voiceMuted: false, masterMuted: false })
    }
    revealedCount = 1
    narrationService.speak(fullText, characterId)
  }

  function handlePauseResume(): void {
    if (isThisSpeaking) {
      narrationService.pause()
    } else if (isThisPaused) {
      narrationService.resume()
    } else {
      handleSpeak()
    }
  }

  function handleShowAll(): void {
    revealedCount = segments.length
  }
</script>

<div class="space-y-3">
  <div
    aria-live="polite"
    class="space-y-2 rounded-2xl border p-4 text-sm leading-relaxed {dark
      ? 'border-slate-700/80 bg-slate-900/90 text-slate-100'
      : 'border-slate-200 bg-slate-50 text-slate-800'}"
  >
    {#each segments.slice(0, revealedCount) as line, idx (idx)}
      <p
        class="transition-opacity duration-300 motion-reduce:transition-none {idx === 0
          ? 'font-semibold'
          : ''}"
      >
        {#if idx === 0}
          <span class="mr-1 font-extrabold {dark ? 'text-cyan-300' : 'text-blue-600'}">
            {speakerName}:
          </span>
        {/if}
        {line}
      </p>
    {/each}
  </div>

  {#if autoplayPromptVisible}
    <button
      type="button"
      onclick={handleSpeak}
      class="inline-flex items-center gap-2 rounded-xl border border-cyan-400/40 bg-cyan-500/15 px-3 py-1.5 text-xs font-semibold text-cyan-200 transition-colors hover:bg-cyan-500/25"
    >
      <Volume2 class="h-3.5 w-3.5" />
      <span>Tap to hear {speakerName} speak</span>
    </button>
  {/if}

  <div class="flex flex-wrap items-center gap-2">
    <button
      type="button"
      onclick={handlePauseResume}
      aria-label={isThisSpeaking
        ? `Pause ${speakerName}`
        : isThisPaused
          ? `Resume ${speakerName}`
          : `Play ${speakerName} narration`}
      class="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors {dark
        ? 'bg-white/10 text-cyan-200 hover:bg-white/20'
        : 'bg-blue-50 text-blue-700 hover:bg-blue-100'}"
    >
      {#if isThisSpeaking}
        <Pause class="h-3 w-3" />
        <span>Pause</span>
      {:else if isThisPaused}
        <Play class="h-3 w-3" />
        <span>Resume</span>
      {:else}
        <Play class="h-3 w-3" />
        <span>Hear {speakerName}</span>
      {/if}
    </button>

    <button
      type="button"
      onclick={handleSpeak}
      aria-label={`Replay ${speakerName} dialogue`}
      class="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium transition-colors {dark
        ? 'text-slate-300 hover:bg-white/10 hover:text-white'
        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'}"
    >
      <RotateCcw class="h-3 w-3" />
      <span>Replay</span>
    </button>

    <button
      type="button"
      onclick={() => audioManager.toggleVoiceMute()}
      aria-label={narrationService.prefs.muted ? 'Unmute narration' : 'Mute narration'}
      class="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium transition-colors {dark
        ? 'text-slate-300 hover:bg-white/10 hover:text-white'
        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'}"
    >
      {#if narrationService.prefs.muted}
        <VolumeX class="h-3.5 w-3.5 text-amber-400" />
        <span>Muted</span>
      {:else}
        <Volume2 class="h-3.5 w-3.5 text-cyan-400" />
        <span>Voice On</span>
      {/if}
    </button>

    {#if !isAllRevealed}
      <button
        type="button"
        onclick={handleShowAll}
        class="ml-auto inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium transition-colors {dark
          ? 'text-slate-400 hover:bg-white/10 hover:text-white'
          : 'text-slate-500 hover:bg-slate-100 hover:text-slate-800'}"
      >
        <FastForward class="h-3 w-3" />
        <span>Show all</span>
      </button>
    {/if}
  </div>
</div>
