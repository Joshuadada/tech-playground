<script lang="ts">
  import { ArrowRight, Layers, Menu, X } from '@lucide/svelte'
  import { cn } from '$lib/utils/cn'

  let isScrolled = $state(false)
  let isMobileOpen = $state(false)

  const navLinks = [
    { label: 'Home', href: '/#top' },
    { label: 'Explore Worlds', href: '/#worlds' },
    { label: 'How It Works', href: '/#how-it-works' },
    { label: 'About', href: '/about' },
  ]

  function handleScroll(): void {
    if (typeof window !== 'undefined') {
      isScrolled = window.scrollY > 24
    }
  }

  function handleKeyDown(event: KeyboardEvent): void {
    if (isMobileOpen && event.key === 'Escape') {
      isMobileOpen = false
    }
  }
</script>

<svelte:window onscroll={handleScroll} onkeydown={handleKeyDown} />

<header
  class={cn(
    'fixed inset-x-0 top-0 z-40 transition-all duration-200 motion-reduce:transition-none',
    isScrolled || isMobileOpen
      ? 'border-b border-slate-800/80 bg-slate-950/90 shadow-lg backdrop-blur-md'
      : 'bg-gradient-to-b from-slate-950/80 to-transparent'
  )}
>
  <div class="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
    <!-- Brand -->
    <a
      href="/"
      class="group flex items-center gap-2.5 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
    >
      <span
        class="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 via-blue-500 to-indigo-600 text-slate-950 shadow-md shadow-cyan-500/25 transition-transform duration-150 group-hover:scale-105 motion-reduce:transition-none"
      >
        <Layers class="h-5 w-5 stroke-[2.25]" />
      </span>
      <span class="text-sm font-extrabold tracking-wider text-white uppercase sm:text-base">
        Tech Playground
      </span>
    </a>

    <!-- Desktop Navigation -->
    <nav aria-label="Public website" class="hidden items-center gap-7 md:flex">
      {#each navLinks as link (link.label)}
        <a
          href={link.href}
          class="text-sm font-semibold text-slate-300 transition-colors hover:text-cyan-300 focus:outline-none focus-visible:text-cyan-300"
        >
          {link.label}
        </a>
      {/each}
    </nav>

    <!-- Desktop Right CTAs -->
    <div class="hidden items-center gap-3 md:flex">
      <a
        href="/explore"
        class="rounded-xl px-3.5 py-2 text-sm font-semibold text-slate-200 transition-colors hover:bg-white/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
      >
        Explore
      </a>
      <a
        href="/home"
        class="inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-4 py-2 text-sm font-extrabold text-slate-950 shadow-md shadow-cyan-400/20 transition-all hover:bg-cyan-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
      >
        <span>Enter Playground</span>
        <ArrowRight class="h-4 w-4" />
      </a>
    </div>

    <!-- Mobile Menu Toggle -->
    <button
      type="button"
      onclick={() => (isMobileOpen = !isMobileOpen)}
      aria-expanded={isMobileOpen}
      aria-label={isMobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
      class="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/80 text-slate-200 transition-colors hover:bg-slate-800 hover:text-white md:hidden"
    >
      {#if isMobileOpen}
        <X class="h-5 w-5" />
      {:else}
        <Menu class="h-5 w-5" />
      {/if}
    </button>
  </div>

  <!-- Mobile Navigation Panel -->
  {#if isMobileOpen}
    <nav
      aria-label="Mobile public navigation"
      class="border-t border-slate-800/80 bg-slate-950/98 px-4 pt-3 pb-5 md:hidden"
    >
      <div class="space-y-1">
        {#each navLinks as link (link.label)}
          <a
            href={link.href}
            onclick={() => (isMobileOpen = false)}
            class="block rounded-xl px-3.5 py-2.5 text-sm font-semibold text-slate-200 transition-colors hover:bg-slate-900 hover:text-cyan-300"
          >
            {link.label}
          </a>
        {/each}
      </div>

      <div class="mt-4 flex flex-col gap-2 border-t border-slate-800 pt-4">
        <a
          href="/home"
          onclick={() => (isMobileOpen = false)}
          class="inline-flex items-center justify-center gap-2 rounded-xl bg-cyan-400 px-4 py-2.5 text-sm font-extrabold text-slate-950"
        >
          <span>Enter Playground</span>
          <ArrowRight class="h-4 w-4" />
        </a>
        <a
          href="/explore"
          onclick={() => (isMobileOpen = false)}
          class="inline-flex items-center justify-center rounded-xl border border-slate-700 bg-slate-900 px-4 py-2 text-sm font-semibold text-slate-200"
        >
          Explore Worlds
        </a>
      </div>
    </nav>
  {/if}
</header>
