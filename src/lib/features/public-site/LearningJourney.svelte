<script lang="ts">
  import { Compass, FlaskConical, FolderKanban, TrendingUp } from '@lucide/svelte'

  const steps = [
    {
      num: '01',
      title: 'Discover',
      description:
        'Meet anime guides, explore technology worlds and understand new concepts through visual explanations.',
      icon: Compass,
      accent: 'from-cyan-400 to-blue-500',
    },
    {
      num: '02',
      title: 'Experiment',
      description:
        'Interact with simulations, live laboratories, visual tools and guided activities in your browser.',
      icon: FlaskConical,
      accent: 'from-violet-400 to-purple-600',
    },
    {
      num: '03',
      title: 'Build',
      description:
        'Apply what you learn to create real projects and solve practical problems step by step.',
      icon: FolderKanban,
      accent: 'from-teal-400 to-emerald-500',
    },
    {
      num: '04',
      title: 'Grow',
      description:
        'Develop skills, complete challenges, track your real progress and unlock new pathways.',
      icon: TrendingUp,
      accent: 'from-amber-400 to-orange-500',
    },
  ]
</script>

<section
  id="how-it-works"
  aria-labelledby="how-it-works-heading"
  class="scroll-mt-20 border-t border-slate-800/80 bg-slate-950 py-16 text-white sm:py-24"
>
  <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <div class="mx-auto max-w-2xl space-y-3 text-center">
      <p class="text-xs font-extrabold tracking-widest text-cyan-400 uppercase">
        How Learning Works
      </p>
      <h2
        id="how-it-works-heading"
        class="text-3xl font-black tracking-tight text-white uppercase sm:text-4xl"
      >
        From Curious Beginner to Confident Creator.
      </h2>
    </div>

    <div class="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {#each steps as step (step.num)}
        {@const Icon = step.icon}
        <div
          class="relative flex flex-col justify-between rounded-3xl border border-slate-800 bg-slate-900/70 p-6 transition-colors hover:border-slate-700"
        >
          <div class="space-y-4">
            <div class="flex items-center justify-between">
              <span
                class="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br {step.accent} text-slate-950 shadow-md"
              >
                <Icon class="h-5 w-5" />
              </span>
              <span class="text-2xl font-black tracking-tight text-slate-700">{step.num}</span>
            </div>

            <div class="space-y-1.5">
              <h3 class="text-base font-extrabold tracking-wide text-white uppercase">
                {step.title}
              </h3>
              <p class="text-sm leading-relaxed text-slate-300">{step.description}</p>
            </div>
          </div>
        </div>
      {/each}
    </div>
  </div>
</section>
