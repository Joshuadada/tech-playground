<script lang="ts">
  import { Award, ArrowRight, Sparkles, X } from '@lucide/svelte'
  import { notificationStore } from './notification-store.svelte'
  import MascotPip from '$lib/components/illustrations/MascotPip.svelte'

  const celebration = $derived(notificationStore.celebration)

  function handleKeyDown(event: KeyboardEvent): void {
    if (celebration && event.key === 'Escape') {
      notificationStore.dismissCelebration()
    }
  }
</script>

<svelte:window onkeydown={handleKeyDown} />

{#if celebration}
  <!-- Non-blocking celebratory card: never intercepts learner controls or steals focus -->
  <div
    class="pointer-events-none fixed inset-x-4 bottom-20 z-50 flex justify-center sm:bottom-6"
    role="region"
    aria-label={`Achievement unlocked: ${celebration.title}`}
    aria-live="polite"
  >
    <div
      class="pointer-events-auto relative w-full max-w-md overflow-hidden rounded-3xl border border-amber-400/50 bg-slate-950/95 p-4 text-white shadow-2xl shadow-amber-500/15 backdrop-blur-md"
    >
      <div class="bg-navy-grid pointer-events-none absolute inset-0 opacity-35"></div>

      <button
        type="button"
        onclick={() => notificationStore.dismissCelebration()}
        aria-label="Close achievement celebration"
        class="absolute top-3 right-3 rounded-lg p-1 text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
      >
        <X class="h-4 w-4" />
      </button>

      <div class="relative flex items-center gap-4 pr-6">
        <div class="animate-gentle-float shrink-0">
          <MascotPip mood="celebrating" size="sm" label="Pip celebrating your achievement" />
        </div>

        <div class="min-w-0 flex-1 space-y-1">
          <div class="flex flex-wrap items-center gap-1.5">
            <span
              class="inline-flex items-center gap-1 rounded-full bg-amber-400/20 px-2.5 py-0.5 text-[10px] font-extrabold tracking-wide text-amber-300 ring-1 ring-amber-400/35 uppercase"
            >
              <Award class="h-3 w-3" />
              Achievement Unlocked!
            </span>
            {#if celebration.xpBonus > 0}
              <span
                class="inline-flex items-center gap-1 rounded-full bg-cyan-400/20 px-2 py-0.5 text-[10px] font-extrabold text-cyan-200"
              >
                <Sparkles class="h-2.5 w-2.5" />
                +{celebration.xpBonus} XP
              </span>
            {/if}
          </div>

          <h2 class="text-sm font-extrabold text-white">{celebration.title}</h2>
          <p class="text-xs leading-relaxed text-slate-300">{celebration.description}</p>

          <div class="flex flex-wrap items-center gap-2 pt-1.5">
            <a
              href="/dashboard/progress#achievements"
              onclick={() => notificationStore.dismissCelebration()}
              class="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1 text-[11px] font-semibold text-slate-200 transition-colors hover:bg-slate-800 hover:text-white"
            >
              <span>View Achievements</span>
              <ArrowRight class="h-3 w-3" />
            </a>

            <button
              type="button"
              onclick={() => notificationStore.dismissCelebration()}
              class="inline-flex items-center gap-1 rounded-lg bg-cyan-400 px-2.5 py-1 text-[11px] font-extrabold text-slate-950 transition-colors hover:bg-cyan-300"
            >
              <span>Keep Exploring</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
{/if}
