<script lang="ts">
  import type { Snippet } from 'svelte'
  import Header from './Header.svelte'
  import Sidebar from './Sidebar.svelte'
  import OnboardingModal from '../onboarding/OnboardingModal.svelte'

  interface Props {
    children?: Snippet
  }

  const { children }: Props = $props()
</script>

<div
  class="min-h-screen bg-slate-50 font-sans text-slate-900 antialiased selection:bg-blue-100 selection:text-blue-900"
>
  <a href="#main-content" class="skip-link">Skip to main content</a>

  <Sidebar />

  <div class="flex min-w-0 flex-1 flex-col lg:pl-72">
    <Header />

    <main class="flex-1 px-4 py-6 sm:px-8 sm:py-8" id="main-content" tabindex="-1">
      <div class="mx-auto max-w-7xl">
        {@render children?.()}
      </div>
    </main>
  </div>

  <OnboardingModal />
</div>
