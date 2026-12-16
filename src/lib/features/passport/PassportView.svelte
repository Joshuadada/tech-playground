<script lang="ts">
  import {
    Award,
    CheckCircle2,
    Compass,
    FolderKanban,
    Lightbulb,
    Shield,
    Swords,
    Zap,
    ArrowRight,
  } from '@lucide/svelte'
  import { progressStore } from '$lib/stores/progress.svelte'
  import { ACTIVE_DOMAINS, GUIDED_PROJECTS } from '$lib/domains/registry'
  import { getDomainUrl, getProjectUrl } from '$lib/platform/routing'
  import {
    BOSS_CHALLENGES,
    computeLevelProgress,
    evaluateSkillTree,
  } from '$lib/features/gamification/gamification-engine'
  import {
    ACTIVE_DOMAIN_GUIDES,
    getGuideByDomain,
  } from '$lib/features/characters/character-registry'
  import type { ActiveDomainId } from '$lib/types/domain'
  import LearnerAvatarSvg from '$lib/features/characters/LearnerAvatarSvg.svelte'
  import AvatarCreator from '$lib/features/characters/AvatarCreator.svelte'
  import PageHeader from '$lib/components/ui/PageHeader.svelte'
  import Badge from '$lib/components/ui/Badge.svelte'

  const avatar = $derived(progressStore.data.avatar)
  const completedModules = $derived(progressStore.data.completedModuleIds)
  const completedProjects = $derived(progressStore.data.completedProjectIds)
  const completedBossIds = $derived(progressStore.data.completedBossIds)
  const visitedDomains = $derived(progressStore.data.visitedDomainIds)
  const levelInfo = $derived(computeLevelProgress(progressStore.data.xpLedger.totalXp))

  let selectedSkillDomain = $state<ActiveDomainId>('programming')
  const skillNodes = $derived(evaluateSkillTree(completedModules, selectedSkillDomain))

  // Boss challenge interactive state
  let bossChoices = $state<Record<string, number>>({})
  let bossHints = $state<Record<string, boolean>>({})

  function attemptBoss(bossId: string, optionIdx: number, correctIdx: number): void {
    bossChoices = { ...bossChoices, [bossId]: optionIdx }
    if (optionIdx === correctIdx) {
      progressStore.completeBossChallenge(bossId)
    }
  }
</script>

