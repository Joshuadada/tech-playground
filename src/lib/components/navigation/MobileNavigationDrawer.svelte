<script lang="ts">
  import type { Snippet } from 'svelte'
  import { X } from '@lucide/svelte'
  import SidebarBrand from './SidebarBrand.svelte'

  interface Props {
    open: boolean
    onclose: () => void
    children?: Snippet
    footer?: Snippet
  }

  const { open, onclose, children, footer }: Props = $props()

  $effect(() => {
    if (!open || typeof document === 'undefined') return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeydown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onclose()
      }
    }
    window.addEventListener('keydown', handleKeydown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeydown)
    }
  })
</script>

{#if open}
  <div
    class="fixed inset-0 z-50 flex lg:hidden"
    role="dialog"
    aria-modal="true"
    aria-label="Mobile navigation"
  >
    <!-- Backdrop Overlay -->
    <div
      class="fixed inset-0 bg-slate-950/70 backdrop-blur-xs transition-opacity motion-reduce:transition-none"
      onclick={onclose}
      aria-hidden="true"
    ></div>

    <!-- Drawer Panel -->
    <div
      class="relative z-10 flex h-full w-72 max-w-[85vw] flex-col border-r border-slate-800 bg-slate-950 text-slate-200 shadow-2xl"
    >
      <div class="flex h-16 items-center justify-between border-b border-slate-800/90 px-4">
        <SidebarBrand collapsed={false} onNavigate={onclose} />
        <button
          type="button"
          onclick={onclose}
          aria-label="Close navigation sidebar"
          class="flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-slate-800 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
        >
          <X class="h-5 w-5" />
        </button>
      </div>

      <div class="flex-1 overflow-y-auto px-3 py-4">
        {@render children?.()}
      </div>

      {@render footer?.()}
    </div>
  </div>
{/if}
