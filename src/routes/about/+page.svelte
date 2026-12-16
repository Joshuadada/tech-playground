<script lang="ts">
  import { ArrowRight } from '@lucide/svelte'
  import PublicNavigation from '$lib/features/public-site/PublicNavigation.svelte'
  import PublicFooter from '$lib/features/public-site/PublicFooter.svelte'
</script>

<svelte:head>
  <title>About - Tech Playground</title>
  <meta
    name="description"
    content="Learn about Tech Playground's mission to make technology education visual, interactive, and accessible for young explorers and beginners."
  />
</svelte:head>

<div class="min-h-screen bg-slate-950 text-white antialiased">
  <PublicNavigation />

  <main class="mx-auto max-w-4xl space-y-8 px-4 pt-28 pb-20 sm:px-6 lg:px-8">
    <div class="space-y-3">
      <p class="text-xs font-extrabold tracking-widest text-cyan-400 uppercase">About</p>
      <h1 class="text-3xl font-black tracking-tight uppercase sm:text-5xl">
        Technology Learned by Seeing, Experimenting & Building.
      </h1>
      <p class="text-base leading-relaxed text-slate-300">
        Tech Playground is a free, interactive technology learning ecosystem designed to help
        secondary school students, university learners, and self-taught beginners understand how
        modern technology really works.
      </p>
    </div>

    <div class="grid grid-cols-1 gap-5 sm:grid-cols-2">
      <div class="rounded-2xl border border-slate-800 bg-slate-900/70 p-6">
        <h2 class="text-base font-bold text-cyan-300">Real Computation, Not Fake Mockups</h2>
        <p class="mt-2 text-sm leading-relaxed text-slate-300">
          Whether you are stepping through code variables, training a neural network with gradient
          descent, running SQL queries, or inspecting phishing indicators, every laboratory runs
          real interactive logic right in your browser.
        </p>
      </div>
      <div class="rounded-2xl border border-slate-800 bg-slate-900/70 p-6">
        <h2 class="text-base font-bold text-violet-300">Built for Curiosity & Confidence</h2>
        <p class="mt-2 text-sm leading-relaxed text-slate-300">
          With Pip and domain guides BYTE, AIDA, PIXEL, and SHIELD, Tech Playground turns abstract
          concepts into approachable visual adventures that grow with you at your own pace.
        </p>
      </div>
    </div>

    <div>
      <a
        href="/home"
        class="inline-flex items-center gap-2 rounded-2xl bg-cyan-400 px-6 py-3 text-sm font-extrabold tracking-wide text-slate-950 uppercase transition-colors hover:bg-cyan-300"
      >
        <span>Enter the Playground</span>
        <ArrowRight class="h-4 w-4" />
      </a>
    </div>
  </main>

  <PublicFooter />
</div>
