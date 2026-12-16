<script lang="ts">
  import { page } from '$app/state'
  import { ArrowLeft, Compass, Home } from '@lucide/svelte'
  import MascotPip from '$lib/components/illustrations/MascotPip.svelte'
  import Button from '$lib/components/ui/Button.svelte'
  import { navigationStore } from '$lib/stores/navigation.svelte'
</script>

<svelte:head>
  <title>{page.status} - Page Not Found | Tech Playground</title>
</svelte:head>

<section
  aria-labelledby="error-page-heading"
  class="mx-auto my-8 max-w-2xl rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-2xs"
>
  <div class="flex justify-center">
    <MascotPip mood="curious" size="lg" label="Pip looking for the missing page" />
  </div>

  <p class="mt-4 text-xs font-bold tracking-wider text-blue-600 uppercase">
    Error {page.status}
  </p>
  <h1 id="error-page-heading" class="mt-1 text-2xl font-extrabold text-slate-900 sm:text-3xl">
    {page.status === 404 ? 'We could not find that page' : 'Something went wrong'}
  </h1>
  <p class="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-600">
    {page.error?.message ??
      'The learning domain, lesson, or project URL you visited does not exist or may have moved.'}
  </p>

  <div class="mt-6 flex flex-wrap items-center justify-center gap-3">
    <Button variant="primary" size="md" onclick={() => navigationStore.navigate('dashboard')}>
      <Home class="h-4 w-4" />
      <span>Back to Home</span>
    </Button>

    <Button variant="outline" size="md" onclick={() => navigationStore.navigate('explore')}>
      <Compass class="h-4 w-4 text-blue-600" />
      <span>Explore Domains</span>
    </Button>

    <Button
      variant="ghost"
      size="md"
      onclick={() => {
        if (typeof window !== 'undefined') window.history.back()
      }}
    >
      <ArrowLeft class="h-4 w-4" />
      <span>Go Back</span>
    </Button>
  </div>
</section>
