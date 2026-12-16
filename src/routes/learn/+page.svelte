<script lang="ts">
  import { ArrowRight, BookOpen, Compass } from '@lucide/svelte'
  import { getActiveDomainSummaries } from '$lib/platform/routing'
  import { getGuideByDomain } from '$lib/features/characters/character-registry'
  import { progressStore } from '$lib/stores/progress.svelte'
  import { getDomainLessons } from '$lib/domains/curriculum'
  import { GUIDED_MODULES } from '$lib/data/guided-curriculum'
  import type { ActiveDomainId } from '$lib/types/domain'
  import PageHeader from '$lib/components/ui/PageHeader.svelte'
  import Badge from '$lib/components/ui/Badge.svelte'

  const domains = getActiveDomainSummaries()
  const completedIds = $derived(progressStore.data.completedModuleIds)

  function getCompletedCountForDomain(domainId: ActiveDomainId): number {
    if (domainId === 'ai-ml') {
      return GUIDED_MODULES.filter((m) => completedIds.includes(m.id)).length
    }
    return getDomainLessons(domainId).filter((l) => completedIds.includes(l.id)).length
  }
</script>

<svelte:head>
  <title>My Adventures | Tech Playground</title>
</svelte:head>

<div class="space-y-6">
  <PageHeader
    title="My Adventures"
    description="Choose a technology world to explore its roadmap, try its discovery activity, and launch interactive missions."
  >
    {#snippet badge()}
      <Badge variant="info">
        <BookOpen class="h-3 w-3" />
        {domains.length} Active Worlds
      </Badge>
    {/snippet}
  </PageHeader>

  <div class="grid grid-cols-1 gap-5 md:grid-cols-2">
    {#each domains as dom (dom.id)}
      {@const guide = getGuideByDomain(dom.id as ActiveDomainId)}
      {@const done = getCompletedCountForDomain(dom.id as ActiveDomainId)}
      <div
        class="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs transition-all hover:border-blue-300 hover:shadow-sm"
      >
        <div class="space-y-3">
          <div class="flex items-start justify-between gap-3">
            <div class="flex items-center gap-3">
              {#if guide.portraitPath}
                <img
                  src={guide.portraitPath}
                  alt={`${guide.codename} - ${guide.worldName}`}
                  class="h-12 w-12 shrink-0 rounded-xl border border-slate-200 object-cover"
                />
              {/if}
              <div>
                <p class="text-[11px] font-bold tracking-wide text-blue-600 uppercase">
                  Guide • {guide.codename}
                </p>
                <h2 class="text-lg font-bold text-slate-900">{dom.courseTitle}</h2>
              </div>
            </div>
            <Badge variant={done > 0 ? 'success' : 'neutral'}>
              {done}/{dom.lessonCount} Done
            </Badge>
          </div>
          <p class="text-sm leading-relaxed text-slate-600">{dom.description}</p>
        </div>

        <div class="mt-5 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-4">
          <a
            href={dom.domainUrl}
            class="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
          >
            <Compass class="h-3.5 w-3.5" />
            <span>World Overview</span>
          </a>
          <a
            href={dom.firstLessonUrl}
            class="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-3.5 py-2 text-xs font-bold text-white transition-colors hover:bg-blue-700"
          >
            <span>{done > 0 ? 'Continue Missions' : 'Start Mission 1'}</span>
            <ArrowRight class="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    {/each}
  </div>
</div>
