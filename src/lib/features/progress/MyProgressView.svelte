<script lang="ts">
  import {
    RotateCcw,
    ShieldCheck,
    Award,
    Lock,
    Compass,
    ArrowRight,
  } from '@lucide/svelte'
  import { progressStore } from '../../stores/progress.svelte'
  import { navigationStore } from '../../stores/navigation.svelte'
  import { ACTIVE_DOMAINS, GUIDED_PROJECTS } from '../../domains/registry'
  import {
    getAllDomainLessonIds,
    getTotalCurriculumLessonCount,
  } from '../../domains/curriculum'
  import { ACHIEVEMENT_DEFINITIONS, type AchievementDefinition } from '../../types/progress'
  import type { ActiveDomainId } from '../../types/domain'
  import PageHeader from '../../components/ui/PageHeader.svelte'
  import Badge from '../../components/ui/Badge.svelte'
  import Button from '../../components/ui/Button.svelte'
  import MascotPip from '../../components/illustrations/MascotPip.svelte'
  import { safeStorage } from '../../utils/storage'

  const completedIds = $derived(progressStore.data.completedModuleIds)
  const completedProjectIds = $derived(progressStore.data.completedProjectIds)
  const earnedIds = $derived(progressStore.data.earnedAchievementIds)
  const isStorageActive = $derived(safeStorage.isStorageAvailable())

  const totalLessons = getTotalCurriculumLessonCount()
  const completedCount = $derived(completedIds.length)
  const completionPercent = $derived(
    totalLessons > 0 ? Math.min(100, Math.round((completedCount / totalLessons) * 100)) : 0
  )
  const discoveryXp = $derived(
    completedCount * 100 + completedProjectIds.length * 150 + earnedIds.length * 50
  )
  const explorerRank = $derived(
    discoveryXp >= 1500
      ? 'Tech Innovator'
      : discoveryXp >= 700
        ? 'Hands-On Builder'
        : discoveryXp >= 200
          ? 'Curious Investigator'
          : 'New Explorer'
  )
  const ringCircumference = 2 * Math.PI * 36
  const ringOffset = $derived(ringCircumference * (1 - completionPercent / 100))

  const domainBreakdown = $derived(
    ACTIVE_DOMAINS.map((domain) => {
      const ids = getAllDomainLessonIds(domain.id as ActiveDomainId)
      const done = ids.filter((id) => completedIds.includes(id)).length
      const pct = ids.length > 0 ? Math.round((done / ids.length) * 100) : 0
      return { domain, done, total: ids.length, pct }
    })
  )

  const pipMood = $derived(
    completionPercent === 100
      ? 'celebrating'
      : completedCount > 0 || completedProjectIds.length > 0
        ? 'encouraging'
        : 'welcoming'
  )

  const pipHeadline = $derived(
    completionPercent === 100
      ? 'You completed every lesson across Tech Playground!'
      : completedCount > 0
        ? `Great momentum: ${completedCount} of ${totalLessons} lessons completed!`
        : 'Your technology learning map is ready to explore!'
  )

  const pipMessage = $derived(
    completedCount > 0
      ? 'Explore another domain or try a Guided Project to unlock even more milestones.'
      : 'Start with Programming Foundations, AI & ML, Data Science, or Cybersecurity - your progress saves locally in this browser.'
  )

  function getBadgeAccent(
    color: AchievementDefinition['semanticColor'],
    isEarned: boolean
  ): string {
    if (!isEarned) return 'border-slate-200 bg-slate-50/70 text-slate-400'
    switch (color) {
      case 'teal':
        return 'border-teal-200 bg-teal-50/60 text-teal-800'
      case 'blue':
        return 'border-blue-200 bg-blue-50/60 text-blue-700'
      case 'purple':
        return 'border-purple-200 bg-purple-50/60 text-purple-700'
      case 'orange':
        return 'border-orange-200 bg-orange-50/60 text-orange-700'
      case 'green':
        return 'border-emerald-200 bg-emerald-50/60 text-emerald-700'
      case 'indigo':
        return 'border-indigo-200 bg-indigo-50/60 text-indigo-700'
      case 'amber':
        return 'border-amber-200 bg-amber-50/60 text-amber-900'
    }
  }
</script>

