<script lang="ts">
  import {
    ArrowRight,
    Code2,
    BrainCircuit,
    Database,
    ShieldCheck,
    Globe,
    Cloud,
    Cpu,
    CheckCircle2,
    Clock,
    FlaskConical,
    Compass,
  } from '@lucide/svelte'
  import { ACTIVE_DOMAINS, PLANNED_DOMAINS } from '../../domains/registry'
  import { getAllDomainLessonIds } from '../../domains/curriculum'
  import { getDomainUrl } from '../../platform/routing'
  import { navigationStore } from '../../stores/navigation.svelte'
  import { progressStore } from '../../stores/progress.svelte'
  import type { ActiveDomainId, DomainId } from '../../types/domain'
  import PageHeader from '../../components/ui/PageHeader.svelte'
  import Badge from '../../components/ui/Badge.svelte'
  import Button from '../../components/ui/Button.svelte'
  import TrackHeroIllustration from '../../components/illustrations/tracks/TrackHeroIllustration.svelte'

  type FilterMode = 'all' | 'beginner' | 'intermediate'
  let difficultyFilter = $state<FilterMode>('all')

  const completedIds = $derived(progressStore.data.completedModuleIds)

  const filteredActiveDomains = $derived(
    ACTIVE_DOMAINS.filter((d) => {
      if (difficultyFilter === 'all') return true
      if (difficultyFilter === 'beginner') return d.difficultyRange.toLowerCase().includes('beginner')
      return d.difficultyRange.toLowerCase().includes('intermediate')
    })
  )

  function getDomainIcon(id: DomainId) {
    switch (id) {
      case 'programming':
        return Code2
      case 'ai-ml':
        return BrainCircuit
      case 'data-science':
        return Database
      case 'cybersecurity':
        return ShieldCheck
      case 'web-dev':
        return Globe
      case 'cloud-networking':
        return Cloud
      case 'robotics-iot':
        return Cpu
    }
  }

  function getAccentClasses(accent: string) {
    switch (accent) {
      case 'teal':
        return {
          border: 'border-teal-200/90 hover:border-teal-300',
          iconBg: 'bg-teal-100 text-teal-700',
          bar: 'bg-teal-600',
          pill: 'bg-teal-50 text-teal-800',
        }
      case 'purple':
        return {
          border: 'border-purple-200/90 hover:border-purple-300',
          iconBg: 'bg-purple-100 text-purple-700',
          bar: 'bg-purple-600',
          pill: 'bg-purple-50 text-purple-800',
        }
      case 'sky':
        return {
          border: 'border-sky-200/90 hover:border-sky-300',
          iconBg: 'bg-sky-100 text-sky-700',
          bar: 'bg-sky-600',
          pill: 'bg-sky-50 text-sky-800',
        }
      case 'amber':
        return {
          border: 'border-amber-200/90 hover:border-amber-300',
          iconBg: 'bg-amber-100 text-amber-800',
          bar: 'bg-amber-600',
          pill: 'bg-amber-50 text-amber-900',
        }
      default:
        return {
          border: 'border-slate-200',
          iconBg: 'bg-slate-100 text-slate-600',
          bar: 'bg-slate-500',
          pill: 'bg-slate-100 text-slate-600',
        }
    }
  }
</script>

