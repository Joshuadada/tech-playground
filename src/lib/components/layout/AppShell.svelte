<script lang="ts">
  import { onMount, type Snippet } from 'svelte'
  import { page } from '$app/state'
  import { navigationStore } from '$lib/stores/navigation.svelte'
  import { audioManager } from '$lib/features/audio/audio-manager.svelte'
  import { initExperienceCoordinator } from '$lib/features/experience/experience-coordinator'
  import { cn } from '$lib/utils/cn'
  import Header from './Header.svelte'
  import Sidebar from './Sidebar.svelte'
  import OnboardingModal from '../onboarding/OnboardingModal.svelte'
  import ToastContainer from '$lib/features/notifications/ToastContainer.svelte'
  import AchievementCelebration from '$lib/features/notifications/AchievementCelebration.svelte'
  import PipFloatingCompanion from '$lib/features/companion/PipFloatingCompanion.svelte'

  interface Props {
    children?: Snippet
  }

  const { children }: Props = $props()
  const isCollapsed = $derived(navigationStore.isSidebarCollapsed)

  // Context-aware soundtrack sync: smoothly crossfades on world changes, never restarts within the same world
  $effect(() => {
    audioManager.syncThemeForPathname(page.url.pathname)
  })

  onMount(() => {
    navigationStore.hydrateSidebarPreference()
    audioManager.hydrate()
    const stopCoordinator = initExperienceCoordinator()

    const handleFirstGesture = () => {
      audioManager.unlockOnUserGesture()
    }
    window.addEventListener('pointerdown', handleFirstGesture, { once: true })
    window.addEventListener('keydown', handleFirstGesture, { once: true })

    return () => {
      window.removeEventListener('pointerdown', handleFirstGesture)
      window.removeEventListener('keydown', handleFirstGesture)
      stopCoordinator()
      audioManager.stopAmbient()
    }
  })
</script>

<div
  class="min-h-screen bg-slate-50 font-sans text-slate-900 antialiased selection:bg-blue-100 selection:text-blue-900"
>
  <a href="#main-content" class="skip-link">Skip to main content</a>

  <Sidebar />

  <div
    class={cn(
      'flex min-w-0 flex-1 flex-col transition-[padding] duration-200 ease-out motion-reduce:transition-none',
      isCollapsed ? 'lg:pl-[72px]' : 'lg:pl-64'
    )}
  >
    <Header />

    <main class="flex-1 px-4 py-6 sm:px-8 sm:py-8" id="main-content" tabindex="-1">
      <div class="mx-auto max-w-7xl">
        {@render children?.()}
      </div>
    </main>
  </div>

  <ToastContainer />
  <AchievementCelebration />
  <PipFloatingCompanion />
  <OnboardingModal />
</div>
