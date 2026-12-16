<script lang="ts">
  import {
    LayoutDashboard,
    Compass,
    BookOpen,
    Blocks,
    Network,
    FlaskConical,
    FolderKanban,
    Trophy,
    UserCheck,
    Code2,
    Database,
    ShieldCheck,
  } from '@lucide/svelte'
  import type { NavigationItem } from '../../types/navigation'
  import Badge from '../ui/Badge.svelte'
  import { cn } from '../../utils/cn'

  interface Props {
    item: NavigationItem
    isActive: boolean
    onselect: (id: NavigationItem['id']) => void
  }

  const { item, isActive, onselect }: Props = $props()

  const icons = {
    LayoutDashboard,
    Compass,
    BookOpen,
    Blocks,
    Network,
    FlaskConical,
    FolderKanban,
    Trophy,
    UserCheck,
    Code2,
    Database,
    ShieldCheck,
  }

  const IconComponent = $derived(icons[item.iconName] ?? LayoutDashboard)
</script>

<button
  type="button"
  aria-current={isActive ? 'page' : undefined}
  class={cn(
    'group flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm font-medium transition-all duration-150',
    'focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2',
    isActive
      ? 'bg-blue-600 font-semibold text-white shadow-xs'
      : 'text-slate-600 hover:bg-slate-100/90 hover:text-slate-900'
  )}
  onclick={() => onselect(item.id)}
>
  <div class="flex min-w-0 items-center gap-3">
    <IconComponent
      class={cn(
        'h-5 w-5 shrink-0 transition-transform duration-150 group-hover:scale-105',
        isActive ? 'text-white' : 'text-slate-500 group-hover:text-slate-700'
      )}
    />
    <span class="truncate">{item.label}</span>
  </div>

  {#if item.badge}
    <Badge
      variant={isActive ? 'neutral' : 'info'}
      class={cn(
        'shrink-0 px-1.5 py-0 text-[10px]',
        isActive && 'border-white/20 bg-white/20 text-white'
      )}
    >
      {item.badge}
    </Badge>
  {/if}
</button>
