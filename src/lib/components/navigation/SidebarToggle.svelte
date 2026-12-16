<script lang="ts">
  import { PanelLeftClose, PanelLeftOpen } from '@lucide/svelte'

  interface Props {
    collapsed: boolean
    ontoggle: () => void
  }

  const { collapsed, ontoggle }: Props = $props()
</script>

<button
  type="button"
  onclick={ontoggle}
  aria-expanded={!collapsed}
  aria-label={collapsed ? 'Expand navigation sidebar' : 'Collapse navigation sidebar'}
  title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
  class="hidden h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-800/80 bg-slate-900/70 text-slate-400 transition-colors hover:border-slate-700 hover:bg-slate-800 hover:text-cyan-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 lg:inline-flex"
>
  {#if collapsed}
    <PanelLeftOpen class="h-4 w-4" />
  {:else}
    <PanelLeftClose class="h-4 w-4" />
  {/if}
</button>
