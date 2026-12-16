<script lang="ts">
  import type { Snippet } from 'svelte'
  import { onMount } from 'svelte'
  import { goto } from '$app/navigation'
  import { page } from '$app/state'
  import '../app.css'
  import AppShell from '$lib/components/layout/AppShell.svelte'
  import { navigationStore } from '$lib/stores/navigation.svelte'
  import { progressStore } from '$lib/stores/progress.svelte'

  interface Props {
    children?: Snippet
  }

  const { children }: Props = $props()

  const PUBLIC_SITE_PATHS = new Set(['/', '/about', '/privacy', '/terms'])

  const isPublicWebsite = $derived.by(() => {
    const clean = page.url.pathname.replace(/\/+$/, '') || '/'
    return PUBLIC_SITE_PATHS.has(clean)
  })

  // Keep navigationStore synchronized with SvelteKit's file-based URL
  $effect(() => {
    navigationStore.syncFromPathname(page.url.pathname)
  })

  onMount(() => {
    progressStore.hydrate()
    navigationStore.setRouter((url: string) => {
      if (url !== page.url.pathname) {
        return goto(url)
      }
    })
    document.documentElement.dataset.hydrated = 'true'

    return () => {
      navigationStore.setRouter(null)
    }
  })
</script>

{#if isPublicWebsite}
  {@render children?.()}
{:else}
  <AppShell>
    {@render children?.()}
  </AppShell>
{/if}
