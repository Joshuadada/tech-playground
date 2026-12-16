<script lang="ts">
  import {
    ArrowRight,
    CheckCircle2,
    Clock,
    Compass,
    FlaskConical,
    FolderKanban,
    ShieldCheck,
    Sparkles,
  } from '@lucide/svelte'
  import type { ActiveDomainId, LearningDomainDefinition } from '$lib/types/domain'
  import type { TrackIntroContent } from '$lib/domains/track-intros'
  import { GUIDED_PROJECTS } from '$lib/domains/registry'
  import { getProjectUrl } from '$lib/platform/routing'
  import { navigationStore } from '$lib/stores/navigation.svelte'
  import { progressStore } from '$lib/stores/progress.svelte'
  import { getGuideByDomain } from '$lib/features/characters/character-registry'
  import Button from '$lib/components/ui/Button.svelte'
  import Badge from '$lib/components/ui/Badge.svelte'
  import TrackHeroIllustration from '$lib/components/illustrations/tracks/TrackHeroIllustration.svelte'
  import TrackFirstActivity from '$lib/components/discovery/TrackFirstActivity.svelte'
  import MascotPip from '$lib/components/illustrations/MascotPip.svelte'

  export interface TrackRoadmapLesson {
    id: string
    number: number
    title: string
    summary: string
    estimatedMinutes: number
    url: string
  }

  interface Props {
    domain: LearningDomainDefinition
    intro: TrackIntroContent
    lessons: TrackRoadmapLesson[]
  }

  const { domain, intro, lessons }: Props = $props()

  const guide = $derived(getGuideByDomain(domain.id as ActiveDomainId))
  const completedIds = $derived(progressStore.data.completedModuleIds)

  // Stamp this technology world in the learner's Passport when visited on client
  $effect(() => {
    if (typeof window !== 'undefined') {
      progressStore.markDomainVisited(domain.id as ActiveDomainId)
    }
  })
  const completedCount = $derived(lessons.filter((l) => completedIds.includes(l.id)).length)
  const firstLesson = $derived(lessons[0])
  const nextUnfinished = $derived(lessons.find((l) => !completedIds.includes(l.id)) ?? firstLesson)
  const trackProjects = $derived(
    GUIDED_PROJECTS.filter((p) => p.domainId === (domain.id as ActiveDomainId))
  )
</script>

