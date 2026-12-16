<script lang="ts">
  import { page } from '$app/state'
  import { CornerDownRight } from '@lucide/svelte'
  import { navigationStore } from '$lib/stores/navigation.svelte'
  import { progressStore } from '$lib/stores/progress.svelte'
  import { getTotalCurriculumLessonCount } from '$lib/domains/curriculum'
  import { getDomainById } from '$lib/domains/registry'
  import { getDomainMetaBySlug, getDomainUrl } from '$lib/platform/routing'
  import { ACHIEVEMENT_DEFINITIONS } from '$lib/types/progress'
  import {
    DISCOVER_LINKS,
    LEARNING_BOTTOM_LINKS,
    LEARNING_TOP_LINKS,
    UNIVERSE_LINKS,
    isSidebarLinkActive,
  } from '$lib/platform/sidebar-config'
  import SidebarBrand from '../navigation/SidebarBrand.svelte'
  import SidebarToggle from '../navigation/SidebarToggle.svelte'
  import SidebarNavigationGroup from '../navigation/SidebarNavigationGroup.svelte'
  import SidebarNavigationItem from '../navigation/SidebarNavigationItem.svelte'
  import SidebarLabsAccordion from '../navigation/SidebarLabsAccordion.svelte'
  import SidebarProfile from '../navigation/SidebarProfile.svelte'
  import MobileNavigationDrawer from '../navigation/MobileNavigationDrawer.svelte'
  import { cn } from '$lib/utils/cn'

  const pathname = $derived(page.url.pathname)
  const hash = $derived(page.url.hash)

  const isCollapsed = $derived(navigationStore.isSidebarCollapsed)
  const isMobileOpen = $derived(navigationStore.isSidebarOpenMobile)
  const isLabsOpen = $derived(navigationStore.isPlaygroundOpen)

  const totalLessons = getTotalCurriculumLessonCount()
  const completedLessons = $derived(progressStore.data.completedModuleIds.length)
  const earnedBadgesCount = $derived(progressStore.data.earnedAchievementIds.length)
  const totalBadges = ACHIEVEMENT_DEFINITIONS.length

  // Contextual world shortcut derived directly from SvelteKit URL so domains never bleed
  const urlDomainSlug = $derived.by(() => {
    const match = pathname.match(/^\/learn\/([^/]+)/)
    return match ? match[1] : null
  })
  const urlDomainMeta = $derived(urlDomainSlug ? getDomainMetaBySlug(urlDomainSlug) : null)
  const isInsideDomainAdventure = $derived(urlDomainMeta !== null)
  const activeDomain = $derived(
    getDomainById(urlDomainMeta?.domainId ?? navigationStore.activeDomainId)
  )
  const activeDomainHref = $derived(
    getDomainUrl(urlDomainMeta?.domainId ?? navigationStore.activeDomainId)
  )

  function getBadgeForItem(itemId: string): string | undefined {
    if (itemId === 'my-adventures') return `${completedLessons}/${totalLessons}`
    if (itemId === 'achievements' && earnedBadgesCount > 0) {
      return `${earnedBadgesCount}/${totalBadges}`
    }
    return undefined
  }

  function handleMobileNavigate(): void {
    navigationStore.closeMobileSidebar()
  }
</script>

