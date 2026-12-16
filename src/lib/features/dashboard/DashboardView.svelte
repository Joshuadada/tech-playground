<script lang="ts">
  import { ArrowRight, Award, Compass, FolderKanban } from '@lucide/svelte'
  import { GUIDED_PROJECTS } from '../../domains/registry'
  import { getTotalCurriculumLessonCount } from '../../domains/curriculum'
  import { getProjectUrl } from '../../platform/routing'
  import { ACHIEVEMENT_DEFINITIONS } from '../../types/progress'
  import { navigationStore } from '../../stores/navigation.svelte'
  import { progressStore } from '../../stores/progress.svelte'
  import { computeLevelProgress } from '../gamification/gamification-engine'
  import Button from '../../components/ui/Button.svelte'
  import HomepageHero from './HomepageHero.svelte'
  import CurrentAdventureBanner from './CurrentAdventureBanner.svelte'
  import TechnologyWorldExplorer from './TechnologyWorldExplorer.svelte'
  import RobotGridMiniActivity from '../../components/discovery/RobotGridMiniActivity.svelte'
  import DailyDiscoveryCard from '../gamification/DailyDiscoveryCard.svelte'

  const completedIds = $derived(progressStore.data.completedModuleIds)
  const completedProjectIds = $derived(progressStore.data.completedProjectIds)
  const earnedAchievementIds = $derived(progressStore.data.earnedAchievementIds)
  const hasCompletedOnboarding = $derived(progressStore.data.hasCompletedOnboarding)

  const totalLessons = getTotalCurriculumLessonCount()
  const completedCount = $derived(completedIds.length)
  const progressPercent = $derived(
    totalLessons > 0 ? Math.min(100, Math.round((completedCount / totalLessons) * 100)) : 0
  )
  const levelInfo = $derived(computeLevelProgress(progressStore.data.xpLedger.totalXp))

  const featuredProjects = GUIDED_PROJECTS.slice(0, 3)

  const adventureStages = [
    {
      step: '01',
      label: 'See It',
      detail: 'Visual stories & anime guides',
      accent: 'bg-cyan-100 text-cyan-800',
    },
    {
      step: '02',
      label: 'Try It',
      detail: 'Live code, neurons, SQL & ciphers',
      accent: 'bg-purple-100 text-purple-800',
    },
    {
      step: '03',
      label: 'Build It',
      detail: 'Practical guided mini-projects',
      accent: 'bg-teal-100 text-teal-800',
    },
    {
      step: '04',
      label: 'Master It',
      detail: 'Earn XP, stamps & milestones',
      accent: 'bg-amber-100 text-amber-900',
    },
  ]
</script>

