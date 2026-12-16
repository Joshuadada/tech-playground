<script lang="ts">
  import type { Snippet } from 'svelte'
  import { cn } from '../../utils/cn'

  interface Props {
    title: string
    description?: string
    class?: string
    badge?: Snippet
    actions?: Snippet
  }

  const { title, description, class: className = '', badge, actions }: Props = $props()
</script>

<div
  class={cn('mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between', className)}
>
  <div class="space-y-1">
    <div class="flex items-center gap-2.5">
      <h1 class="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
        {title}
      </h1>
      {#if badge}
        {@render badge()}
      {/if}
    </div>
    {#if description}
      <p class="max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
        {description}
      </p>
    {/if}
  </div>

  {#if actions}
    <div class="flex items-center gap-3">
      {@render actions()}
    </div>
  {/if}
</div>
