<script lang="ts">
  import {
    ArrowRight,
    CheckCircle2,
    ChevronDown,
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
  import { getVoiceProfileForDomain } from '$lib/features/voice/narration.svelte'
  import ProgressiveDialogue from '$lib/features/voice/ProgressiveDialogue.svelte'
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
  const voiceProfile = $derived(getVoiceProfileForDomain(domain.id))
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

  let isGuideSpeaking = $state(false)
</script>

<div class="space-y-7">
  <!-- A. Visual Hero with Distinct World Identity + Avatar Guide Introduction -->
  <section
    aria-label={`${domain.name} Introduction`}
    class="relative overflow-hidden rounded-3xl border border-slate-800 bg-slate-950 bg-gradient-to-br {intro.heroGradient} p-6 text-white shadow-lg sm:p-8"
  >
    <div class="bg-navy-grid pointer-events-none absolute inset-0 opacity-55"></div>
    <div class="relative grid grid-cols-1 items-center gap-7 lg:grid-cols-12">
      <div class="space-y-4 lg:col-span-7">
        <div class="flex flex-wrap items-center gap-2 text-xs font-semibold">
          <span class="rounded-full bg-white/15 px-3 py-1 text-white ring-1 ring-white/25">
            {intro.heroBadge}
          </span>
          <span class="rounded-full bg-white/10 px-3 py-1 text-slate-200">
            {completedCount} / {lessons.length} Missions Complete
          </span>
          <span class="rounded-full bg-emerald-400/20 px-3 py-1 text-emerald-200">
            {intro.priorExperience.suitability}
          </span>
        </div>

        <h1 class="text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
          {domain.name}
        </h1>
        <p class="max-w-xl text-sm font-medium leading-relaxed text-sky-100 sm:text-base">
          {intro.heroStatement}
        </p>

        <!-- Avatar Guide Personal Track Introduction (Progressive Text + Character Voice) -->
        <div
          class="flex flex-col gap-3.5 rounded-2xl border border-white/15 bg-slate-950/75 p-4 backdrop-blur-md sm:flex-row sm:items-start"
        >
          {#if guide.portraitPath}
            <div class="relative shrink-0 self-center sm:self-start">
              <img
                src={guide.portraitPath}
                alt={`${guide.codename} (${guide.fullName}) - ${guide.role}`}
                class="h-20 w-20 rounded-2xl border-2 object-cover shadow-md transition-all {isGuideSpeaking
                  ? 'border-cyan-400 ring-2 ring-cyan-400/40'
                  : 'border-white/25'}"
              />
              {#if isGuideSpeaking}
                <div
                  class="absolute -right-1 -bottom-1 flex h-5 items-end gap-0.5 rounded-full bg-cyan-400 px-1.5 py-1 text-slate-950 shadow-sm"
                  aria-label={`${guide.codename} speaking`}
                >
                  <span class="animate-voice-bar-1 h-2.5 w-0.5 rounded-full bg-slate-950"></span>
                  <span class="animate-voice-bar-2 h-3 w-0.5 rounded-full bg-slate-950"></span>
                  <span class="animate-voice-bar-3 h-2 w-0.5 rounded-full bg-slate-950"></span>
                </div>
              {/if}
            </div>
          {/if}
          <div class="min-w-0 flex-1 space-y-2">
            <div class="flex flex-wrap items-center gap-2">
              <span class="rounded-full bg-white/15 px-2.5 py-0.5 text-[10px] font-extrabold tracking-wide text-cyan-200 uppercase">
                Meet {guide.codename}
              </span>
              <span class="text-xs font-semibold text-white">{guide.fullName}</span>
              <span class="text-[11px] font-medium text-slate-300">• {guide.role}</span>
            </div>
            <ProgressiveDialogue
              segments={guide.trackIntroDialogue}
              characterId={voiceProfile.characterId}
              speakerName={guide.codename}
              autoSpeak={true}
              dark={true}
              onSpeakingChange={(speaking) => (isGuideSpeaking = speaking)}
            />
          </div>
        </div>

        <div class="flex flex-wrap items-center gap-3 pt-1">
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

  <!-- B. Concise Visual Explanation -->
  <section
    aria-labelledby="what-is-field-heading"
    class="rounded-2xl border {intro.accentBorder} bg-white p-5 shadow-2xs sm:p-6"
  >
    <div class="flex items-start gap-4">
      <div class="hidden shrink-0 sm:block">
        <MascotPip mood="explaining" size="sm" label="Pip explaining this field" />
      </div>
      <div class="space-y-1.5">
        <span class="inline-block rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase {intro.accentPill}">
          The Big Idea
        </span>
        <h2 id="what-is-field-heading" class="text-lg font-bold text-slate-900">
          {intro.whatIsField.headline}
        </h2>
        <p class="text-sm leading-relaxed text-slate-700">
          {intro.whatIsField.visualAnalogy}
        </p>
      </div>
    </div>
  </section>

  <!-- C. Interactive First Discovery Activity -->
  <section aria-label="Try your first interactive activity">
    <TrackFirstActivity domainId={domain.id as ActiveDomainId} />
  </section>

  <!-- D. Visual Mission Roadmap -->
  <section aria-labelledby="roadmap-heading" class="space-y-4">
    <div class="flex flex-wrap items-end justify-between gap-2">
      <div>
        <h2 id="roadmap-heading" class="text-lg font-extrabold text-slate-900">
          Your Visual Mission Roadmap
        </h2>
        <p class="text-xs text-slate-600 sm:text-sm">
          Follow the missions in order or jump straight to any concept you want to explore.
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
            class="group flex flex-col justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs transition-all hover:border-blue-300 hover:shadow-sm sm:flex-row sm:items-center sm:p-5"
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

  <!-- E. Progressive Disclosure: Real-World Relevance, Prerequisites & Track Projects -->
  <section aria-label="Additional track details" class="space-y-3">
    <details class="group rounded-2xl border border-slate-200 bg-white shadow-2xs" open>
      <summary
        class="flex cursor-pointer list-none items-center justify-between gap-3 px-5 py-4 text-sm font-bold text-slate-900 transition-colors hover:bg-slate-50/80"
      >
        <span>Why Learn {domain.shortName}? & What You Will Build</span>
        <ChevronDown
          class="h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 group-open:rotate-180"
        />
      </summary>
      <div class="space-y-5 border-t border-slate-100 px-5 py-4">
        <div class="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {#each intro.whyLearnIt as item (item.title)}
            <div class="rounded-xl border border-slate-100 bg-slate-50/70 p-3.5">
              <p class="text-xs font-bold text-slate-900">{item.title}</p>
              <p class="mt-1 text-xs leading-relaxed text-slate-600">{item.detail}</p>
            </div>
          {/each}
        </div>

        {#if trackProjects.length > 0}
          <div class="space-y-2.5">
            <h3 class="text-xs font-bold tracking-wide text-slate-500 uppercase">
              Practical Projects in This World
            </h3>
            <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {#each trackProjects as proj (proj.id)}
                <a
                  href={getProjectUrl(proj.id)}
                  class="group/proj flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-3.5 transition-all hover:border-blue-300 hover:shadow-2xs"
                >
                  <span class="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
                    <FolderKanban class="h-4 w-4" />
                  </span>
                  <div class="min-w-0 flex-1">
                    <p class="text-sm font-bold text-slate-900 group-hover/proj:text-blue-700">
                      {proj.title}
                    </p>
                    <p class="mt-0.5 text-xs leading-relaxed text-slate-600">{proj.tagline}</p>
                  </div>
                </a>
              {/each}
            </div>
          </div>
        {/if}
      </div>
    </details>

    <details class="group rounded-2xl border border-slate-200 bg-white shadow-2xs">
      <summary
        class="flex cursor-pointer list-none items-center justify-between gap-3 px-5 py-4 text-sm font-bold text-slate-900 transition-colors hover:bg-slate-50/80"
      >
        <span class="flex items-center gap-2">
          <ShieldCheck class="h-4 w-4 text-emerald-600" />
          <span>Prerequisites, Plain Summary & How You Will Learn</span>
        </span>
        <ChevronDown
          class="h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 group-open:rotate-180"
        />
      </summary>
      <div class="grid grid-cols-1 gap-4 border-t border-slate-100 px-5 py-4 lg:grid-cols-2">
        <div class="space-y-2.5 rounded-xl border border-emerald-200/80 bg-emerald-50/50 p-4">
          <p class="text-xs font-bold tracking-wide text-emerald-800 uppercase">
            Prior Experience
          </p>
          <p class="text-sm font-bold text-slate-900">{intro.priorExperience.suitability}</p>
          <p class="text-xs leading-relaxed text-slate-700">
            {intro.priorExperience.prerequisites}
          </p>
          <p class="text-xs leading-relaxed text-slate-600">{intro.priorExperience.reassurance}</p>
          <p class="border-t border-emerald-200/70 pt-2 text-xs leading-relaxed text-slate-600">
            {intro.whatIsField.plainSummary}
          </p>
        </div>

        <div class="space-y-2.5 rounded-xl border border-slate-200 bg-slate-50/70 p-4">
          <p class="text-xs font-bold tracking-wide text-slate-600 uppercase">How You Will Learn</p>
          {#each intro.howYouLearn as pillar (pillar.title)}
            <div class="flex items-start gap-2">
              <Sparkles class="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-600" />
              <div>
                <p class="text-xs font-bold text-slate-900">{pillar.title}</p>
                <p class="text-xs leading-relaxed text-slate-600">{pillar.detail}</p>
              </div>
            </div>
          {/each}
        </div>
      </div>
    </details>
  </section>

  <!-- F. Clear Start Journey CTA Footer -->
  {#if nextUnfinished}
    <section
      aria-label="Start learning journey"
      class="flex flex-col items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs sm:flex-row"
    >
      <div>
        <h2 class="text-base font-extrabold text-slate-900">
          Ready to begin {domain.shortName}?
        </h2>
        <p class="text-xs text-slate-600 sm:text-sm">
          Jump into Mission {nextUnfinished.number}: {nextUnfinished.title} - interactive, visual,
          and self-paced.
        </p>
      </div>
      <a
        href={nextUnfinished.url}
        class="inline-flex shrink-0 items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-bold text-white shadow-xs transition-colors hover:bg-blue-700"
      >
        <span>{completedCount > 0 ? 'Continue Learning' : 'Begin Mission 1'}</span>
        <ArrowRight class="h-4 w-4" />
      </a>
    </section>
  {/if}
</div>
