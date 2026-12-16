<script lang="ts">
  import { onMount } from 'svelte'
  import type { Component } from 'svelte'
  import LoadingState from '$lib/components/feedback/LoadingState.svelte'

  let BuilderComponent = $state<Component | null>(null)
  let loadError = $state<string | null>(null)

  onMount(async () => {
    try {
      const mod = await import('$lib/features/builder/VisualBuilderView.svelte')
      BuilderComponent = mod.default
    } catch (err) {
      loadError = err instanceof Error ? err.message : 'Failed to load Visual AI Builder.'
    }
  })
</script>

<svelte:head>
  <title>Visual AI Builder | Tech Playground</title>
</svelte:head>

{#if BuilderComponent}
  <BuilderComponent />
{:else if loadError}
  <div class="rounded-2xl border border-red-200 bg-red-50 p-6 text-sm text-red-800" role="alert">
    {loadError}
  </div>
{:else}
  <LoadingState message="Loading Visual AI Builder & Blockly workspace..." />
{/if}
