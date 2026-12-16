<script lang="ts">
  import type { Snippet } from 'svelte'
  import { cn } from '../../utils/cn'

  interface Props {
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger'
    size?: 'sm' | 'md' | 'lg'
    type?: 'button' | 'submit' | 'reset'
    disabled?: boolean
    ariaLabel?: string
    class?: string
    onclick?: (e: MouseEvent) => void
    children?: Snippet
  }

  const {
    variant = 'primary',
    size = 'md',
    type = 'button',
    disabled = false,
    ariaLabel,
    class: className = '',
    onclick,
    children,
  }: Props = $props()

  const variantClasses = {
    primary:
      'bg-blue-600 text-white hover:bg-blue-700 active:bg-blue-800 shadow-sm focus-visible:ring-blue-600',
    secondary:
      'bg-indigo-50 text-indigo-700 hover:bg-indigo-100 active:bg-indigo-200 focus-visible:ring-indigo-500',
    outline:
      'border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 active:bg-slate-100 focus-visible:ring-slate-400',
    ghost:
      'text-slate-600 hover:bg-slate-100 hover:text-slate-900 active:bg-slate-200 focus-visible:ring-slate-400',
    danger:
      'bg-red-600 text-white hover:bg-red-700 active:bg-red-800 shadow-sm focus-visible:ring-red-600',
  }

  const sizeClasses = {
    sm: 'px-2.5 py-1.5 text-xs font-medium rounded-lg gap-1.5',
    md: 'px-4 py-2 text-sm font-medium rounded-xl gap-2',
    lg: 'px-5 py-2.5 text-base font-semibold rounded-xl gap-2.5',
  }
</script>

<button
  {type}
  {disabled}
  aria-label={ariaLabel}
  class={cn(
    'inline-flex items-center justify-center transition-all duration-150',
    'focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2',
    'cursor-pointer select-none disabled:pointer-events-none disabled:opacity-50',
    variantClasses[variant],
    sizeClasses[size],
    className
  )}
  onclick={(e) => {
    if (disabled) {
      e.preventDefault()
      e.stopPropagation()
      return
    }
    onclick?.(e)
  }}
>
  {@render children?.()}
</button>
