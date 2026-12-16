<script lang="ts">
  import {
    X,
    Layers,
    BookOpen,
    ChevronDown,
    CheckCircle2,
    FlaskConical,
  } from '@lucide/svelte'
  import {
    NAVIGATION_ITEMS,
    PLAYGROUND_TOOL_IDS,
    navigationStore,
  } from '../../stores/navigation.svelte'
  import { progressStore } from '../../stores/progress.svelte'
  import { GUIDED_MODULES } from '../../data/guided-curriculum'
  import { ACTIVE_DOMAINS, PLAYGROUND_LABS } from '../../domains/registry'
  import {
    getDomainLessons,
    getTotalCurriculumLessonCount,
  } from '../../domains/curriculum'
  import type { ActiveDomainId } from '../../types/domain'
  import NavItem from '../navigation/NavItem.svelte'
  import { cn } from '../../utils/cn'

  const activeSection = $derived(navigationStore.currentSection)
  const activeDomainId = $derived(navigationStore.activeDomainId)
  const activeLessonId = $derived(navigationStore.activeLessonId)
  const activeModuleId = $derived(navigationStore.activeModuleId)
  const isMobileOpen = $derived(navigationStore.isSidebarOpenMobile)
  const isGuidedOpen = $derived(navigationStore.isGuidedLearningOpen)
  const isPlaygroundOpen = $derived(navigationStore.isPlaygroundOpen)
  const completedModuleIds = $derived(progressStore.data.completedModuleIds)
  const totalLessons = getTotalCurriculumLessonCount()
  const completedTotal = $derived(completedModuleIds.length)
  const earnedBadgesCount = $derived(progressStore.data.earnedAchievementIds.length)

  const homeItem = NAVIGATION_ITEMS.find((i) => i.id === 'dashboard')!
  const exploreItem = NAVIGATION_ITEMS.find((i) => i.id === 'explore')!
  const projectsItem = NAVIGATION_ITEMS.find((i) => i.id === 'projects')!
  const progressItem = NAVIGATION_ITEMS.find((i) => i.id === 'progress')!
  const passportItem = NAVIGATION_ITEMS.find((i) => i.id === 'passport')!

  const isGuidedActive = $derived(activeSection === 'learning')
  const isPlaygroundActive = $derived(PLAYGROUND_TOOL_IDS.includes(activeSection))

  const activeDomainLessonItems = $derived.by(() => {
    if (activeDomainId === 'ai-ml') {
      return GUIDED_MODULES.map((m) => ({
        id: m.id,
        number: m.number,
        shortTitle: m.shortTitle,
        isCurrent: isGuidedActive && activeModuleId === m.id,
      }))
    }
    return getDomainLessons(activeDomainId).map((l) => ({
      id: l.id,
      number: l.number,
      shortTitle: l.shortTitle,
      isCurrent: isGuidedActive && activeLessonId === l.id,
    }))
  })

  function handleSelectDomain(domainId: ActiveDomainId): void {
    navigationStore.selectDomain(domainId)
  }
</script>