<div class="space-y-8">
  <PageHeader
    title="Explore Learning Domains"
    description="Choose any technology discipline to learn interactively. Pathways are independent - start with Programming Foundations or dive straight into AI, Data, or Cybersecurity."
  >
    {#snippet badge()}
      <Badge variant="info">
        <Compass class="h-3 w-3" />
        4 Active Domains
      </Badge>
    {/snippet}

    {#snippet actions()}
      <div class="flex items-center gap-1 rounded-xl border border-slate-200 bg-white p-1">
        {#each ['all', 'beginner', 'intermediate'] as mode (mode)}
          <button
            type="button"
            onclick={() => (difficultyFilter = mode as FilterMode)}
            class="rounded-lg px-3 py-1.5 text-xs font-semibold capitalize transition-colors {difficultyFilter ===
            mode
              ? 'bg-slate-900 text-white'
              : 'text-slate-600 hover:bg-slate-100'}"
          >
            {mode}
          </button>
        {/each}
      </div>
    {/snippet}
  </PageHeader>

  <!-- Active Domains Grid -->
  <section aria-labelledby="active-domains-heading" class="space-y-4">
    <h2 id="active-domains-heading" class="text-lg font-bold text-slate-900">
      Active Interactive Pathways
    </h2>

    <div class="grid grid-cols-1 gap-5 lg:grid-cols-2">
      {#each filteredActiveDomains as domain (domain.id)}
        {@const Icon = getDomainIcon(domain.id)}
        {@const styles = getAccentClasses(domain.accent)}
        {@const lessonIds = getAllDomainLessonIds(domain.id as ActiveDomainId)}
        {@const doneCount = lessonIds.filter((id) => completedIds.includes(id)).length}
        {@const pct = lessonIds.length > 0 ? Math.round((doneCount / lessonIds.length) * 100) : 0}

        <article
          class="flex flex-col justify-between overflow-hidden rounded-2xl border bg-white p-6 shadow-2xs transition-all {styles.border}"
        >
          <div class="space-y-4">
            <TrackHeroIllustration domainId={domain.id as ActiveDomainId} size="card" />

            <div class="flex items-start justify-between gap-3">
              <div class="flex items-center gap-3.5">
                <div
                  class="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl {styles.iconBg}"
                >
                  <Icon class="h-6 w-6" />
                </div>
                <div>
                  <h3 class="text-base font-bold text-slate-900 sm:text-lg">{domain.name}</h3>
                  <p class="text-xs font-medium text-slate-500">{domain.difficultyRange}</p>
                </div>
              </div>
              <span class="shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-semibold {styles.pill}">
                {domain.lessonCount} Lessons • {domain.labCount} {domain.labCount === 1 ? 'Lab' : 'Labs'}
              </span>
            </div>

            <p class="text-sm leading-relaxed text-slate-600">{domain.description}</p>

            <div class="space-y-1.5 rounded-xl bg-slate-50/80 p-3.5">
              <p class="text-[11px] font-bold tracking-wide text-slate-500 uppercase">
                What you will be able to do
              </p>
              <ul class="space-y-1 text-xs text-slate-700">
                {#each domain.outcomes as outcome (outcome)}
                  <li class="flex items-start gap-2">
                    <CheckCircle2 class="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                    <span>{outcome}</span>
                  </li>
                {/each}
              </ul>
            </div>

            <div class="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
              <span><strong>Prerequisites:</strong> {domain.prerequisites}</span>
              <span class="inline-flex items-center gap-1">
                <Clock class="h-3.5 w-3.5" />
                ~{domain.estimatedHours}h
              </span>
            </div>

            <!-- Progress bar -->
            <div class="flex items-center gap-3">
              <div class="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-100">
                <div
                  class="h-full rounded-full transition-all duration-300 {styles.bar}"
                  style="width: {pct}%"
                ></div>
              </div>
              <span class="text-xs font-semibold text-slate-600">
                {doneCount}/{lessonIds.length} done
              </span>
            </div>
          </div>

          <div class="mt-5 flex flex-wrap items-center gap-2.5 border-t border-slate-100 pt-4">
            <a
              href={getDomainUrl(domain.id as ActiveDomainId)}
              class="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-blue-700"
            >
              <span>Explore Track Intro</span>
              <ArrowRight class="h-3.5 w-3.5" />
            </a>

            <Button
              variant="secondary"
              size="sm"
              onclick={() => {
                if (domain.firstLessonId) {
                  navigationStore.navigateToDomainLesson(
                    domain.id as ActiveDomainId,
                    domain.firstLessonId
                  )
                }
              }}
            >
              <span>{doneCount > 0 ? 'Continue Lessons' : 'Start Mission 1'}</span>
            </Button>

            {#if domain.featuredLabSection}
              <Button
                variant="outline"
                size="sm"
                onclick={() => navigationStore.navigate(domain.featuredLabSection!)}
              >
                <FlaskConical class="h-3.5 w-3.5 text-slate-600" />
                <span>Open Playground</span>
              </Button>
            {/if}
          </div>
        </article>
      {/each}
    </div>
  </section>

  <!-- Planned Extensible Future Domains -->
  <section aria-labelledby="planned-domains-heading" class="space-y-4">
    <div>
      <h2 id="planned-domains-heading" class="text-lg font-bold text-slate-900">
        Future Roadmap Domains
      </h2>
      <p class="text-xs text-slate-500 sm:text-sm">
        Our domain registry is built so new disciplines plug directly into Tech Playground without
        restructuring existing pathways. These domains are planned for upcoming releases.
      </p>
    </div>

    <div class="grid grid-cols-1 gap-4 md:grid-cols-3">
      {#each PLANNED_DOMAINS as domain (domain.id)}
        {@const Icon = getDomainIcon(domain.id)}
        <article
          class="flex flex-col justify-between rounded-2xl border border-dashed border-slate-300 bg-slate-50/70 p-5"
        >
          <div class="space-y-3">
            <div class="flex items-center justify-between gap-2">
              <div class="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-slate-500 shadow-2xs">
                <Icon class="h-5 w-5" />
              </div>
              <Badge variant="neutral">Coming Later</Badge>
            </div>
            <div>
              <h3 class="text-sm font-bold text-slate-800">{domain.name}</h3>
              <p class="mt-1 text-xs leading-relaxed text-slate-600">{domain.description}</p>
            </div>
          </div>
          <p class="mt-4 text-[11px] font-medium text-slate-500">
            Recommended prep: {domain.prerequisites}
          </p>
        </article>
      {/each}
    </div>
  </section>
</div>
