<script lang="ts">
  import { ArrowRight, Play, Square } from '@lucide/svelte'
  import { narrationService } from '$lib/features/voice/narration.svelte'
  import MascotPip from '$lib/components/illustrations/MascotPip.svelte'

  const pipLine =
    "Hey! I'm Pip. There's a whole universe of technology waiting to be explored. Ready to discover what you can build?"

  const isSpeaking = $derived(
    narrationService.status === 'speaking' && narrationService.activeText === pipLine
  )

  function togglePipVoice(): void {
    if (isSpeaking) {
      narrationService.stop()
    } else {
      narrationService.speak(pipLine, 'pip')
    }
  }
</script>

<section
  aria-labelledby="meet-pip-heading"
  class="relative border-t border-slate-800/80 bg-slate-950 py-16 text-white sm:py-24"
>
  <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
    <div
      class="grid grid-cols-1 items-center gap-8 rounded-3xl border border-slate-800 bg-gradient-to-br from-slate-900/95 via-slate-900/85 to-indigo-950/60 p-6 shadow-xl sm:p-10 lg:grid-cols-12"
    >
      <div class="flex flex-col items-center lg:col-span-4">
        <div class="relative">
          <div class="animate-gentle-float motion-reduce:animate-none">
            <MascotPip
              mood={isSpeaking ? 'explaining' : 'welcoming'}
              size="lg"
              label="Pip your guide to the Techverse"
            />
          </div>
          {#if isSpeaking}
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
        <span class="mt-3 text-xs font-bold tracking-wider text-cyan-300 uppercase">
          Pip • Companion Robot
        </span>
      </div>

      <div class="space-y-4 text-center lg:col-span-8 lg:text-left">
        <p class="text-xs font-extrabold tracking-widest text-cyan-400 uppercase">
          Meet Your Companion
        </p>
        <h2
          id="meet-pip-heading"
          class="text-2xl font-black tracking-tight text-white uppercase sm:text-3xl"
        >
          Your Guide to the Techverse.
        </h2>
        <p class="max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
          Meet Pip, your companion on a journey through programming, artificial intelligence, data,
          cybersecurity and beyond. Inside the playground, Pip stays with you to offer hints,
          explanations, and encouragement whenever you want help.
        </p>

        <blockquote
          class="rounded-2xl border border-cyan-400/25 bg-slate-950/80 p-4 text-left text-sm leading-relaxed text-slate-100"
        >
          <span class="font-extrabold text-cyan-300">Pip:</span> “{pipLine}”
        </blockquote>

        <div class="flex flex-wrap items-center justify-center gap-3 pt-1 lg:justify-start">
          <button
            type="button"
            onclick={togglePipVoice}
            aria-label={isSpeaking ? 'Stop Pip voice preview' : 'Hear Pip introduce themself'}
            class="inline-flex items-center gap-2 rounded-xl border border-cyan-400/40 bg-cyan-500/15 px-4 py-2 text-xs font-bold text-cyan-200 transition-colors hover:bg-cyan-500/25"
          >
            {#if isSpeaking}
              <Square class="h-3.5 w-3.5" />
              <span>Stop Voice Preview</span>
            {:else}
              <Play class="h-3.5 w-3.5" />
              <span>Hear Pip (Optional)</span>
            {/if}
          </button>

          <a
            href="/home"
            class="inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold text-slate-200 transition-colors hover:bg-white/10 hover:text-white"
          >
            <span>Start Exploring with Pip</span>
            <ArrowRight class="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </div>
  </div>
</section>
