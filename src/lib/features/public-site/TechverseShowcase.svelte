<script lang="ts">
  const stages = [
    {
      step: 'Stage 01',
      title: 'Emerging Workshop',
      detail: 'Start with visual algorithms, variables, and your first interactive experiments.',
      barWidth: 'w-1/4',
    },
    {
      step: 'Stage 02',
      title: 'Growing Tech City',
      detail: 'Unlock new districts as you explore AI neural networks, data tables, and SQL.',
      barWidth: 'w-2/4',
    },
    {
      step: 'Stage 03',
      title: 'Connected Districts',
      detail: 'Link skills across disciplines to build practical projects and defend digital systems.',
      barWidth: 'w-3/4',
    },
    {
      step: 'Stage 04',
      title: 'Thriving Techverse',
      detail: 'Grow from curious beginner into a confident creator ready for deeper engineering.',
      barWidth: 'w-full',
    },
  ]
</script>

<section
  aria-labelledby="techverse-heading"
  class="border-t border-slate-800/80 bg-gradient-to-b from-slate-950 via-indigo-950/35 to-slate-950 py-16 text-white sm:py-24"
>
  <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <div class="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
      <div class="space-y-4 lg:col-span-5">
        <p class="text-xs font-extrabold tracking-widest text-violet-400 uppercase">
          The Techverse Vision
        </p>
        <h2
          id="techverse-heading"
          class="text-3xl font-black tracking-tight text-white uppercase sm:text-4xl"
        >
          Learning That Changes Your World.
        </h2>
        <p class="text-sm leading-relaxed text-slate-300 sm:text-base">
          Every skill you develop opens new possibilities. Explore territories, earn real Passport
          stamps, connect ideas across disciplines and build your own technology journey.
        </p>
        <p class="text-xs leading-relaxed text-slate-400">
          Today you can explore 4 live worlds, earn XP and achievements, and customise your avatar.
          Additional worlds and deeper city-building milestones are part of our active roadmap.
        </p>
      </div>

      <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
        {#each stages as stage (stage.step)}
          <div class="rounded-2xl border border-slate-800 bg-slate-900/75 p-5">
            <span class="text-[10px] font-extrabold tracking-widest text-cyan-300 uppercase">
              {stage.step}
            </span>
            <h3 class="mt-1 text-base font-bold text-white">{stage.title}</h3>
            <p class="mt-1.5 text-xs leading-relaxed text-slate-300">{stage.detail}</p>
            <div class="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
              <div
                class="h-full rounded-full bg-gradient-to-r from-cyan-400 to-violet-500 {stage.barWidth}"
              ></div>
            </div>
          </div>
        {/each}
      </div>
    </div>
  </div>
</section>
