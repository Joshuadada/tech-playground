<script lang="ts">
  import { onMount, type Snippet } from 'svelte'
  import { navigationStore } from '$lib/stores/navigation.svelte'
  import { cn } from '$lib/utils/cn'
  import Header from './Header.svelte'
  import Sidebar from './Sidebar.svelte'
  import OnboardingModal from '../onboarding/OnboardingModal.svelte'

  interface Props {
    children?: Snippet
  }

  const { children }: Props = $props()
  const isCollapsed = $derived(navigationStore.isSidebarCollapsed)

  onMount(() => {
    navigationStore.hydrateSidebarPreference()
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

  <OnboardingModal />
</div>