<div class="space-y-7">
  <PageHeader
    title="My Progress"
    description="{completedCount} of {totalLessons} guided lessons completed • {completedProjectIds.length} of {GUIDED_PROJECTS.length} projects built • {earnedIds.length} of {ACHIEVEMENT_DEFINITIONS.length} milestones earned."
  >
    {#snippet actions()}
      <div class="flex items-center gap-2">
        <Button variant="outline" size="sm" onclick={() => progressStore.openOnboarding()}>
          <Compass class="h-3.5 w-3.5 text-blue-600" />
          <span>Replay Quick Tour</span>
        </Button>

        <Button
          variant="outline"
          size="sm"
          onclick={() => {
            if (confirm('Are you sure you want to reset all local progress?')) {
              progressStore.resetProgress()
            }
          }}
          class="text-xs text-red-600 hover:bg-red-50 hover:text-red-700"
        >
          <RotateCcw class="h-3.5 w-3.5" />
          <span>Reset Progress</span>
        </Button>
      </div>
    {/snippet}
  </PageHeader>

  <!-- Illustrated Pip Progress Hero + Radial Ring -->
  <section
    aria-label="Progress summary"
    class="flex flex-col items-center justify-between gap-5 rounded-2xl border border-blue-200/80 bg-blue-50/40 p-5 sm:flex-row sm:p-6"
  >
    <div class="flex flex-col items-center gap-4 text-center sm:flex-row sm:text-left">
      <MascotPip mood={pipMood} size="md" label={`Pip ${pipMood} your progress`} />
      <div class="space-y-1">
        <span
          class="inline-block rounded-full bg-blue-100 px-2.5 py-0.5 text-[11px] font-bold tracking-wide text-blue-800 uppercase"
        >
          Pip’s Progress Check-In
        </span>
        <h2 class="text-lg font-bold text-slate-900">{pipHeadline}</h2>
        <p class="max-w-xl text-xs leading-relaxed text-slate-600 sm:text-sm">{pipMessage}</p>
      </div>
    </div>

    <div
      class="flex shrink-0 items-center gap-4 rounded-2xl border border-slate-200 bg-white px-5 py-3 shadow-2xs"
    >
      <svg
        viewBox="0 0 92 92"
        class="h-20 w-20"
        role="img"
        aria-label={`${completionPercent}% lessons complete`}
      >
        <circle cx="46" cy="46" r="36" fill="none" stroke="#e2e8f0" stroke-width="8" />
        <circle
          cx="46"
          cy="46"
          r="36"
          fill="none"
          stroke={completionPercent === 100 ? '#10b981' : '#2563eb'}
          stroke-width="8"
          stroke-linecap="round"
          stroke-dasharray={ringCircumference}
          stroke-dashoffset={ringOffset}
          transform="rotate(-90 46 46)"
        />
        <text x="46" y="51" text-anchor="middle" fill="#0f172a" font-size="16" font-weight="800">
          {completionPercent}%
        </text>
      </svg>
      <div class="text-xs">
        <p class="font-extrabold text-amber-700">{discoveryXp} XP • {explorerRank}</p>
        <p class="mt-0.5 font-bold text-slate-900">
          {completedCount} / {totalLessons} Missions
        </p>
        <p class="mt-0.5 font-semibold text-blue-700">
          {completedProjectIds.length} / {GUIDED_PROJECTS.length} Projects
        </p>
        <p class="mt-0.5 font-semibold text-emerald-700">
          {earnedIds.length} / {ACHIEVEMENT_DEFINITIONS.length} Milestones
        </p>
      </div>
    </div>
  </section>

  <!-- Per-Domain Breakdown -->
  <section aria-labelledby="domain-progress-heading" class="space-y-3">
    <h2 id="domain-progress-heading" class="text-base font-bold text-slate-900">
      Progress by Technology Domain
    </h2>

    <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {#each domainBreakdown as item (item.domain.id)}
        <div class="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs">
          <div>
            <div class="flex items-center justify-between gap-2">
              <h3 class="text-sm font-bold text-slate-900">{item.domain.shortName}</h3>
              <span class="text-xs font-bold text-slate-600">{item.done}/{item.total}</span>
            </div>
            <div class="mt-3 h-2 overflow-hidden rounded-full bg-slate-100">
              <div
                class="h-full rounded-full bg-blue-600 transition-all duration-300"
                style="width: {item.pct}%"
              ></div>
            </div>
          </div>

          <button
            type="button"
            onclick={() => {
              if (item.domain.firstLessonId) {
                navigationStore.navigateToDomainLesson(
                  item.domain.id as ActiveDomainId,
                  item.domain.firstLessonId
                )
              }
            }}
            class="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-700"
          >
            <span>{item.done > 0 ? 'Continue' : 'Start pathway'}</span>
            <ArrowRight class="h-3.5 w-3.5" />
          </button>
        </div>
      {/each}
    </div>
  </section>

  <!-- Learning Milestones -->
  <section id="achievements" aria-labelledby="achievements-heading" class="scroll-mt-20 space-y-3">
    <div>
      <h2 id="achievements-heading" class="text-base font-bold text-slate-900">
        Learning Milestones ({earnedIds.length} / {ACHIEVEMENT_DEFINITIONS.length})
      </h2>
      <p class="text-xs text-slate-500">
        Milestones unlock automatically when you complete real lessons, experiments, or guided
        projects.
      </p>
    </div>

    <div class="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {#each ACHIEVEMENT_DEFINITIONS as badge (badge.id)}
        {@const isEarned = earnedIds.includes(badge.id)}
        <div
          class="flex flex-col justify-between rounded-2xl border p-4 transition-all {getBadgeAccent(
            badge.semanticColor,
            isEarned
          )}"
        >
          <div class="flex items-start gap-3">
            <div
              class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl {isEarned
                ? 'bg-white shadow-2xs'
                : 'bg-slate-200/70 text-slate-400'}"
            >
              {#if isEarned}
                <Award class="h-5 w-5" />
              {:else}
                <Lock class="h-4 w-4" />
              {/if}
            </div>
            <div class="min-w-0">
              <div class="flex items-center gap-2">
                <h3 class="text-sm font-bold {isEarned ? 'text-slate-900' : 'text-slate-600'}">
                  {badge.title}
                </h3>
                {#if isEarned}
                  <Badge variant="success">Earned</Badge>
                {/if}
              </div>
              <p
                class="mt-1 text-xs leading-relaxed {isEarned
                  ? 'text-slate-700'
                  : 'text-slate-500'}"
              >
                {isEarned ? badge.description : badge.unlockHint}
              </p>
            </div>
          </div>
        </div>
      {/each}
    </div>
  </section>

  <!-- Privacy Note -->
  <p class="flex items-center gap-2 text-xs text-slate-500">
    <ShieldCheck class="h-4 w-4 shrink-0 text-emerald-600" />
    <span>
      {isStorageActive
        ? 'Saved privately in this browser. No account or cloud storage is required.'
        : 'Session-only mode. Browser storage is currently unavailable.'}
    </span>
  </p>
</div>
