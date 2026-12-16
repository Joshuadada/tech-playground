<script lang="ts">
  import { ArrowRight, Globe, Cpu } from '@lucide/svelte'
  import { getActiveDomainSummaries } from '$lib/platform/routing'
  import { getAllDomainLessonIds } from '$lib/domains/curriculum'
  import { progressStore } from '$lib/stores/progress.svelte'
  import { getGuideByDomain } from '$lib/features/characters/character-registry'
  import { navigationStore } from '$lib/stores/navigation.svelte'
  import type { ActiveDomainId } from '$lib/types/domain'
  import TrackHeroIllustration from '$lib/components/illustrations/tracks/TrackHeroIllustration.svelte'
  import Button from '$lib/components/ui/Button.svelte'
  import Badge from '$lib/components/ui/Badge.svelte'

  const completedIds = $derived(progressStore.data.completedModuleIds)

  const worlds = $derived(
    getActiveDomainSummaries().map((domain) => {
      const lessonIds = getAllDomainLessonIds(domain.id as ActiveDomainId)
      const done = lessonIds.filter((id) => completedIds.includes(id)).length
      const pct = lessonIds.length > 0 ? Math.round((done / lessonIds.length) * 100) : 0
      const guide = getGuideByDomain(domain.id as ActiveDomainId)
      return { domain, done, total: lessonIds.length, pct, guide }
    })
  )

  const upcomingWorlds = [
    {
      name: 'Web Development World',
      guide: 'NOVA',
      tagline: 'Build responsive webpages, interactive components, and modern CSS layouts.',
      icon: Globe,
    },
    {
      name: 'Robotics World',
      guide: 'SPARK',
      tagline: 'Connect sensors, actuators, and automated control loops to hardware.',
      icon: Cpu,
    },
  ]
</script>

<section aria-labelledby="domains-heading" class="space-y-4">
  <div class="flex flex-wrap items-end justify-between gap-2">
    <div>
      <h2 id="domains-heading" class="text-xl font-extrabold tracking-tight text-slate-900">
        Explore Technology Worlds
      </h2>
      <p class="mt-0.5 text-sm text-slate-600">
        Every world has its own anime guide, interactive first activity, visual roadmap, and live
        laboratory.
      </p>
    </div>
    <Button variant="ghost" size="sm" onclick={() => navigationStore.navigate('explore')}>
      <span>All worlds &amp; roadmap</span>
      <ArrowRight class="h-3.5 w-3.5" />
    </Button>
  </div>

  <!-- 4 Active Explorable Worlds -->
  <div class="grid grid-cols-1 gap-5 sm:grid-cols-2">
    {#each worlds as { domain, done, total, pct, guide } (domain.id)}
      <a
        href={domain.domainUrl}
        class="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-2xs transition-all duration-200 hover:-translate-y-1 hover:border-blue-300 hover:shadow-md focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"
      >
        <div class="relative p-3 pb-0">
          <TrackHeroIllustration domainId={domain.id as ActiveDomainId} size="card" />
          {#if guide.portraitPath}
            <img
              src={guide.portraitPath}
              alt={`Guide ${guide.codename}`}
              class="absolute right-6 bottom-2 h-13 w-13 rounded-2xl border-2 border-white object-cover shadow-md transition-transform duration-200 group-hover:scale-105"
            />
          {/if}
        </div>

        <div class="flex flex-1 flex-col justify-between p-5">
          <div>
            <div class="flex items-center justify-between gap-2">
              <h3 class="text-base font-extrabold text-slate-900 group-hover:text-blue-700">
                {guide.worldName}
              </h3>
              <span class="shrink-0 rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-bold text-slate-700">
                {done}/{total} done
              </span>
            </div>
            <p class="mt-0.5 text-[11px] font-bold {guide.accentTextClass}">
              {domain.shortName} • Led by {guide.codename}
            </p>
            <p class="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
              {domain.tagline}
            </p>
          </div>

          <div class="mt-4 space-y-2.5 border-t border-slate-100 pt-3">
            <div class="h-1.5 overflow-hidden rounded-full bg-slate-100">
              <div
                class="h-full rounded-full bg-blue-600 transition-all duration-300"
                style="width: {pct}%"
              ></div>
            </div>
            <div class="flex items-center justify-between text-xs font-semibold text-blue-600">
              <span class="text-slate-500">{domain.difficultyRange}</span>
              <span class="inline-flex items-center gap-1">
                <span>Enter World</span>
                <ArrowRight class="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
            </div>
          </div>
        </div>
      </a>
    {/each}
  </div>

  <!-- 2 Clearly Labelled Upcoming Future Worlds (No Fake Routes) -->
  <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
    {#each upcomingWorlds as w (w.name)}
      {@const Icon = w.icon}
      <div
        class="flex items-center justify-between gap-4 rounded-2xl border border-dashed border-slate-300 bg-slate-50/80 px-5 py-4"
      >
        <div class="flex items-center gap-3.5">
          <div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-slate-500 shadow-2xs">
            <Icon class="h-5 w-5" />
          </div>
          <div>
            <p class="text-sm font-bold text-slate-800">{w.name}</p>
            <p class="text-xs text-slate-500">{w.tagline}</p>
          </div>
        </div>
        <Badge variant="neutral" class="shrink-0">Coming Later</Badge>
      </div>
    {/each}
  </div>
</section>
