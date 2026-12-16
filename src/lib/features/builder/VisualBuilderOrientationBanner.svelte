<script lang="ts">
  import { X, BookOpen, ArrowRight, Sparkles } from '@lucide/svelte'
  import { navigationStore } from '../../stores/navigation.svelte'

  interface Props {
    starterPrompt?: string | null
    ondismiss?: () => void
  }

  const { starterPrompt = null, ondismiss }: Props = $props()

  const steps = [
    { num: '1', title: 'Review connected blocks' },
    { num: '2', title: 'Click Run Pipeline' },
    { num: '3', title: 'Inspect Curves & Boundary' },
    { num: '4', title: 'Change one setting & re-run' },
  ]
</script>

<section
  aria-label="Quick Start Guide"
  class="rounded-xl border border-blue-200/80 bg-blue-50/40 px-4 py-3.5"
>
  <div class="flex flex-wrap items-center justify-between gap-2">
    <h2 class="text-xs font-semibold text-slate-900">How to Use the Visual AI Builder</h2>

    <div class="flex items-center gap-3">
      <button
        type="button"
        onclick={() => navigationStore.navigateToModule('module-4-layers')}
        class="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:text-blue-900 hover:underline"
      >
        <BookOpen class="h-3.5 w-3.5" />
        <span>Need a refresher? Learn how layers & training work</span>
        <ArrowRight class="h-3 w-3" />
      </button>

      {#if ondismiss}
        <button
          type="button"
          onclick={ondismiss}
          class="inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-xs font-medium text-slate-500 hover:bg-slate-200/60 hover:text-slate-800"
          aria-label="Hide quick start guide"
        >
          <span>Hide</span>
          <X class="h-3.5 w-3.5" />
        </button>
      {/if}
    </div>
  </div>

  {#if starterPrompt}
    <div
      class="mt-2.5 flex items-start gap-2 rounded-lg border border-indigo-200 bg-white px-3 py-2 text-xs text-indigo-950"
      role="status"
    >
      <Sparkles class="mt-0.5 h-3.5 w-3.5 shrink-0 text-indigo-600" />
      <p class="leading-relaxed font-medium">{starterPrompt}</p>
    </div>
  {/if}

  <ol class="mt-2.5 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-slate-700">
    {#each steps as step (step.num)}
      <li class="flex items-center gap-1.5">
        <span
          class="flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-blue-600 text-[10px] font-semibold text-white"
        >
          {step.num}
        </span>
        <span class="font-medium">{step.title}</span>
      </li>
    {/each}
  </ol>
</section>
