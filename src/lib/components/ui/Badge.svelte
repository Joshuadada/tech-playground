<script lang="ts">
  import type { Snippet } from 'svelte'
  import { cn } from '../../utils/cn'

  interface Props {
    variant?: 'default' | 'info' | 'success' | 'warning' | 'neutral'
    size?: 'sm' | 'md'
    class?: string
    children?: Snippet
  }

  const { variant = 'default', size = 'sm', class: className = '', children }: Props = $props()

  const variantClasses = {
    default: 'bg-blue-50 text-blue-700 border-blue-200/60',
    info: 'bg-indigo-50 text-indigo-700 border-indigo-200/60',
    success: 'bg-emerald-50 text-emerald-800 border-emerald-200/60',
    warning: 'bg-amber-50 text-amber-900 border-amber-200/60',
    neutral: 'bg-slate-100 text-slate-700 border-slate-200/80',
  }

  const sizeClasses = {
    sm: 'text-xs px-2 py-0.5 rounded-full font-medium',
    md: 'text-xs px-2.5 py-1 rounded-full font-semibold',
  }
</script>

<span
  class={cn(
    'inline-flex items-center gap-1 border font-medium transition-colors',
    variantClasses[variant],
    sizeClasses[size],
    className
  )}
>
  {@render children?.()}
</span>
