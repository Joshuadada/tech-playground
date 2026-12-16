<script lang="ts">
  import { ArrowRight, CheckCircle2, FolderKanban } from '@lucide/svelte'
  import { GUIDED_PROJECTS } from '$lib/domains/registry'
  import { getProjectUrl } from '$lib/platform/routing'

  const differentiators = [
    'Visual and interactive learning instead of passive walls of text',
    'Real in-browser laboratories for code, neural networks, SQL and cyber safety',
    'Character-guided experiences led by Pip, BYTE, AIDA, PIXEL and SHIELD',
    'Progressive challenges and practical guided projects',
    'Learn completely at your own pace with private local progress',
    'Multiple technology disciplines connected in one ecosystem',
  ]
</script>

<section
  aria-labelledby="creator-studio-heading"
  class="border-t border-slate-800/80 bg-slate-950 py-16 text-white sm:py-24"
>
  <div class="mx-auto max-w-7xl space-y-20 px-4 sm:px-6 lg:px-8">
    <!-- Creator's Studio (Real Implemented Guided Projects) -->
    <div>
      <div class="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
        <div class="max-w-2xl space-y-2.5">
          <p class="text-xs font-extrabold tracking-widest text-cyan-400 uppercase">
            Creator’s Studio
          </p>
          <h2
            id="creator-studio-heading"
            class="text-3xl font-black tracking-tight text-white uppercase sm:text-4xl"
          >
            Your Ideas Deserve to Become Real.
          </h2>
          <p class="text-sm leading-relaxed text-slate-300 sm:text-base">
            Work toward practical creations inside the playground - from logic simulators and
            neural network puzzles to data dashboards and digital safety audits.
          </p>
        </div>

        <a
          href="/playground"
          class="inline-flex shrink-0 items-center gap-2 rounded-xl border border-cyan-400/40 bg-cyan-500/15 px-4 py-2.5 text-xs font-extrabold tracking-wide text-cyan-200 uppercase transition-colors hover:bg-cyan-500/25"
        >
          <span>Explore the Playground</span>
          <ArrowRight class="h-4 w-4" />
        </a>
      </div>

      <div class="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {#each GUIDED_PROJECTS as proj (proj.id)}
          <a
            href={getProjectUrl(proj.id)}
            class="group flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/75 p-5 transition-all hover:border-cyan-400/50 hover:bg-slate-900"
          >
            <div class="space-y-2.5">
              <div class="flex items-center justify-between gap-2">
                <span
                  class="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-300"
                >
                  <FolderKanban class="h-4.5 w-4.5" />
                </span>
                <span class="text-[11px] font-semibold text-slate-400">
                  ~{proj.estimatedMinutes} min
                </span>
              </div>
              <h3 class="text-base font-bold text-white group-hover:text-cyan-200">
                {proj.title}
              </h3>
              <p class="text-xs leading-relaxed text-slate-300">{proj.tagline}</p>
            </div>
            <span class="mt-4 inline-flex items-center gap-1 text-xs font-bold text-cyan-300">
              <span>Open project brief</span>
              <ArrowRight class="h-3.5 w-3.5" />
            </span>
          </a>
        {/each}
      </div>
    </div>

    <!-- Why Tech Playground? -->
    <div
      class="rounded-3xl border border-slate-800 bg-slate-900/70 p-6 sm:p-10"
      aria-labelledby="why-tp-heading"
    >
      <div class="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
        <div class="space-y-3 lg:col-span-5">
          <p class="text-xs font-extrabold tracking-widest text-cyan-400 uppercase">
            Why Tech Playground?
          </p>
          <h2
            id="why-tp-heading"
            class="text-2xl font-black tracking-tight text-white uppercase sm:text-3xl"
          >
            More Than Lessons. A Place to Explore.
          </h2>
          <p class="text-sm leading-relaxed text-slate-300">
            Designed so teenagers, university students, and adult beginners can see how technology
            actually works before writing a single line of complex syntax.
          </p>
        </div>

        <ul class="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-7">
          {#each differentiators as item (item)}
            <li
              class="flex items-start gap-2.5 rounded-xl border border-slate-800/90 bg-slate-950/70 p-3.5 text-xs leading-relaxed text-slate-200"
            >
              <CheckCircle2 class="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
              <span>{item}</span>
            </li>
          {/each}
        </ul>
      </div>
    </div>
  </div>
</section>