<div class="space-y-8">
  <!-- Non-Blocking First-Time Orientation Strip -->
  {#if !hasCompletedOnboarding}
    <div
      class="flex flex-col items-start justify-between gap-3 rounded-2xl border border-blue-200 bg-blue-50/80 px-5 py-3.5 sm:flex-row sm:items-center"
    >
      <div class="flex items-center gap-3">
        <span
          class="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white"
        >
          <Compass class="h-4.5 w-4.5" />
        </span>
        <p class="text-xs leading-relaxed text-slate-700 sm:text-sm">
          <strong class="font-semibold text-slate-900">New to Tech Playground?</strong> Take a
          1-minute interactive tour across Programming, AI, Data Science, and Cybersecurity.
        </p>
      </div>
      <div class="flex shrink-0 items-center gap-2">
        <Button variant="primary" size="sm" onclick={() => progressStore.openOnboarding()}>
          <span>Take Quick Tour</span>
        </Button>
        <button
          type="button"
          onclick={() => progressStore.completeOnboarding()}
          class="rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-500 transition-colors hover:bg-blue-100/70 hover:text-slate-800"
        >
          Skip
        </button>
      </div>
    </div>
  {/if}

  <!-- SECTION A: THE HERO — ENTER YOUR TECHNOLOGY WORLD -->
  <HomepageHero />

  <!-- SECTION C: YOUR CURRENT ADVENTURE (Personalised First-Time vs Returning Scene) -->
  <CurrentAdventureBanner />

  <!-- SECTION B: EXPLORE TECHNOLOGY WORLDS (4 Active Anime-Guided Worlds + 2 Upcoming) -->
  <TechnologyWorldExplorer />

  <!-- SECTION D & E: INTERACTIVE DISCOVERY (3-Level Robot Grid) + DAILY DISCOVERY -->
  <section aria-label="Interactive discovery and quick missions" class="space-y-5">
    <RobotGridMiniActivity />
    <DailyDiscoveryCard />
  </section>

  <!-- SECTION F: CREATOR'S LABORATORY / BUILD SOMETHING -->
  <section aria-labelledby="build-showcase-heading" class="space-y-4">
    <div class="flex flex-wrap items-end justify-between gap-2">
      <div>
        <h2 id="build-showcase-heading" class="text-xl font-extrabold tracking-tight text-slate-900">
          Creator’s Laboratory — Build Something Real
        </h2>
        <p class="mt-0.5 text-sm text-slate-600">
          Apply your skills to create working simulations, neural classifiers, dashboards, and
          security audits.
        </p>
      </div>
      <Button variant="ghost" size="sm" onclick={() => navigationStore.navigate('projects')}>
        <span>View all {GUIDED_PROJECTS.length} projects</span>
        <ArrowRight class="h-3.5 w-3.5" />
      </Button>
    </div>

    <div class="grid grid-cols-1 gap-4 md:grid-cols-3">
      {#each featuredProjects as project (project.id)}
        <a
          href={getProjectUrl(project.id)}
          class="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs transition-all hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-sm"
        >
          <div>
            <div class="flex items-center justify-between gap-2">
              <span class="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                <FolderKanban class="h-4.5 w-4.5" />
              </span>
              <span class="text-[11px] font-semibold text-slate-500">
                ~{project.estimatedMinutes} min
              </span>
            </div>
            <h3 class="mt-3 text-sm font-bold text-slate-900 group-hover:text-blue-700">
              {project.title}
            </h3>
            <p class="mt-1 text-xs leading-relaxed text-slate-600">{project.tagline}</p>
          </div>
          <div class="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-blue-600">
            <span>Open project brief</span>
            <ArrowRight class="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </div>
        </a>
      {/each}
    </div>
  </section>

  <!-- SECTION G: LEARNING JOURNEY + REAL PROGRESS & ACHIEVEMENTS -->
  <div class="grid grid-cols-1 gap-6 lg:grid-cols-12">
    <section
      aria-labelledby="journey-heading"
      class="bg-adventure-grid rounded-2xl border border-slate-200/80 bg-white p-6 shadow-2xs lg:col-span-7"
    >
      <h2 id="journey-heading" class="text-base font-bold text-slate-900">
        How Your Adventure Works
      </h2>
      <p class="mt-1 text-xs text-slate-600 sm:text-sm">
        See it, hear it, try it, get immediate feedback, and build real things at your own pace.
      </p>

      <div class="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {#each adventureStages as stage (stage.step)}
          <div class="rounded-xl border border-slate-200/80 bg-white/95 p-3 shadow-2xs">
            <span
              class="inline-flex rounded-full px-2 py-0.5 text-[11px] font-extrabold {stage.accent}"
            >
              {stage.step}
            </span>
            <p class="mt-2 text-xs font-bold text-slate-900">{stage.label}</p>
            <p class="mt-0.5 text-[11px] leading-snug text-slate-500">{stage.detail}</p>
          </div>
        {/each}
      </div>
    </section>

    <section
      aria-labelledby="progress-summary-heading"
      class="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-6 shadow-2xs lg:col-span-5"
    >
      <div>
        <div class="flex items-center justify-between gap-2">
          <div>
            <h2 id="progress-summary-heading" class="text-base font-bold text-slate-900">
              Your Real Progress
            </h2>
            <p class="text-xs font-semibold text-blue-700">
              Level {levelInfo.level} • {levelInfo.title} ({levelInfo.currentXp} XP)
            </p>
          </div>
          <Award class="h-5 w-5 text-emerald-600" />
        </div>

        <div class="mt-3 flex items-center gap-3">
          <div class="h-2.5 flex-1 overflow-hidden rounded-full bg-slate-100">
            <div
              class="h-full rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 transition-all duration-500"
              style="width: {progressPercent}%"
            ></div>
          </div>
          <span class="text-xs font-bold text-slate-700">{progressPercent}%</span>
        </div>

        <div class="mt-4 grid grid-cols-3 gap-2.5">
          <div class="rounded-xl border border-slate-100 bg-slate-50 px-3 py-2.5">
            <p class="text-[10px] font-semibold text-slate-500 uppercase">Missions</p>
            <p class="mt-0.5 text-lg font-extrabold text-slate-900">
              {completedCount}<span class="text-xs font-medium text-slate-400">/{totalLessons}</span>
            </p>
          </div>
          <div class="rounded-xl border border-slate-100 bg-slate-50 px-3 py-2.5">
            <p class="text-[10px] font-semibold text-slate-500 uppercase">Projects</p>
            <p class="mt-0.5 text-lg font-extrabold text-blue-700">
              {completedProjectIds.length}<span class="text-xs font-medium text-slate-400">
                /{GUIDED_PROJECTS.length}
              </span>
            </p>
          </div>
          <div class="rounded-xl border border-slate-100 bg-slate-50 px-3 py-2.5">
            <p class="text-[10px] font-semibold text-slate-500 uppercase">Badges</p>
            <p class="mt-0.5 text-lg font-extrabold text-emerald-700">
              {earnedAchievementIds.length}<span class="text-xs font-medium text-slate-400">
                /{ACHIEVEMENT_DEFINITIONS.length}
              </span>
            </p>
          </div>
        </div>
      </div>

      <div class="mt-4 flex flex-wrap items-center justify-between gap-2 pt-1">
        <a
          href="/dashboard/passport"
          class="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 transition-colors hover:text-blue-700"
        >
          <span>Open Passport &amp; Avatar</span>
          <ArrowRight class="h-3.5 w-3.5" />
        </a>
        <a
          href="/dashboard/progress"
          class="text-xs font-semibold text-slate-500 hover:text-slate-800"
        >
          All badges →
        </a>
      </div>
    </section>
  </div>
</div>
