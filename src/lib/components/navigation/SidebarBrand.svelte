<script lang="ts">
  import { Layers } from '@lucide/svelte'
  import { cn } from '$lib/utils/cn'

  interface Props {
    collapsed?: boolean
    onNavigate?: () => void
  }

  const { collapsed = false, onNavigate }: Props = $props()
</script>

<a
  href="/home"
  onclick={() => onNavigate?.()}
  aria-label="Tech Playground Home"
  title={collapsed ? 'Tech Playground - Interactive Tech Ecosystem' : undefined}
  class={cn(
    'group flex items-center gap-3 rounded-xl transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950',
    collapsed ? 'justify-center p-1' : 'min-w-0 pr-1'
  )}
>
  <div
    class="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 via-blue-500 to-indigo-600 text-slate-950 shadow-md shadow-cyan-500/20 transition-transform duration-150 group-hover:scale-105 motion-reduce:transition-none"
  >
    <Layers class="h-5 w-5 stroke-[2.25]" />
  </div>

  {#if !collapsed}
    <div class="min-w-0">
      <span class="block truncate text-sm font-extrabold tracking-tight text-white">
        Tech Playground
      </span>
      <span class="block truncate text-[11px] font-medium text-slate-400">
        Interactive Tech Ecosystem
      </span>
    </div>
  {/if}
</a>
