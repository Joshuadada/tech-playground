<script lang="ts">
  import type { Snippet } from 'svelte'
  import { cn } from '../../utils/cn'

  interface Props {
    interactive?: boolean
    padding?: 'none' | 'sm' | 'md' | 'lg'
    class?: string
    onclick?: (e: MouseEvent) => void
    children?: Snippet
  }

  const {
    interactive = false,
    padding = 'md',
    class: className = '',
    onclick,
    children,
  }: Props = $props()

  const paddingClasses = {
    none: 'p-0',
    sm: 'p-3 sm:p-4',
    md: 'p-5 sm:p-6',
    lg: 'p-6 sm:p-8',
  }
</script>

<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
<div
  role={interactive ? 'button' : undefined}
  tabindex={interactive ? 0 : undefined}
  class={cn(
    'rounded-2xl border border-slate-200/80 bg-white shadow-xs transition-all duration-200',
    paddingClasses[padding],
    interactive &&
      'cursor-pointer hover:border-blue-300 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2',
    className
  )}
  {onclick}
  onkeydown={(e) => {
    if (interactive && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault()
      onclick?.(e as unknown as MouseEvent)
    }
  }}
>
  {@render children?.()}
</div>
