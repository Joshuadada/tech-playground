<script lang="ts">
  import { ArrowRight, Compass, Music, Sparkles, Square } from '@lucide/svelte'
  import { audioManager } from '$lib/features/audio/audio-manager.svelte'
  import MascotPip from '$lib/components/illustrations/MascotPip.svelte'

  let isPreviewingTheme = $state(false)

  function toggleNexusPreview(): void {
    if (isPreviewingTheme) {
      audioManager.stopAmbient()
      isPreviewingTheme = false
    } else {
      audioManager.setMusicTheme('nexus')
      isPreviewingTheme = true
    }
  }
</script>

<section
  id="top"
  aria-label="Welcome to Tech Playground"
  class="relative flex min-h-[88vh] items-center overflow-hidden bg-slate-950 pt-24 pb-16 text-white sm:pt-28 sm:pb-24"
>
  <!-- Cinematic Nexus Environment Backdrop -->
  <img
    src="/images/nexus-hero-city.jpg"
    alt="The Nexus - a futuristic anime technology city with floating islands and glowing cyan bridges"
    class="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-50"
  />
  <div
    class="pointer-events-none absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-950/75 to-slate-950/35"
  ></div>
  <div
    class="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-slate-950/50"
  ></div>
  <div class="bg-navy-grid pointer-events-none absolute inset-0 opacity-35"></div>

  <!-- Subtle Atmospheric Floating Orbs -->
  <div
    aria-hidden="true"
    class="pointer-events-none absolute top-24 left-1/4 h-72 w-72 rounded-full bg-cyan-500/15 blur-3xl"
  ></div>
  <div
    aria-hidden="true"
    class="pointer-events-none absolute right-1/6 bottom-12 h-80 w-80 rounded-full bg-violet-600/20 blur-3xl"
  ></div>

  <div class="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
    <div class="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
      <!-- Left: Cinematic Headline & Primary Conversion CTAs -->
      <div class="space-y-6 lg:col-span-7">
        <div class="flex flex-wrap items-center gap-2.5">
          <span
            class="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/35 bg-cyan-500/15 px-3.5 py-1 text-xs font-bold tracking-wider text-cyan-200 uppercase backdrop-blur-xs"
          >
            <Sparkles class="h-3.5 w-3.5 text-cyan-300" />
            Interactive Technology Universe
          </span>

          <button
            type="button"
            onclick={toggleNexusPreview}
            aria-pressed={isPreviewingTheme}
            class="inline-flex items-center gap-1.5 rounded-full border border-slate-700/80 bg-slate-900/75 px-3 py-1 text-xs font-semibold text-slate-200 backdrop-blur-xs transition-colors hover:border-cyan-400/40 hover:text-cyan-200"
          >
            {#if isPreviewingTheme}
              <Square class="h-3 w-3 text-cyan-300" />
              <span>Stop Nexus Theme</span>
            {:else}
              <Music class="h-3 w-3 text-cyan-300" />
              <span>Preview Nexus Theme</span>
            {/if}
          </button>
        </div>

        <h1
          class="text-4xl font-black tracking-tight text-white uppercase sm:text-5xl lg:text-6xl lg:leading-[1.08]"
        >
          Your World.<br />
          <span class="bg-gradient-to-r from-cyan-300 via-sky-300 to-violet-400 bg-clip-text text-transparent">
            Your Ideas.
          </span><br />
          Your Future.
        </h1>

        <p class="max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg">
          Explore technology, experiment with ideas, build real skills and discover what you can
          create.
        </p>

        <div class="flex flex-wrap items-center gap-3.5 pt-2">
          <a
            href="/home"
            class="inline-flex items-center gap-2.5 rounded-2xl bg-cyan-400 px-6 py-3.5 text-sm font-extrabold tracking-wide text-slate-950 uppercase shadow-lg shadow-cyan-400/25 transition-all hover:-translate-y-0.5 hover:bg-cyan-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 motion-reduce:transition-none"
          >
            <span>Enter the Playground</span>
            <ArrowRight class="h-4 w-4" />
          </a>

          <a
            href="#worlds"
            class="inline-flex items-center gap-2 rounded-2xl border border-slate-600/80 bg-slate-900/70 px-6 py-3.5 text-sm font-bold tracking-wide text-white uppercase backdrop-blur-xs transition-colors hover:border-cyan-400/50 hover:bg-slate-800/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
          >
            <Compass class="h-4 w-4 text-cyan-300" />
            <span>Explore the Worlds</span>
          </a>
        </div>

        <p class="text-xs font-medium text-slate-400">
          Free to explore • No account required • Works right in your browser
        </p>
      </div>

      <!-- Right: Pip Integrated into The Nexus Environment -->
      <div class="flex justify-center lg:col-span-5 lg:justify-end">
        <div
          class="relative w-full max-w-sm rounded-3xl border border-cyan-400/30 bg-slate-950/75 p-6 shadow-2xl shadow-cyan-500/10 backdrop-blur-md"
        >
          <div class="flex flex-col items-center text-center">
            <div class="animate-gentle-float motion-reduce:animate-none">
              <MascotPip mood="welcoming" size="lg" label="Pip welcoming you to The Nexus" />
            </div>

            <span
              class="mt-3 rounded-full bg-cyan-400/15 px-3 py-0.5 text-[11px] font-extrabold tracking-wider text-cyan-300 uppercase"
            >
              The Nexus • Welcome Hub
            </span>

            <p class="mt-2.5 text-sm leading-relaxed text-slate-200">
              “Welcome to The Nexus! Four live technology worlds and six interactive labs are ready
              for you to explore.”
            </p>

            <div class="mt-4 grid w-full grid-cols-3 gap-2 border-t border-slate-800 pt-4 text-center">
              <div>
                <p class="text-base font-extrabold text-cyan-300">4</p>
                <p class="text-[11px] text-slate-400">Live Worlds</p>
              </div>
              <div>
                <p class="text-base font-extrabold text-violet-300">6</p>
                <p class="text-[11px] text-slate-400">Real Labs</p>
              </div>
              <div>
                <p class="text-base font-extrabold text-emerald-300">18</p>
                <p class="text-[11px] text-slate-400">Missions</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>