<div class="space-y-8">
  <!-- A. Visual Hero with Distinct Track Identity -->
  <section
    aria-label={`${domain.name} Introduction`}
    class="relative overflow-hidden rounded-3xl border border-slate-800 bg-slate-950 bg-gradient-to-br {intro.heroGradient} p-6 text-white shadow-lg sm:p-8"
  >
    <div class="bg-navy-grid pointer-events-none absolute inset-0 opacity-60"></div>
    <div class="relative grid grid-cols-1 items-center gap-7 lg:grid-cols-12">
      <div class="space-y-4 lg:col-span-7">
        <div class="flex flex-wrap items-center gap-2 text-xs font-semibold">
          <span class="rounded-full bg-white/15 px-3 py-1 text-white ring-1 ring-white/25">
            {intro.heroBadge}
          </span>
          <span class="rounded-full bg-white/10 px-3 py-1 text-slate-200">
            {completedCount} / {lessons.length} Missions Complete
          </span>
        </div>

        <h1 class="text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
          {domain.name}
        </h1>
        <p class="text-base font-semibold text-sky-100 sm:text-lg">
          {intro.heroStatement}
        </p>
        <p class="max-w-xl text-xs leading-relaxed text-slate-300 sm:text-sm">
          {intro.simpleExplanation}
        </p>

        <div class="flex flex-wrap items-center gap-3 pt-2">
          {#if nextUnfinished}
            <a
              href={nextUnfinished.url}
              class="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-bold text-slate-950 shadow-sm transition-all hover:bg-sky-50"
            >
              <span>
                {completedCount > 0 ? `Continue Mission ${nextUnfinished.number}` : 'Start Mission 1'}
              </span>
              <ArrowRight class="h-4 w-4" />
            </a>
          {/if}

          {#if domain.featuredLabSection}
            <Button
              variant="outline"
              size="md"
              onclick={() => navigationStore.navigate(domain.featuredLabSection!)}
              class="border-white/30 bg-white/10 text-white hover:bg-white/20"
            >
              <FlaskConical class="h-4 w-4" />
              <span>Open Track Playground</span>
            </Button>
          {/if}
        </div>
      </div>

      <div class="lg:col-span-5">
        <TrackHeroIllustration domainId={domain.id as ActiveDomainId} size="hero" />
      </div>
    </div>
  </section>

  <!-- Meet Your Modern Anime World Guide -->
  <section
    aria-label={`Meet ${guide.codename}`}
    class="flex flex-col items-center gap-4 rounded-2xl border {guide.accentBorderClass} bg-white p-5 shadow-2xs sm:flex-row"
  >
    {#if guide.portraitPath}
      <img
        src={guide.portraitPath}
        alt={`${guide.codename} (${guide.fullName}) — ${guide.role}`}
        class="h-20 w-20 shrink-0 rounded-2xl border-2 object-cover shadow-xs {guide.accentBorderClass}"
      />
    {/if}
    <div class="space-y-1 text-center sm:text-left">
      <div class="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
        <span class="rounded-full px-2.5 py-0.5 text-[11px] font-extrabold {guide.accentBgClass} {guide.accentTextClass}">
          World Guide • {guide.codename}
        </span>
        <span class="text-xs font-semibold text-slate-500">{guide.fullName} • {guide.worldName}</span>
      </div>
      <p class="text-sm font-medium leading-relaxed text-slate-800">“{guide.welcomeLine}”</p>
    </div>
  </section>

  <!-- B. What Is This Field? & G. Prior Experience Required -->
  <div class="grid grid-cols-1 gap-5 lg:grid-cols-12">
    <section
      aria-labelledby="what-is-field-heading"
      class="space-y-4 rounded-2xl border {intro.accentBorder} bg-white p-6 shadow-2xs lg:col-span-8"
    >
      <div class="flex items-start gap-4">
        <div class="hidden shrink-0 sm:block">
          <MascotPip mood="explaining" size="sm" label="Pip explaining this field" />
        </div>
        <div class="space-y-2">
          <span class="inline-block rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase {intro.accentPill}">
            What Is This Field?
          </span>
          <h2 id="what-is-field-heading" class="text-lg font-bold text-slate-900">
            {intro.whatIsField.headline}
          </h2>
          <p class="text-sm leading-relaxed text-slate-700">
            {intro.whatIsField.visualAnalogy}
          </p>
          <p class="text-xs leading-relaxed text-slate-500 sm:text-sm">
            {intro.whatIsField.plainSummary}
          </p>
        </div>
      </div>
    </section>

    <!-- G. Prior Experience Required -->
    <section
      aria-labelledby="prereq-heading"
      class="flex flex-col justify-between rounded-2xl border border-emerald-200 bg-emerald-50/50 p-6 lg:col-span-4"
    >
      <div class="space-y-2.5">
        <div class="flex items-center gap-2 text-emerald-800">
          <ShieldCheck class="h-5 w-5" />
          <h2 id="prereq-heading" class="text-sm font-bold uppercase">
            Prior Experience?
          </h2>
        </div>
        <p class="text-sm font-bold text-slate-900">{intro.priorExperience.suitability}</p>
        <p class="text-xs leading-relaxed text-slate-700">{intro.priorExperience.prerequisites}</p>
      </div>
      <p class="mt-4 rounded-xl bg-white/80 p-3 text-xs leading-relaxed text-slate-600">
        {intro.priorExperience.reassurance}
      </p>
    </section>
  </div>

  <!-- C. Why Should I Learn It? (Real-World Examples) -->
  <section aria-labelledby="why-learn-heading" class="space-y-3">
    <div>
      <h2 id="why-learn-heading" class="text-lg font-extrabold text-slate-900">
        Why Should I Learn {domain.shortName}?
      </h2>
      <p class="text-xs text-slate-600 sm:text-sm">
        Where you see these exact concepts working in the real world every day:
      </p>
    </div>

    <div class="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
      {#each intro.whyLearnIt as item (item.title)}
        <div class="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs">
          <p class="text-sm font-bold text-slate-900">{item.title}</p>
          <p class="mt-1 text-xs leading-relaxed text-slate-600">{item.detail}</p>
        </div>
      {/each}
    </div>
  </section>

  <!-- H. Interactive First Discovery Activity -->
  <section aria-label="Try your first interactive activity">
    <TrackFirstActivity domainId={domain.id as ActiveDomainId} />
  </section>

  <!-- E. What Will I Learn? (Visual Mission Roadmap) -->
  <section aria-labelledby="roadmap-heading" class="space-y-4">
    <div class="flex flex-wrap items-end justify-between gap-2">
      <div>
        <h2 id="roadmap-heading" class="text-lg font-extrabold text-slate-900">
          Your Visual Mission Roadmap
        </h2>
        <p class="text-xs text-slate-600 sm:text-sm">
          Follow the missions in order or jump straight to any concept you are curious about.
        </p>
      </div>
      <Badge variant="info">
        <Compass class="h-3 w-3" />
        {lessons.length} Missions • ~{domain.estimatedHours}h total
      </Badge>
    </div>

    <ol class="relative space-y-3 before:absolute before:top-4 before:bottom-4 before:left-5 before:w-0.5 before:bg-slate-200">
      {#each lessons as lesson (lesson.id)}
        {@const isDone = completedIds.includes(lesson.id)}
        <li class="relative pl-12">
          <span
            class="absolute top-5 left-1.5 flex h-7 w-7 items-center justify-center rounded-full text-xs font-extrabold ring-4 ring-slate-50 {isDone
              ? 'bg-emerald-600 text-white'
              : 'bg-blue-600 text-white'}"
          >
            {#if isDone}
              <CheckCircle2 class="h-4 w-4" />
            {:else}
              {lesson.number}
            {/if}
          </span>

          <a
            href={lesson.url}
            class="group flex flex-col justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs transition-all hover:border-blue-300 hover:shadow-sm sm:flex-row sm:items-center"
          >
            <div class="space-y-1">
              <div class="flex flex-wrap items-center gap-2">
                <span class="text-[11px] font-bold tracking-wide text-blue-600 uppercase">
                  Mission {lesson.number}
                </span>
                {#if isDone}
                  <Badge variant="success">Completed</Badge>
                {/if}
              </div>
              <h3 class="text-base font-bold text-slate-900 group-hover:text-blue-700">
                {lesson.title}
              </h3>
              <p class="text-xs leading-relaxed text-slate-600 sm:text-sm">{lesson.summary}</p>
            </div>

            <div class="flex shrink-0 items-center gap-3 text-xs font-semibold text-blue-600">
              <span class="inline-flex items-center gap-1 text-slate-500">
                <Clock class="h-3.5 w-3.5" />
                ~{lesson.estimatedMinutes}m
              </span>
              <span class="inline-flex items-center gap-1">
                <span>{isDone ? 'Replay' : 'Launch'}</span>
                <ArrowRight class="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
            </div>
          </a>
        </li>
      {/each}
    </ol>
  </section>

  <!-- D. What Will I Be Able To Build? & F. How Will I Learn? -->
  <div class="grid grid-cols-1 gap-6 lg:grid-cols-12">
    <section aria-labelledby="projects-preview-heading" class="space-y-3 lg:col-span-7">
      <h2 id="projects-preview-heading" class="text-lg font-extrabold text-slate-900">
        What You Will Build in This Track
      </h2>
      <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {#each trackProjects as proj (proj.id)}
          <a
            href={getProjectUrl(proj.id)}
            class="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs transition-all hover:border-blue-300 hover:shadow-sm"
          >
            <div>
              <span class="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                <FolderKanban class="h-4 w-4" />
              </span>
              <h3 class="mt-2.5 text-sm font-bold text-slate-900 group-hover:text-blue-700">
                {proj.title}
              </h3>
              <p class="mt-1 text-xs leading-relaxed text-slate-600">{proj.tagline}</p>
            </div>
            <span class="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-blue-600">
              <span>View project brief</span>
              <ArrowRight class="h-3 w-3" />
            </span>
          </a>
        {/each}
      </div>
    </section>

    <section aria-labelledby="how-learn-heading" class="space-y-3 lg:col-span-5">
      <h2 id="how-learn-heading" class="text-lg font-extrabold text-slate-900">
        How You Will Learn
      </h2>
      <div class="space-y-2.5 rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs">
        {#each intro.howYouLearn as pillar (pillar.title)}
          <div class="flex items-start gap-2.5 text-xs">
            <Sparkles class="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
            <div>
              <p class="font-bold text-slate-900">{pillar.title}</p>
              <p class="text-slate-600">{pillar.detail}</p>
            </div>
          </div>
        {/each}
      </div>
    </section>
  </div>

  <!-- I. Start the Learning Journey Bottom CTA -->
  <section
    class="flex flex-col items-center justify-between gap-4 rounded-2xl border border-blue-200 bg-blue-50/70 p-6 text-center sm:flex-row sm:text-left"
  >
    <div>
      <h2 class="text-base font-bold text-slate-900">Ready to start {domain.shortName}?</h2>
      <p class="mt-0.5 text-xs text-slate-600 sm:text-sm">
        No account required. Your progress and milestones save privately on your device.
      </p>
    </div>
    {#if nextUnfinished}
      <a
        href={nextUnfinished.url}
        class="inline-flex shrink-0 items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-bold text-white shadow-xs transition-colors hover:bg-blue-700"
      >
        <span>
          {completedCount > 0 ? `Continue Mission ${nextUnfinished.number}` : 'Begin Mission 1'}
        </span>
        <ArrowRight class="h-4 w-4" />
      </a>
    {/if}
  </section>
</div>
