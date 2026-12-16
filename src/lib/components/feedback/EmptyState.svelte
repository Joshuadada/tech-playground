<script lang="ts">
  import type { Snippet } from 'svelte'
  import { cn } from '../../utils/cn'

  interface Props {
    title: string
    description: string
    iconSnippet?: Snippet
    actionSnippet?: Snippet
    class?: string
  }

  const { title, description, iconSnippet, actionSnippet, class: className = '' }: Props = $props()
</script>

<div
  class={cn(
    'flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-200 bg-white/70 p-8 text-center sm:p-12',
    className
  )}
>
  {#if iconSnippet}
    <div
      class="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600"
    >
      {@render iconSnippet()}
    </div>
  {/if}

  <h3 class="text-lg font-semibold text-slate-800">{title}</h3>
  <p class="mt-1.5 max-w-md text-sm leading-relaxed text-slate-500">
    {description}
  </p>

  {#if actionSnippet}
    <div class="mt-6">
      {@render actionSnippet()}
    </div>
  {/if}
</div>
