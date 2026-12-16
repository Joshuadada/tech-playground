<script lang="ts">
  import { ArrowRight } from '@lucide/svelte'
  import MascotPip from '$lib/components/illustrations/MascotPip.svelte'
</script>

<section
  aria-labelledby="final-cta-heading"
  class="relative overflow-hidden border-t border-slate-800/80 bg-slate-950 py-20 text-white sm:py-28"
>
  <img
    src="/images/nexus-hero-city.jpg"
    alt=""
    aria-hidden="true"
    loading="lazy"
    class="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-30"
  />
  <div
    class="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/80 to-slate-950/70"
  ></div>

  <div class="relative mx-auto flex max-w-4xl flex-col items-center px-4 text-center sm:px-6">
    <div class="animate-gentle-float mb-5 motion-reduce:animate-none">
      <MascotPip mood="celebrating" size="md" label="Pip inviting you into the playground" />
    </div>

    <h2
      id="final-cta-heading"
      class="text-3xl font-black tracking-tight text-white uppercase sm:text-5xl"
    >
      The Techverse Is Waiting.
    </h2>

    <p class="mt-4 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg">
      Your next discovery could become your next great creation.
    </p>

    <div class="mt-8">
      <a
        href="/home"
        class="inline-flex items-center gap-2.5 rounded-2xl bg-cyan-400 px-8 py-4 text-sm font-extrabold tracking-wide text-slate-950 uppercase shadow-xl shadow-cyan-400/25 transition-all hover:-translate-y-0.5 hover:bg-cyan-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 motion-reduce:transition-none"
      >
        <span>Enter the Playground</span>
        <ArrowRight class="h-4.5 w-4.5" />
      </a>
    </div>

    <p class="mt-4 text-xs font-medium text-slate-400">
      Start exploring. Learn at your own pace.
    </p>
  </div>
</section>