<!-- Mobile backdrop -->
{#if isMobileOpen}
  <div
    class="fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-xs transition-opacity lg:hidden"
    onclick={() => navigationStore.closeMobileSidebar()}
    onkeydown={(e) => e.key === 'Escape' && navigationStore.closeMobileSidebar()}
    role="button"
    tabindex="0"
    aria-label="Close navigation overlay"
  ></div>
{/if}

<aside
  class={cn(
    'fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-slate-200/80 bg-white transition-transform duration-300 ease-in-out lg:z-30 lg:translate-x-0',
    isMobileOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full'
  )}
  aria-label="Main"
>
  <!-- Brand Header -->
  <div class="flex h-18 items-center justify-between border-b border-slate-100 px-6">
    <button
      type="button"
      class="flex items-center gap-3 rounded-xl text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
      onclick={() => navigationStore.navigate('dashboard')}
    >
      <div
        class="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-teal-600 text-white shadow-xs"
      >
        <Layers class="h-5.5 w-5.5" />
      </div>
      <div>
        <div class="flex items-center gap-1.5">
          <span class="text-base font-bold tracking-tight text-slate-900">Tech Playground</span>
        </div>
        <p class="text-xs font-medium text-slate-500">Interactive Tech Ecosystem</p>
      </div>
    </button>

    <button
      type="button"
      class="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600 lg:hidden"
      onclick={() => navigationStore.closeMobileSidebar()}
      aria-label="Close navigation sidebar"
    >
      <X class="h-5 w-5" />
    </button>
  </div>

  <!-- Grouped Multi-Domain Navigation: Discover / Learn / Create / My Journey -->
  <div class="flex-1 overflow-y-auto px-4 py-4">
    <nav class="space-y-4" aria-label="Primary">
      <!-- DISCOVER -->
      <div class="space-y-1">
        <p class="px-3 text-[10px] font-bold tracking-wider text-slate-400 uppercase">Discover</p>
        <NavItem
          item={homeItem}
          isActive={activeSection === 'dashboard'}
          onselect={(id) => navigationStore.navigate(id)}
        />
        <NavItem
          item={exploreItem}
          isActive={activeSection === 'explore'}
          onselect={(id) => navigationStore.navigate(id)}
        />
      </div>

      <!-- LEARN -->
      <div class="space-y-1">
        <p class="px-3 text-[10px] font-bold tracking-wider text-slate-400 uppercase">Learn</p>
        <button
          type="button"
          aria-expanded={isGuidedOpen}
          aria-controls="sidebar-guided-modules"
          class={cn(
            'group flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm font-medium transition-all duration-150',
            'focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2',
            isGuidedActive
              ? 'bg-blue-50 font-semibold text-blue-700 ring-1 ring-blue-200/80'
              : 'text-slate-700 hover:bg-slate-100/90 hover:text-slate-900'
          )}
          onclick={() => navigationStore.toggleGuidedLearning()}
        >
          <div class="flex min-w-0 items-center gap-3">
            <BookOpen
              class={cn(
                'h-5 w-5 shrink-0',
                isGuidedActive ? 'text-blue-600' : 'text-blue-500 group-hover:text-blue-600'
              )}
            />
            <div class="min-w-0">
              <span class="block truncate leading-tight">Learn</span>
              <span class="block text-[10px] font-semibold text-slate-400">
                {completedTotal}/{totalLessons} lessons done
              </span>
            </div>
          </div>

          <ChevronDown
            class={cn(
              'h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200',
              isGuidedOpen && 'rotate-180 text-blue-600'
            )}
          />
        </button>

        {#if isGuidedOpen}
          <div id="sidebar-guided-modules" class="mt-2 space-y-2 pl-2">
            <!-- Domain Pill Switcher -->
            <div class="grid grid-cols-2 gap-1 rounded-xl bg-slate-100/80 p-1">
              {#each ACTIVE_DOMAINS as dom (dom.id)}
                <button
                  type="button"
                  onclick={() => handleSelectDomain(dom.id as ActiveDomainId)}
                  class={cn(
                    'rounded-lg px-2 py-1 text-[11px] font-semibold transition-colors',
                    activeDomainId === dom.id
                      ? 'bg-white text-slate-900 shadow-2xs'
                      : 'text-slate-500 hover:text-slate-800'
                  )}
                >
                  {dom.shortName}
                </button>
              {/each}
            </div>

            <!-- Lesson Sequence for Selected Domain -->
            <ol class="ml-2 space-y-1 border-l-2 border-blue-100 pl-3">
              {#each activeDomainLessonItems as item (item.id)}
                {@const isCompleted = completedModuleIds.includes(item.id)}
                <li>
                  <button
                    type="button"
                    aria-current={item.isCurrent ? 'page' : undefined}
                    onclick={() =>
                      navigationStore.navigateToDomainLesson(activeDomainId, item.id)}
                    class={cn(
                      'flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-xs font-medium transition-colors',
                      'focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600',
                      item.isCurrent
                        ? 'bg-blue-600 font-semibold text-white shadow-2xs'
                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                    )}
                  >
                    {#if isCompleted}
                      <CheckCircle2
                        class={cn(
                          'h-4 w-4 shrink-0',
                          item.isCurrent ? 'text-emerald-200' : 'text-emerald-600'
                        )}
                        aria-label="Completed"
                      />
                    {:else}
                      <span
                        class={cn(
                          'flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-[10px] font-semibold',
                          item.isCurrent
                            ? 'bg-white/20 text-white'
                            : 'bg-slate-200/80 text-slate-600'
                        )}
                      >
                        {item.number}
                      </span>
                    {/if}
                    <span class="truncate">{item.shortTitle}</span>
                  </button>
                </li>
              {/each}
            </ol>
          </div>
        {/if}
      </div>

      <!-- CREATE -->
      <div class="space-y-1">
        <p class="px-3 text-[10px] font-bold tracking-wider text-slate-400 uppercase">Create</p>
        <button
          type="button"
          aria-expanded={isPlaygroundOpen}
          aria-controls="sidebar-playground-labs"
          class={cn(
            'group flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm font-medium transition-all duration-150',
            'focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2',
            isPlaygroundActive
              ? 'bg-blue-50 font-semibold text-blue-700 ring-1 ring-blue-200/80'
              : 'text-slate-700 hover:bg-slate-100/90 hover:text-slate-900'
          )}
          onclick={() => navigationStore.togglePlayground()}
        >
          <div class="flex min-w-0 items-center gap-3">
            <FlaskConical
              class={cn(
                'h-5 w-5 shrink-0',
                isPlaygroundActive ? 'text-blue-600' : 'text-teal-600 group-hover:text-blue-600'
              )}
            />
            <div class="min-w-0">
              <span class="block truncate leading-tight">Playground</span>
              <span class="block text-[10px] font-semibold text-slate-400">
                {PLAYGROUND_LABS.length} interactive labs
              </span>
            </div>
          </div>

          <ChevronDown
            class={cn(
              'h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200',
              isPlaygroundOpen && 'rotate-180 text-blue-600'
            )}
          />
        </button>

        {#if isPlaygroundOpen}
          <ul
            id="sidebar-playground-labs"
            class="mt-1.5 ml-4 space-y-1 border-l-2 border-slate-100 pl-3"
          >
            <li>
              <button
                type="button"
                aria-current={activeSection === 'playground' ? 'page' : undefined}
                onclick={() => navigationStore.navigate('playground')}
                class={cn(
                  'flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-left text-xs font-medium transition-colors',
                  activeSection === 'playground'
                    ? 'bg-slate-900 font-semibold text-white'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                )}
              >
                <span>All Playgrounds</span>
              </button>
            </li>
            {#each PLAYGROUND_LABS as lab (lab.id)}
              {@const isCurrent = activeSection === lab.targetSection}
              <li>
                <button
                  type="button"
                  aria-current={isCurrent ? 'page' : undefined}
                  onclick={() => navigationStore.navigate(lab.targetSection)}
                  class={cn(
                    'flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-xs font-medium transition-colors',
                    isCurrent
                      ? 'bg-blue-600 font-semibold text-white shadow-2xs'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  )}
                >
                  <span class="truncate">{lab.shortTitle}</span>
                </button>
              </li>
            {/each}
          </ul>
        {/if}
      </div>

      <!-- 5. Projects -->
      <div class="pt-1">
        <NavItem
          item={projectsItem}
          isActive={activeSection === 'projects'}
          onselect={(id) => navigationStore.navigate(id)}
        />
      </div>

      <!-- MY JOURNEY -->
      <div class="space-y-1 border-t border-slate-100 pt-3">
        <p class="px-3 text-[10px] font-bold tracking-wider text-slate-400 uppercase">My Journey</p>
        <NavItem
          item={passportItem}
          isActive={activeSection === 'passport'}
          onselect={(id) => navigationStore.navigate(id)}
        />
        <NavItem
          item={{
            ...progressItem,
            badge: earnedBadgesCount > 0 ? `${earnedBadgesCount} ★` : undefined,
          }}
          isActive={activeSection === 'progress'}
          onselect={(id) => navigationStore.navigate(id)}
        />
      </div>
    </nav>
  </div>
</aside>