<div class="space-y-8">
  <PageHeader
    title="Tech Playground Passport & Avatar"
    description="Your personal digital passport, custom anime explorer avatar, skill trees, stage boss challenges, and Creator’s Laboratory portfolio."
  >
    {#snippet badge()}
      <Badge variant="info">
        <Zap class="h-3 w-3" />
        Level {levelInfo.level} • {levelInfo.currentXp} XP
      </Badge>
    {/snippet}
  </PageHeader>

  <!-- 1. Digital Passport Card + World Stamps -->
  <section
    aria-label="Learner Passport Summary"
    class="relative overflow-hidden rounded-3xl border border-slate-800 bg-slate-950 bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 p-6 text-white shadow-lg sm:p-7"
  >
    <div class="bg-navy-grid pointer-events-none absolute inset-0 opacity-50"></div>
    <div class="relative grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
      <div class="flex flex-col items-center gap-4 text-center sm:flex-row sm:text-left lg:col-span-6">
        <LearnerAvatarSvg {avatar} size="md" class="ring-2 ring-cyan-400/60" />
        <div class="space-y-1.5">
          <div class="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
            <span class="rounded-full bg-cyan-500/20 px-2.5 py-0.5 text-[11px] font-bold text-cyan-200">
              Level {levelInfo.level} • {levelInfo.title}
            </span>
            <span class="rounded-full bg-amber-400/20 px-2.5 py-0.5 text-[11px] font-bold text-amber-200">
              {levelInfo.currentXp} XP
            </span>
          </div>
          <h2 class="text-xl font-extrabold text-white">{avatar.displayName}</h2>
          <div class="w-full max-w-xs space-y-1">
            <div class="h-2 overflow-hidden rounded-full bg-slate-800">
              <div
                class="h-full rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 transition-all duration-500"
                style="width: {levelInfo.progressPercent}%"
              ></div>
            </div>
            <p class="text-[11px] text-slate-300">
              {#if levelInfo.nextLevelXp !== null}
                {levelInfo.xpToNext} XP to Level {levelInfo.level + 1}
              {:else}
                Maximum Explorer Rank Achieved!
              {/if}
            </p>
          </div>
        </div>
      </div>

      <!-- World Passport Stamps -->
      <div class="space-y-2 lg:col-span-6">
        <p class="text-[11px] font-bold tracking-wider text-slate-300 uppercase">
          Technology World Passport Stamps
        </p>
        <div class="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {#each ACTIVE_DOMAINS as dom (dom.id)}
            {@const stamped = visitedDomains.includes(dom.id as ActiveDomainId)}
            <a
              href={getDomainUrl(dom.id as ActiveDomainId)}
              class="flex flex-col items-center justify-center rounded-2xl border p-3 text-center transition-all {stamped
                ? 'border-emerald-400/60 bg-emerald-500/15 text-white'
                : 'border-slate-700 bg-slate-900/70 text-slate-400 hover:border-slate-500'}"
            >
              <Compass class="h-5 w-5 {stamped ? 'text-emerald-300' : 'text-slate-500'}" />
              <span class="mt-1.5 text-[11px] font-bold">{dom.shortName}</span>
              <span class="text-[10px] {stamped ? 'text-emerald-300' : 'text-slate-500'}">
                {stamped ? 'Stamped ★' : 'Unvisited'}
              </span>
            </a>
          {/each}
        </div>
      </div>
    </div>
  </section>

  <!-- 2. Learner Avatar Customiser -->
  <AvatarCreator />

  <!-- 3. Modern Anime Domain Guide Cast -->
  <section aria-labelledby="cast-heading" class="space-y-4">
    <div>
      <h2 id="cast-heading" class="text-lg font-extrabold text-slate-900">
        Meet the Tech Playground World Guides
      </h2>
      <p class="text-xs text-slate-600 sm:text-sm">
        Each technology world is led by an original anime guide who mentors you through missions,
        hints, and experiments.
      </p>
    </div>

    <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {#each ACTIVE_DOMAIN_GUIDES as guide (guide.id)}
        <a
          href={getDomainUrl(guide.domainId as ActiveDomainId)}
          class="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xs transition-all hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md"
        >
          {#if guide.portraitPath}
            <div class="aspect-square w-full overflow-hidden bg-slate-900">
              <img
                src={guide.portraitPath}
                alt={`${guide.codename} (${guide.fullName}) - ${guide.role}`}
                class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>
          {/if}
          <div class="space-y-1.5 p-4">
            <div class="flex items-center justify-between gap-2">
              <span class="rounded-full px-2.5 py-0.5 text-[11px] font-extrabold {guide.accentBgClass} {guide.accentTextClass}">
                {guide.codename}
              </span>
              <span class="text-[10px] font-semibold text-slate-500">{guide.archetype}</span>
            </div>
            <h3 class="text-sm font-bold text-slate-900">{guide.fullName}</h3>
            <p class="text-xs font-medium text-blue-700">{guide.worldName}</p>
            <p class="text-xs leading-relaxed text-slate-600">{guide.personality}</p>
          </div>
        </a>
      {/each}
    </div>
  </section>

  <!-- 4. Visual Skill Trees -->
  <section
    aria-labelledby="skill-tree-heading"
    class="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs sm:p-6"
  >
    <div class="flex flex-wrap items-center justify-between gap-3">
      <div>
        <h2 id="skill-tree-heading" class="text-lg font-extrabold text-slate-900">
          Interactive Skill Trees
        </h2>
        <p class="text-xs text-slate-600">
          Skills update automatically as you master lessons - nothing is artificially locked behind
          grind.
        </p>
      </div>

      <div class="flex flex-wrap gap-1 rounded-xl border border-slate-200 bg-slate-50 p-1">
        {#each ACTIVE_DOMAINS as dom (dom.id)}
          <button
            type="button"
            onclick={() => (selectedSkillDomain = dom.id as ActiveDomainId)}
            class="rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors {selectedSkillDomain ===
            dom.id
              ? 'bg-slate-900 text-white'
              : 'text-slate-600 hover:bg-white'}"
          >
            {dom.shortName}
          </button>
        {/each}
      </div>
    </div>

    <div class="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-4">
      {#each skillNodes as node, idx (node.id)}
        <div
          class="relative flex flex-col justify-between rounded-2xl border p-4 {node.status ===
          'mastered'
            ? 'border-emerald-300 bg-emerald-50/60'
            : node.status === 'available'
              ? 'border-blue-300 bg-blue-50/40'
              : 'border-slate-200 bg-slate-50/70'}"
        >
          <div>
            <div class="flex items-center justify-between gap-2">
              <span class="text-[11px] font-bold text-slate-500">Node {idx + 1}</span>
              <Badge
                variant={node.status === 'mastered'
                  ? 'success'
                  : node.status === 'available'
                    ? 'info'
                    : 'neutral'}
              >
                {node.status === 'mastered'
                  ? 'Mastered'
                  : node.status === 'available'
                    ? 'Ready'
                    : 'Next'}
              </Badge>
            </div>
            <h3 class="mt-2 text-sm font-bold text-slate-900">{node.title}</h3>
            <p class="mt-1 text-xs leading-relaxed text-slate-600">{node.whyItMatters}</p>
          </div>
        </div>
      {/each}
    </div>
  </section>

  <!-- 5. Stage Boss Challenges -->
  <section aria-labelledby="boss-heading" class="space-y-4">
    <div>
      <div class="flex items-center gap-2">
        <Swords class="h-5 w-5 text-amber-600" />
        <h2 id="boss-heading" class="text-lg font-extrabold text-slate-900">
          Stage Boss Challenges
        </h2>
      </div>
      <p class="text-xs text-slate-600 sm:text-sm">
        Combine multiple concepts to solve real engineering mysteries (+200 XP each). Failed
        attempts give helpful hints - never penalties!
      </p>
    </div>

    <div class="grid grid-cols-1 gap-5 lg:grid-cols-2">
      {#each BOSS_CHALLENGES as boss (boss.id)}
        {@const guide = getGuideByDomain(boss.domainId)}
        {@const chosen = bossChoices[boss.id]}
        {@const defeated = completedBossIds.includes(boss.id)}
        <article class="space-y-4 rounded-2xl border border-amber-200/90 bg-white p-5 shadow-2xs">
          <div class="flex items-start justify-between gap-3">
            <div class="flex items-center gap-3">
              {#if guide.portraitPath}
                <img
                  src={guide.portraitPath}
                  alt={guide.codename}
                  class="h-12 w-12 rounded-xl object-cover ring-2 ring-amber-300"
                />
              {/if}
              <div>
                <div class="flex items-center gap-2">
                  <span class="text-[11px] font-bold text-amber-700 uppercase">
                    {guide.codename}’s Stage Boss
                  </span>
                  {#if defeated}
                    <Badge variant="success">
                      <CheckCircle2 class="h-3 w-3" />
                      Defeated (+{boss.xpReward} XP)
                    </Badge>
                  {/if}
                </div>
                <h3 class="text-base font-bold text-slate-900">{boss.title}</h3>
              </div>
            </div>
          </div>

          <p class="rounded-xl bg-slate-50 p-3 text-xs leading-relaxed text-slate-700">
            {boss.narrative}
          </p>
          <p class="text-xs font-bold text-slate-900">{boss.question}</p>

          <div class="space-y-2">
            {#each boss.options as opt, idx (opt)}
              <button
                type="button"
                onclick={() => attemptBoss(boss.id, idx, boss.correctIndex)}
                class="w-full rounded-xl border px-3.5 py-2.5 text-left text-xs font-medium transition-colors {chosen ===
                idx
                  ? idx === boss.correctIndex
                    ? 'border-emerald-500 bg-emerald-50 font-semibold text-emerald-950'
                    : 'border-amber-500 bg-amber-50 text-amber-950'
                  : 'border-slate-200 bg-white text-slate-800 hover:bg-slate-50'}"
              >
                {opt}
              </button>
            {/each}
          </div>

          <button
            type="button"
            onclick={() => (bossHints = { ...bossHints, [boss.id]: !bossHints[boss.id] })}
            class="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:underline"
          >
            <Lightbulb class="h-3.5 w-3.5" />
            <span>{bossHints[boss.id] ? 'Hide tactical hint' : 'Ask guide for a hint'}</span>
          </button>

          {#if bossHints[boss.id]}
            <p class="rounded-xl border border-indigo-100 bg-indigo-50/50 p-3 text-xs text-indigo-950">
              {boss.hint}
            </p>
          {/if}

          {#if chosen !== undefined}
            <p
              role="status"
              aria-live="polite"
              class="rounded-xl border p-3 text-xs leading-relaxed {chosen === boss.correctIndex
                ? 'border-emerald-200 bg-emerald-50 font-semibold text-emerald-900'
                : 'border-amber-200 bg-amber-50 text-amber-950'}"
            >
              {chosen === boss.correctIndex ? boss.successFeedback : boss.retryFeedback}
            </p>
          {/if}
        </article>
      {/each}
    </div>
  </section>

  <!-- 6. Creator's Laboratory (Real Project Portfolio) -->
  <section
    aria-labelledby="creators-lab-heading"
    class="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs sm:p-6"
  >
    <div class="flex flex-wrap items-center justify-between gap-2">
      <div>
        <div class="flex items-center gap-2">
          <FolderKanban class="h-5 w-5 text-blue-600" />
          <h2 id="creators-lab-heading" class="text-lg font-extrabold text-slate-900">
            Creator’s Laboratory (Your Portfolio)
          </h2>
        </div>
        <p class="text-xs text-slate-600">
          Shows genuine completed projects from your device - zero fabricated entries.
        </p>
      </div>
      <Badge variant="info">{completedProjects.length} / {GUIDED_PROJECTS.length} Built</Badge>
    </div>

    <div class="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {#each GUIDED_PROJECTS as proj (proj.id)}
        {@const isBuilt = completedProjects.includes(proj.id)}
        <a
          href={getProjectUrl(proj.id)}
          class="group flex flex-col justify-between rounded-xl border p-4 transition-all {isBuilt
            ? 'border-emerald-200 bg-emerald-50/50'
            : 'border-slate-200 bg-slate-50/50 hover:border-blue-300'}"
        >
          <div>
            <div class="flex items-center justify-between gap-2">
              <span class="text-xs font-bold text-slate-900 group-hover:text-blue-700">
                {proj.title}
              </span>
              {#if isBuilt}
                <Award class="h-4 w-4 shrink-0 text-emerald-600" />
              {/if}
            </div>
            <p class="mt-1 text-[11px] leading-relaxed text-slate-600">{proj.tagline}</p>
          </div>
          <span class="mt-3 inline-flex items-center gap-1 text-[11px] font-semibold text-blue-600">
            <span>{isBuilt ? 'Revisit built project' : 'Build this project'}</span>
            <ArrowRight class="h-3 w-3" />
          </span>
        </a>
      {/each}
    </div>
  </section>

  <p class="flex items-center gap-2 text-xs text-slate-500">
    <Shield class="h-4 w-4 shrink-0 text-emerald-600" />
    <span>
      Privacy-first design: Your display name, avatar, XP, and passport stay strictly on this device
      with zero public exposure or tracking.
    </span>
  </p>
</div>
