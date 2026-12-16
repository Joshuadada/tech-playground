<script lang="ts">
  import {
    House,
    Compass,
    Map,
    FlaskConical,
    FolderKanban,
    UserRound,
    Trophy,
    BarChart3,
  } from '@lucide/svelte'
  import type { SidebarIconKey } from '$lib/platform/sidebar-config'
  import { cn } from '$lib/utils/cn'

  interface Props {
    href: string
    label: string
    icon: SidebarIconKey
    isActive: boolean
    collapsed?: boolean
    prominent?: boolean
    badgeText?: string
    onNavigate?: () => void
  }

  const {
    href,
    label,
    icon,
    isActive,
    collapsed = false,
    prominent = false,
    badgeText,
    onNavigate,
  }: Props = $props()

  const IconComponent = $derived.by(() => {
    switch (icon) {
      case 'house':
        return House
      case 'compass':
        return Compass
      case 'map':
        return Map
      case 'flask':
        return FlaskConical
      case 'folder':
        return FolderKanban
      case 'user':
        return UserRound
      case 'trophy':
        return Trophy
      case 'chart':
        return BarChart3
    }
  })
</script>

<a
  {href}
  onclick={() => onNavigate?.()}
  aria-current={isActive ? 'page' : undefined}
  aria-label={collapsed ? label : undefined}
  title={collapsed ? label : undefined}
  class={cn(
    'group relative flex items-center rounded-xl text-sm font-medium transition-all duration-150 motion-reduce:transition-none',
    'focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950',
    collapsed ? 'justify-center px-2 py-2.5' : 'justify-between gap-3 px-3 py-2.5',
    isActive
      ? 'bg-cyan-500/15 font-semibold text-white ring-1 ring-cyan-400/30'
      : prominent
        ? 'bg-slate-900/90 text-slate-100 ring-1 ring-slate-800 hover:bg-slate-800/90 hover:text-white hover:ring-cyan-500/30'
        : 'text-slate-300 hover:bg-slate-900/90 hover:text-white'
  )}
>
  <!-- Non-colour active indicator bar -->
  {#if isActive}
    <span
      class="absolute top-2 bottom-2 left-0 w-1 rounded-r-full bg-cyan-400"
      aria-hidden="true"
    ></span>
  {/if}

  <span class={cn('flex min-w-0 items-center', collapsed ? 'justify-center' : 'gap-3')}>
    <IconComponent
      class={cn(
        'h-[18px] w-[18px] shrink-0 transition-transform duration-150 group-hover:scale-105 motion-reduce:transition-none',
        isActive
          ? 'text-cyan-300'
          : prominent
            ? 'text-cyan-400 group-hover:text-cyan-300'
            : 'text-slate-400 group-hover:text-cyan-300'
      )}
    />
    {#if !collapsed}
      <span class="truncate leading-tight">{label}</span>
    {/if}
  </span>

  {#if !collapsed && badgeText}
    <span
      class={cn(
        'shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold tracking-wide',
        isActive
          ? 'bg-cyan-400/20 text-cyan-200'
          : 'bg-slate-800 text-slate-300 group-hover:bg-slate-700'
      )}
    >
      {badgeText}
    </span>
  {/if}

  <!-- Accessible hover/focus tooltip when collapsed on desktop -->
  {#if collapsed}
    <span
      role="tooltip"
      class="pointer-events-none absolute left-full z-50 ml-3 hidden whitespace-nowrap rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-xs font-semibold text-white shadow-xl group-hover:block group-focus-visible:block"
    >
      {label}
      {#if badgeText}
        <span class="ml-1.5 text-cyan-300">({badgeText})</span>
      {/if}
    </span>
  {/if}
</a>
