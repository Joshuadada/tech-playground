<script lang="ts">
  import { page } from '$app/state'
  import { Menu, RotateCcw, Compass } from '@lucide/svelte'
  import { navigationStore } from '../../stores/navigation.svelte'
  import { progressStore } from '../../stores/progress.svelte'
  import { getBreadcrumbsForPathname } from '../../platform/routing'
  import AudioSettingsMenu from '$lib/features/audio/AudioSettingsMenu.svelte'
  import Button from '../ui/Button.svelte'

  const breadcrumbs = $derived(getBreadcrumbsForPathname(page.url.pathname, page.url.hash))
</script>

<header
  class="sticky top-0 z-30 flex h-14 w-full items-center justify-between border-b border-slate-200/80 bg-white/95 px-4 backdrop-blur-md sm:px-8"
>
  <!-- Left: Mobile Menu & URL-Derived Breadcrumb -->
  <div class="flex min-w-0 items-center gap-3">
    <button
      type="button"
      class="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
      onclick={() => navigationStore.toggleMobileSidebar()}
      aria-label="Open navigation menu"
    >
      <Menu class="h-5 w-5" />
    </button>

    <nav aria-label="Breadcrumb" class="flex min-w-0 flex-wrap items-center gap-1.5 text-xs">
      <a
        href="/home"
        class="font-semibold text-slate-400 transition-colors hover:text-slate-700 focus:outline-none focus-visible:underline"
      >
        Tech Playground
      </a>
      {#each breadcrumbs as crumb, idx (crumb.label + idx)}
        <span class="text-slate-300" aria-hidden="true">/</span>
        {#if crumb.href && idx < breadcrumbs.length - 1}
          <a
            href={crumb.href}
            class="font-semibold text-slate-600 transition-colors hover:text-blue-600 focus:outline-none focus-visible:underline"
          >
            {crumb.label}
          </a>
        {:else}
          <span
            aria-current="page"
            class="truncate font-semibold {idx === breadcrumbs.length - 1 && breadcrumbs.length > 1
              ? 'text-blue-700'
              : 'text-slate-800'}"
          >
            {crumb.label}
          </span>
        {/if}
      {/each}
    </nav>
  </div>

  <!-- Right: Audio Controls, Quick Tour & Reset -->
  <div class="flex shrink-0 items-center gap-1.5">
    <AudioSettingsMenu />

    <Button
      variant="ghost"
      size="sm"
      onclick={() => progressStore.openOnboarding()}
      ariaLabel="Open quick orientation tour"
      class="text-xs text-slate-600"
    >
      <Compass class="h-3.5 w-3.5 text-blue-600" />
      <span class="hidden sm:inline">Quick Tour</span>
    </Button>

    <Button
      variant="ghost"
      size="sm"
      onclick={() => {
        if (confirm('Reset your local learning progress back to starting state?')) {
          progressStore.resetProgress()
        }
      }}
      ariaLabel="Reset local learner state"
      class="text-xs text-slate-500"
    >
      <RotateCcw class="h-3.5 w-3.5 text-slate-400" />
      <span class="hidden md:inline">Reset Progress</span>
    </Button>
  </div>
</header>
