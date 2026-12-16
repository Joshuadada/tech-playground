<script lang="ts">
  import PublicNavigation from '$lib/features/public-site/PublicNavigation.svelte'
  import PublicFooter from '$lib/features/public-site/PublicFooter.svelte'
</script>

<svelte:head>
  <title>Terms of Use - Tech Playground</title>
  <meta
    name="description"
    content="Terms of use for Tech Playground's free interactive technology learning platform."
  />
</svelte:head>

<div class="min-h-screen bg-slate-950 text-white antialiased">
  <PublicNavigation />

  <main class="mx-auto max-w-3xl space-y-6 px-4 pt-28 pb-20 sm:px-6 lg:px-8">
    <p class="text-xs font-extrabold tracking-widest text-cyan-400 uppercase">Terms of Use</p>
    <h1 class="text-3xl font-black tracking-tight uppercase sm:text-4xl">
      Educational & Responsible Use
    </h1>

    <div class="space-y-4 text-sm leading-relaxed text-slate-300">
      <p>
        Tech Playground is provided for free educational exploration, experimentation, and skill
        development across Programming, Artificial Intelligence, Data Science, and Cybersecurity.
      </p>
      <p>
        All cybersecurity exercises on Tech Playground are strictly defensive and educational. They
        are intended solely to help learners protect accounts, recognise threats, and understand
        foundational security principles responsibly.
      </p>
      <p>
        Platform content, visual laboratories, and features continue to evolve as new technology
        worlds are added.
      </p>
    </div>
  </main>

  <PublicFooter />
</div>
