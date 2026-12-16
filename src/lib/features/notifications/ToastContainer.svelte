<script lang="ts">
  import { Award, CheckCircle2, Compass, Info, Sparkles, X } from '@lucide/svelte'
  import { notificationStore, type ToastCategory } from './notification-store.svelte'

  const toasts = $derived(notificationStore.toasts)

  function getCategoryStyle(category: ToastCategory): {
    border: string
    iconBg: string
    iconColor: string
  } {
    switch (category) {
      case 'xp':
        return {
          border: 'border-cyan-400/40 bg-slate-950/95 text-white',
          iconBg: 'bg-cyan-400/20',
          iconColor: 'text-cyan-300',
        }
      case 'achievement':
        return {
          border: 'border-amber-400/50 bg-slate-950/95 text-white',
          iconBg: 'bg-amber-400/20',
          iconColor: 'text-amber-300',
        }
      case 'discovery':
        return {
          border: 'border-purple-400/40 bg-slate-950/95 text-white',
          iconBg: 'bg-purple-400/20',
          iconColor: 'text-purple-300',
        }
      case 'success':
        return {
          border: 'border-emerald-400/40 bg-slate-950/95 text-white',
          iconBg: 'bg-emerald-400/20',
          iconColor: 'text-emerald-300',
        }
      case 'info':
        return {
          border: 'border-slate-700 bg-slate-950/95 text-white',
          iconBg: 'bg-slate-800',
          iconColor: 'text-sky-300',
        }
    }
  }
</script>

{#if toasts.length > 0}
  <div
    aria-label="Notifications"
    aria-live="polite"
    aria-atomic="false"
    class="pointer-events-none fixed top-16 right-3 left-3 z-50 flex flex-col items-end gap-2 sm:left-auto sm:right-5 sm:w-88"
  >
    {#each toasts as toast (toast.id)}
      {@const style = getCategoryStyle(toast.category)}
      <div
        role="status"
        class="pointer-events-auto flex w-full items-start gap-3 rounded-2xl border p-3.5 shadow-xl backdrop-blur-md transition-all duration-200 motion-reduce:transition-none {style.border}"
      >
        <div
          class="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl {style.iconBg} {style.iconColor}"
        >
          {#if toast.category === 'xp'}
            <Sparkles class="h-4 w-4" />
          {:else if toast.category === 'achievement'}
            <Award class="h-4 w-4" />
          {:else if toast.category === 'discovery'}
            <Compass class="h-4 w-4" />
          {:else if toast.category === 'success'}
            <CheckCircle2 class="h-4 w-4" />
          {:else}
            <Info class="h-4 w-4" />
          {/if}
        </div>

        <div class="min-w-0 flex-1">
          <p class="text-xs font-bold text-white">{toast.title}</p>
          {#if toast.description}
            <p class="mt-0.5 text-[11px] leading-relaxed text-slate-300">{toast.description}</p>
          {/if}
        </div>

        <button
          type="button"
          onclick={() => notificationStore.dismiss(toast.id)}
          aria-label="Dismiss notification"
          class="rounded-lg p-1 text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
        >
          <X class="h-3.5 w-3.5" />
        </button>
      </div>
    {/each}
  </div>
{/if}
