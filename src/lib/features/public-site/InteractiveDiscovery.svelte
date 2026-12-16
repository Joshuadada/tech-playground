<script lang="ts">
  import { ArrowRight } from '@lucide/svelte'
  import RobotGridMiniActivity from '$lib/components/discovery/RobotGridMiniActivity.svelte'
</script>

<section
  id="try-it"
  aria-labelledby="try-it-heading"
  class="border-t border-slate-800/80 bg-slate-900 py-16 sm:py-24"
>
  <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
    <div class="mx-auto mb-10 max-w-2xl space-y-3 text-center">
      <p class="text-xs font-extrabold tracking-widest text-cyan-400 uppercase">
        Live Hands-On Taste
      </p>
      <h2
        id="try-it-heading"
        class="text-3xl font-black tracking-tight text-white uppercase sm:text-4xl"
      >
        Don’t Just Read About Technology. Play With It.
      </h2>
      <p class="text-sm leading-relaxed text-slate-300 sm:text-base">
        Try a real computational thinking challenge right now - no sign-up required.
      </p>
    </div>

    <!-- Reuse existing lightweight 3-level Pip Robot Grid -->
    <div class="rounded-3xl bg-white p-1 shadow-2xl">
      <RobotGridMiniActivity />
    </div>

    <div class="mt-8 flex justify-center">
      <a
        href="/home"
        class="inline-flex items-center gap-2 rounded-2xl bg-cyan-400 px-6 py-3 text-sm font-extrabold tracking-wide text-slate-950 uppercase shadow-lg shadow-cyan-400/20 transition-all hover:bg-cyan-300"
      >
        <span>Continue Learning Inside the Playground</span>
        <ArrowRight class="h-4 w-4" />
      </a>
    </div>
  </div>
</section>
