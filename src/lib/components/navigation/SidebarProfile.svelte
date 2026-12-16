<script lang="ts">
  import { progressStore } from '$lib/stores/progress.svelte'
  import { computeLevelProgress } from '$lib/features/gamification/gamification-engine'
  import LearnerAvatarSvg from '$lib/features/characters/LearnerAvatarSvg.svelte'
  import { cn } from '$lib/utils/cn'

  interface Props {
    collapsed?: boolean
    onNavigate?: () => void
  }

  const { collapsed = false, onNavigate }: Props = $props()

  const avatar = $derived(progressStore.data.avatar)
  const levelInfo = $derived(computeLevelProgress(progressStore.data.xpLedger.totalXp))
</script>

<div class="border-t border-slate-800/90 p-3">
  <a
    href="/dashboard/passport"
    onclick={() => onNavigate?.()}
    aria-label={`${avatar.displayName}, Level ${levelInfo.level}, ${levelInfo.currentXp} XP - Open Avatar & Passport`}
    title={collapsed
      ? `${avatar.displayName} • Lvl ${levelInfo.level} (${levelInfo.currentXp} XP)`
      : undefined}
    class={cn(
      'group relative flex items-center rounded-xl border border-slate-800/80 bg-slate-900/70 transition-colors hover:border-cyan-500/40 hover:bg-slate-900',
      'focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950',
      collapsed ? 'justify-center p-1.5' : 'gap-2.5 p-2'
    )}
  >
    <LearnerAvatarSvg
      {avatar}
      size="sm"
      class="h-8 w-8 shrink-0 rounded-lg ring-1 ring-cyan-400/30"
    />

    {#if !collapsed}
      <div class="min-w-0 flex-1">
        <p class="truncate text-xs font-bold text-white">{avatar.displayName}</p>
        <p class="truncate text-[11px] font-medium text-cyan-300/90">
          Lvl {levelInfo.level} • {levelInfo.currentXp} XP
        </p>
      </div>
    {:else}
      <span
        role="tooltip"
        class="pointer-events-none absolute left-full z-50 ml-3 hidden whitespace-nowrap rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-xs font-semibold text-white shadow-xl group-hover:block group-focus-visible:block"
      >
        {avatar.displayName}
        <span class="ml-1.5 text-cyan-300">Lvl {levelInfo.level} • {levelInfo.currentXp} XP</span>
      </span>
    {/if}
  </a>
</div>
