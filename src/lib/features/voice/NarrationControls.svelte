<script lang="ts">
  import {
    Volume2,
    VolumeX,
    Play,
    Pause,
    Square,
    RotateCcw,
    Captions,
    FileText,
  } from '@lucide/svelte'
  import {
    narrationService,
    type VoiceCharacterId,
  } from '$lib/features/voice/narration.svelte'

  interface Props {
    script: string
    characterId: VoiceCharacterId
    speakerName: string
  }

  const { script, characterId, speakerName }: Props = $props()

  let showTranscript = $state(false)

  const isThisSpeaking = $derived(
    narrationService.status === 'speaking' && narrationService.activeText === script
  )
  const isThisPaused = $derived(
    narrationService.status === 'paused' && narrationService.activeText === script
  )
  const isMuted = $derived(narrationService.prefs.muted)
  const rate = $derived(narrationService.prefs.rate)
  const showCaptions = $derived(narrationService.prefs.showCaptions)

  const speeds = [0.85, 1.0, 1.2]

  function handlePrimaryPlay(): void {
    if (isThisSpeaking) {
      narrationService.pause()
    } else if (isThisPaused) {
      narrationService.resume()
    } else {
      narrationService.speak(script, characterId)
    }
  }
</script>

<div class="space-y-2.5">
  <div
    class="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50/90 px-3 py-2 text-xs"
    aria-label="Character voice narration controls"
  >
    <div class="flex flex-wrap items-center gap-1.5">
      <button
        type="button"
        onclick={handlePrimaryPlay}
        disabled={isMuted}
        aria-label={isThisSpeaking
          ? `Pause ${speakerName} narration`
          : isThisPaused
            ? `Resume ${speakerName} narration`
            : `Listen to ${speakerName}`}
        class="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-1.5 font-semibold text-white transition-colors hover:bg-blue-700 disabled:opacity-40"
      >
        {#if isThisSpeaking}
          <Pause class="h-3.5 w-3.5" />
          <span>Pause</span>
        {:else if isThisPaused}
          <Play class="h-3.5 w-3.5" />
          <span>Resume</span>
        {:else}
          <Play class="h-3.5 w-3.5" />
          <span>Listen ({speakerName})</span>
        {/if}
      </button>

      {#if isThisSpeaking || isThisPaused}
        <button
          type="button"
          onclick={() => narrationService.stop()}
          aria-label="Stop narration"
          class="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 font-semibold text-slate-700 hover:bg-slate-100"
        >
          <Square class="h-3 w-3" />
          <span>Stop</span>
        </button>
      {/if}

      <button
        type="button"
        onclick={() => narrationService.speak(script, characterId)}
        disabled={isMuted}
        aria-label="Replay narration"
        class="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 font-medium text-slate-600 hover:bg-slate-100 disabled:opacity-40"
      >
        <RotateCcw class="h-3 w-3" />
        <span class="hidden sm:inline">Replay</span>
      </button>
    </div>

    <div class="flex flex-wrap items-center gap-1.5">
      <!-- Speed selector -->
      <div class="flex items-center rounded-lg border border-slate-200 bg-white p-0.5" role="group" aria-label="Speech speed">
        {#each speeds as s (s)}
          <button
            type="button"
            onclick={() => narrationService.setRate(s)}
            class="rounded-md px-2 py-1 text-[11px] font-semibold transition-colors {rate === s
              ? 'bg-slate-900 text-white'
              : 'text-slate-600 hover:bg-slate-100'}"
          >
            {s}×
          </button>
        {/each}
      </div>

      <button
        type="button"
        onclick={() => narrationService.toggleCaptions()}
        aria-pressed={showCaptions}
        aria-label="Toggle live captions"
        class="inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 font-semibold transition-colors {showCaptions
          ? 'border-blue-300 bg-blue-50 text-blue-700'
          : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-100'}"
      >
        <Captions class="h-3.5 w-3.5" />
        <span class="hidden sm:inline">Captions</span>
      </button>

      <button
        type="button"
        onclick={() => (showTranscript = !showTranscript)}
        aria-expanded={showTranscript}
        class="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 font-medium text-slate-600 hover:bg-slate-100"
      >
        <FileText class="h-3.5 w-3.5" />
        <span class="hidden sm:inline">Transcript</span>
      </button>

      <button
        type="button"
        onclick={() => narrationService.toggleMute()}
        aria-pressed={isMuted}
        aria-label={isMuted ? 'Unmute audio' : 'Mute audio'}
        class="inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white p-1.5 text-slate-600 hover:bg-slate-100"
      >
        {#if isMuted}
          <VolumeX class="h-4 w-4 text-red-600" />
        {:else}
          <Volume2 class="h-4 w-4 text-blue-600" />
        {/if}
      </button>
    </div>
  </div>

  <!-- Accessible Live Caption Bar -->
  {#if showCaptions}
    <p
      class="rounded-xl border border-slate-200/80 bg-white px-4 py-2.5 text-xs leading-relaxed text-slate-700"
      aria-live="polite"
    >
      <span class="font-bold text-slate-900">{speakerName}:</span>
      “{script}”
    </p>
  {/if}

  {#if showTranscript}
    <div class="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs text-slate-600">
      <p class="font-bold text-slate-800">Full Scene Transcript ({speakerName})</p>
      <p class="mt-1 leading-relaxed">{script}</p>
      {#if !narrationService.isSupported}
        <p class="mt-1.5 text-[11px] text-slate-500">
          Note: Browser speech synthesis is unavailable on this device - captions and transcripts
          remain fully accessible.
        </p>
      {/if}
    </div>
  {/if}
</div>
