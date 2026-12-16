<script lang="ts">
  import type { Snippet } from 'svelte'

  interface Props {
    label: string
    collapsed?: boolean
    children?: Snippet
  }

  const { label, collapsed = false, children }: Props = $props()
</script>

<div class="space-y-1" role="group" aria-label={label}>
  {#if collapsed}
    <div class="mx-2 my-2 h-px bg-slate-800/90" aria-hidden="true"></div>
  {:else}
    <p class="px-3 pb-1 text-[10px] font-bold tracking-widest text-slate-500 uppercase">
      {label}
    </p>
  {/if}
  {@render children?.()}
</div>
