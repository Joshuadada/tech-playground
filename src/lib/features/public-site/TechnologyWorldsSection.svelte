<script lang="ts">
  import { ArrowRight, Globe, Cpu } from '@lucide/svelte'
  import { getActiveDomainSummaries } from '$lib/platform/routing'
  import { getGuideByDomain } from '$lib/features/characters/character-registry'
  import type { ActiveDomainId } from '$lib/types/domain'
  import TrackHeroIllustration from '$lib/components/illustrations/tracks/TrackHeroIllustration.svelte'

  const activeWorlds = getActiveDomainSummaries()

  const worldMeta: Record<
    ActiveDomainId,
    { copy: string; accentBorder: string; accentText: string }
  > = {
    programming: {
      copy: 'Learn to think logically, write code, solve problems and build software.',
      accentBorder: 'hover:border-cyan-400/60',
      accentText: 'text-cyan-300',
    },
    'ai-ml': {
      copy: 'Explore how machines learn, recognise patterns and make predictions.',
      accentBorder: 'hover:border-violet-400/60',
      accentText: 'text-violet-300',
    },
    'data-science': {
      copy: 'Discover patterns, work with datasets and turn information into meaningful insights.',
      accentBorder: 'hover:border-teal-400/60',
      accentText: 'text-teal-300',
    },
    cybersecurity: {
      copy: 'Understand digital security, investigate threats and learn how to protect systems.',
      accentBorder: 'hover:border-amber-400/60',
      accentText: 'text-amber-300',
    },
  }

  const upcomingWorlds = [
    {
      title: 'Web & Mobile Development',
      guide: 'NOVA',
      description: 'Design and build websites, applications and interactive digital experiences.',
      icon: Globe,
    },
    {
      title: 'Robotics & Electronics',
      guide: 'SPARK',
      description:
        'Discover how software interacts with hardware, sensors and intelligent machines.',
      icon: Cpu,
    },
  ]
</script>

<section
  id="worlds"
  aria-labelledby="worlds-heading"
  class="scroll-mt-20 border-t border-slate-800/80 bg-slate-950 py-16 text-white sm:py-24"
>
  <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <div class="mx-auto max-w-2xl space-y-3 text-center">
      <p class="text-xs font-extrabold tracking-widest text-cyan-400 uppercase">
        Technology Territories
      </p>
      <h2
        id="worlds-heading"
        class="text-3xl font-black tracking-tight text-white uppercase sm:text-4xl"
      >
        One Playground. A Universe of Possibilities.
      </h2>
      <p class="text-sm leading-relaxed text-slate-300 sm:text-base">
        Discover different areas of technology, experiment with real tools and find the things that
        excite you.
      </p>
    </div>

    <!-- 4 Active Live Worlds -->
    <div class="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
      {#each activeWorlds as world (world.id)}
        {@const domId = world.id as ActiveDomainId}
        {@const guide = getGuideByDomain(domId)}
        {@const meta = worldMeta[domId]}
        <a
          href={world.domainUrl}
          class="group flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/75 p-5 transition-all duration-200 hover:-translate-y-1 hover:bg-slate-900 hover:shadow-2xl motion-reduce:transition-none {meta.accentBorder}"
        >
          <div class="space-y-4">
            <div class="relative overflow-hidden rounded-2xl border border-slate-800/90 bg-slate-950/80 p-3">
              <TrackHeroIllustration domainId={domId} size="card" />
              {#if guide.portraitPath}
                <div
                  class="absolute right-3 bottom-3 flex items-center gap-2 rounded-xl border border-white/20 bg-slate-950/90 p-1.5 pr-3 shadow-lg backdrop-blur-xs"
                >
                  <img
                    src={guide.portraitPath}
                    alt={`${guide.codename} - ${guide.role}`}
                    loading="lazy"
                    class="h-10 w-10 rounded-lg object-cover"
                  />
                  <div>
                    <p class="text-[10px] font-extrabold tracking-wider uppercase {meta.accentText}">
                      Guide • {guide.codename}
                    </p>
                    <p class="text-[11px] font-semibold text-white">{guide.worldName}</p>
                  </div>
                </div>
              {/if}
            </div>

            <div class="space-y-1.5 px-1">
              <div class="flex items-center justify-between gap-2">
                <h3 class="text-lg font-extrabold text-white group-hover:text-cyan-200">
                  {world.name}
                </h3>
                <span
                  class="shrink-0 rounded-full bg-emerald-400/15 px-2.5 py-0.5 text-[10px] font-bold text-emerald-300"
                >
                  Live • {world.lessonCount} Missions
                </span>
              </div>
              <p class="text-sm leading-relaxed text-slate-300">{meta.copy}</p>
            </div>
          </div>

          <div
            class="mt-5 flex items-center justify-between border-t border-slate-800/80 px-1 pt-4 text-xs font-bold {meta.accentText}"
          >
            <span>Enter {guide.worldName}</span>
            <ArrowRight
              class="h-4 w-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
            />
          </div>
        </a>
      {/each}
    </div>

    <!-- 2 Honestly Labelled Planned Worlds -->
    <div class="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
      {#each upcomingWorlds as planned (planned.title)}
        {@const Icon = planned.icon}
        <div
          class="flex items-start justify-between gap-4 rounded-2xl border border-dashed border-slate-800 bg-slate-900/40 p-5"
        >
          <div class="flex items-start gap-3.5">
            <span
              class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-800 bg-slate-900 text-slate-400"
            >
              <Icon class="h-5 w-5" />
            </span>
            <div>
              <p class="text-[10px] font-extrabold tracking-wider text-slate-500 uppercase">
                Planned Guide • {planned.guide}
              </p>
              <h3 class="text-sm font-bold text-slate-200">{planned.title}</h3>
              <p class="mt-1 text-xs leading-relaxed text-slate-400">{planned.description}</p>
            </div>
          </div>
          <span
            class="shrink-0 rounded-full border border-slate-700 bg-slate-900 px-2.5 py-0.5 text-[10px] font-bold text-slate-400"
          >
            Coming Later
          </span>
        </div>
      {/each}
    </div>
  </div>
</section>
