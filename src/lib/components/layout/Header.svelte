<script lang="ts">
  import { Menu, RotateCcw, Compass } from '@lucide/svelte'
  import { navigationStore } from '../../stores/navigation.svelte'
  import { progressStore } from '../../stores/progress.svelte'
  import { getGuidedModuleById } from '../../data/guided-curriculum'
  import { getDomainLessonById } from '../../domains/curriculum'
  import { getDomainById } from '../../domains/registry'
  import Button from '../ui/Button.svelte'

  const activeItem = $derived(navigationStore.getActiveItem())
  const activeDomain = $derived(getDomainById(navigationStore.activeDomainId))

  const activeLessonLabel = $derived.by(() => {
    if (navigationStore.currentSection !== 'learning') return null
    if (navigationStore.activeDomainId === 'ai-ml') {
      const mod = getGuidedModuleById(navigationStore.activeModuleId)
      return `${activeDomain.shortName} • Lesson ${mod.number}: ${mod.shortTitle}`
    }
    const lesson = getDomainLessonById(navigationStore.activeLessonId)
    if (!lesson) return activeDomain.shortName
    return `${activeDomain.shortName} • Lesson ${lesson.number}: ${lesson.shortTitle}`
  })
</script>

<header
  class="sticky top-0 z-30 flex h-14 w-full items-center justify-between border-b border-slate-200/80 bg-white/95 px-4 backdrop-blur-md sm:px-8"
>
  <!-- Left: Mobile Menu & Breadcrumb -->
  <div class="flex min-w-0 items-center gap-3">
    <button
      type="button"
      class="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
      onclick={() => navigationStore.toggleMobileSidebar()}
      aria-label="Open navigation menu"
    >
      <Menu class="h-5 w-5" />
    </button>

    <div class="flex min-w-0 flex-wrap items-center gap-2 text-xs">
      <span class="font-semibold text-slate-400">Tech Playground</span>
      <span class="text-slate-300">/</span>
      <span class="font-semibold text-slate-700">{activeItem.label}</span>
      {#if activeLessonLabel}
        <span class="text-slate-300">/</span>
        <span class="truncate font-medium text-blue-600">
          {activeLessonLabel}
        </span>
      {/if}
    </div>
  </div>

  <!-- Right: Quick Tour & Reset -->
  <div class="flex shrink-0 items-center gap-1.5">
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