{#snippet navigationContent(collapsed: boolean, onNavigate?: () => void)}
  <nav class="space-y-4" aria-label="Primary">
    <!-- GROUP A: DISCOVER -->
    <SidebarNavigationGroup label="Discover" {collapsed}>
      {#each DISCOVER_LINKS as item (item.id)}
        <SidebarNavigationItem
          href={item.href}
          label={item.label}
          icon={item.icon}
          isActive={isSidebarLinkActive(pathname, hash, item)}
          prominent={item.prominent}
          {collapsed}
          {onNavigate}
        />
      {/each}
    </SidebarNavigationGroup>

    <!-- GROUP B: YOUR LEARNING -->
    <SidebarNavigationGroup label="Your Learning" {collapsed}>
      {#each LEARNING_TOP_LINKS as item (item.id)}
        <SidebarNavigationItem
          href={item.href}
          label={item.label}
          icon={item.icon}
          isActive={isSidebarLinkActive(pathname, hash, item)}
          badgeText={getBadgeForItem(item.id)}
          {collapsed}
          {onNavigate}
        />
      {/each}

      {#if !collapsed && isInsideDomainAdventure}
        <a
          href={activeDomainHref}
          onclick={() => onNavigate?.()}
          class="ml-5 flex items-center gap-2 rounded-lg border-l border-slate-800 py-1.5 pr-2.5 pl-3 text-xs font-medium text-cyan-300/90 transition-colors hover:bg-slate-900 hover:text-cyan-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
        >
          <CornerDownRight class="h-3.5 w-3.5 shrink-0 text-slate-500" />
          <span class="truncate">{activeDomain.shortName} Overview</span>
        </a>
      {/if}

      <SidebarLabsAccordion
        {pathname}
        isOpen={isLabsOpen}
        {collapsed}
        ontoggle={() => navigationStore.togglePlayground()}
        {onNavigate}
      />

      {#each LEARNING_BOTTOM_LINKS as item (item.id)}
        <SidebarNavigationItem
          href={item.href}
          label={item.label}
          icon={item.icon}
          isActive={isSidebarLinkActive(pathname, hash, item)}
          {collapsed}
          {onNavigate}
        />
      {/each}
    </SidebarNavigationGroup>

    <!-- GROUP C: MY UNIVERSE -->
    <SidebarNavigationGroup label="My Universe" {collapsed}>
      {#each UNIVERSE_LINKS as item (item.id)}
        <SidebarNavigationItem
          href={item.href}
          label={item.label}
          icon={item.icon}
          isActive={isSidebarLinkActive(pathname, hash, item)}
          badgeText={getBadgeForItem(item.id)}
          {collapsed}
          {onNavigate}
        />
      {/each}
    </SidebarNavigationGroup>
  </nav>
{/snippet}

<!-- DESKTOP SIDEBAR (Dark Futuristic Collapsible Navigation) -->
<aside
  aria-label="Main"
  data-collapsed={isCollapsed ? 'true' : 'false'}
  class={cn(
    'fixed inset-y-0 left-0 z-30 hidden flex-col border-r border-slate-800/90 bg-slate-950 text-slate-200 transition-[width] duration-200 ease-out motion-reduce:transition-none lg:flex',
    isCollapsed ? 'w-[72px]' : 'w-64'
  )}
>
  <!-- Top Brand + Desktop Collapse Toggle -->
  <div
    class={cn(
      'flex h-16 shrink-0 items-center border-b border-slate-800/90',
      isCollapsed ? 'flex-col justify-center gap-1 px-2 py-2' : 'justify-between gap-2 px-4'
    )}
  >
    <SidebarBrand collapsed={isCollapsed} />
    {#if !isCollapsed}
      <SidebarToggle
        collapsed={isCollapsed}
        ontoggle={() => navigationStore.toggleSidebarCollapsed()}
      />
    {/if}
  </div>

  {#if isCollapsed}
    <div class="flex justify-center border-b border-slate-800/70 py-2">
      <SidebarToggle
        collapsed={isCollapsed}
        ontoggle={() => navigationStore.toggleSidebarCollapsed()}
      />
    </div>
  {/if}

  <!-- Primary Navigation Groups -->
  <div
    class={cn(
      'flex-1 py-4',
      isCollapsed ? 'overflow-visible px-2' : 'overflow-y-auto px-3'
    )}
  >
    {@render navigationContent(isCollapsed)}
  </div>

  <!-- GROUP D: LEARNER PROFILE -->
  <SidebarProfile collapsed={isCollapsed} />
</aside>

<!-- MOBILE & TABLET NAVIGATION DRAWER -->
<MobileNavigationDrawer
  open={isMobileOpen}
  onclose={() => navigationStore.closeMobileSidebar()}
>
  {@render navigationContent(false, handleMobileNavigate)}

  {#snippet footer()}
    <SidebarProfile collapsed={false} onNavigate={handleMobileNavigate} />
  {/snippet}
</MobileNavigationDrawer>
