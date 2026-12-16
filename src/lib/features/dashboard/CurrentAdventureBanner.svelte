<script lang="ts">
  import { ArrowRight, Sparkles } from '@lucide/svelte'
  import { progressStore } from '$lib/stores/progress.svelte'
  import { PROGRAMMING_LESSONS, getDomainLessonById } from '$lib/domains/curriculum'
  import { GUIDED_MODULES } from '$lib/data/guided-curriculum'
  import { getGuideByDomain } from '$lib/features/characters/character-registry'
  import { getLessonUrl } from '$lib/platform/routing'
  import type { ActiveDomainId } from '$lib/types/domain'
  import Badge from '$lib/components/ui/Badge.svelte'

  const completedIds = $derived(progressStore.data.completedModuleIds)
  const inProgressId = $derived(progressStore.data.inProgressModuleId)

  const currentAdventure = $derived.by(() => {
    // Check if returning learner has an active/in-progress lesson
    if (inProgressId) {
      const domainLesson = getDomainLessonById(inProgressId)
      if (domainLesson) {
        return {
          isNew: false,
          domainId: domainLesson.domainId,
          title: domainLesson.title,
          subtitle: `Mission ${domainLesson.number} • ${domainLesson.summary}`,
          url: getLessonUrl(domainLesson.domainId, domainLesson.id),
          cta: `Resume Mission ${domainLesson.number}`,
        }
      }
      const aiMod = GUIDED_MODULES.find((m) => m.id === inProgressId)
      if (aiMod) {
        return {
          isNew: false,
          domainId: 'ai-ml' as ActiveDomainId,
          title: aiMod.title,
          subtitle: `AI Lesson ${aiMod.number} • ${aiMod.summary}`,
          url: getLessonUrl('ai-ml', aiMod.id),
          cta: `Resume Lesson ${aiMod.number}`,
        }
      }
    }

    // Default first-time adventure
    const first = PROGRAMMING_LESSONS[0]!
    return {
      isNew: completedIds.length === 0,
      domainId: 'programming' as ActiveDomainId,
      title: 'Your First Technology Adventure: Algorithms & Steps',
      subtitle:
        'Enter BYTE’s Programming Workshop to trace your first live algorithm and see the real JavaScript behind it.',
      url: getLessonUrl('programming', first.id),
      cta: 'Enter Mission 1',
    }
  })

  const guide = $derived(getGuideByDomain(currentAdventure.domainId))
</script>

<section
  aria-labelledby="current-adventure-heading"
  class="rounded-2xl border border-blue-200/90 bg-gradient-to-r from-white via-blue-50/40 to-cyan-50/40 p-5 shadow-2xs sm:p-6"
>
  <div class="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
    <div class="flex items-start gap-4">
      {#if guide.portraitPath}
        <img
          src={guide.portraitPath}
          alt={`Guide ${guide.codename}`}
          class="h-16 w-16 shrink-0 rounded-2xl border-2 object-cover shadow-xs {guide.accentBorderClass}"
        />
      {/if}

      <div class="space-y-1">
        <div class="flex flex-wrap items-center gap-2">
          <Badge variant="info">
            <Sparkles class="h-3 w-3" />
            {currentAdventure.isNew ? 'Recommended First Mission' : 'Your Current Adventure'}
          </Badge>
          <span class="text-xs font-bold {guide.accentTextClass}">
            {guide.worldName} • Guide {guide.codename}
          </span>
        </div>
        <h2 id="current-adventure-heading" class="text-base font-extrabold text-slate-900 sm:text-lg">
          {currentAdventure.title}
        </h2>
        <p class="max-w-2xl text-xs leading-relaxed text-slate-600 sm:text-sm">
          {currentAdventure.subtitle}
        </p>
      </div>
    </div>

    <a
      href={currentAdventure.url}
      class="inline-flex shrink-0 items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-bold text-white shadow-xs transition-all hover:bg-blue-700"
    >
      <span>{currentAdventure.cta}</span>
      <ArrowRight class="h-4 w-4" />
    </a>
  </div>
</section>
