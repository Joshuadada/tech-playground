<script lang="ts">
  import { Sparkles, CheckCircle2, Lightbulb, Zap } from '@lucide/svelte'
  import { DAILY_DISCOVERIES } from '$lib/features/gamification/gamification-engine'
  import { getGuideByDomain } from '$lib/features/characters/character-registry'
  import { progressStore } from '$lib/stores/progress.svelte'
  import Badge from '$lib/components/ui/Badge.svelte'

  let puzzleIdx = $state(0)
  let selectedOption = $state<number | null>(null)
  let showHint = $state(false)

  const puzzle = $derived(DAILY_DISCOVERIES[puzzleIdx] ?? DAILY_DISCOVERIES[0]!)
  const guide = $derived(getGuideByDomain(puzzle.domainId))
  const isAlreadySolved = $derived(progressStore.data.completedDailyIds.includes(puzzle.id))
  const isCorrect = $derived(selectedOption === puzzle.correctIndex)

  function chooseOption(idx: number): void {
    selectedOption = idx
    if (idx === puzzle.correctIndex) {
      progressStore.completeDailyDiscovery(puzzle.id)
    }
  }

  function switchPuzzle(idx: number): void {
    puzzleIdx = idx
    selectedOption = null
    showHint = false
  }
</script>

<section
  aria-labelledby="daily-discovery-heading"
  class="rounded-2xl border border-indigo-200/90 bg-white p-5 shadow-2xs sm:p-6"
>
  <div class="flex flex-wrap items-center justify-between gap-2">
    <div class="flex items-center gap-2">
      <Badge variant="info">
        <Sparkles class="h-3 w-3" />
        Optional Daily Discovery • ~{puzzle.estimatedMinutes} min
      </Badge>
      <span class="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-bold text-amber-800">
        <Zap class="h-3 w-3" />
        +{puzzle.xpReward} XP
      </span>
      {#if isAlreadySolved}
        <Badge variant="success">
          <CheckCircle2 class="h-3 w-3" />
          Solved
        </Badge>
      {/if}
    </div>

    <div class="flex items-center gap-1">
      {#each DAILY_DISCOVERIES as d, i (d.id)}
        {@const done = progressStore.data.completedDailyIds.includes(d.id)}
        <button
          type="button"
          onclick={() => switchPuzzle(i)}
          aria-label={`Select discovery puzzle ${i + 1}: ${d.title}`}
          class="h-7 w-7 rounded-full text-xs font-bold transition-colors {i === puzzleIdx
            ? 'bg-slate-900 text-white'
            : done
              ? 'bg-emerald-100 text-emerald-800'
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}"
        >
          {i + 1}
        </button>
      {/each}
    </div>
  </div>

  <div class="mt-4 flex flex-col gap-4 sm:flex-row sm:items-start">
    {#if guide.portraitPath}
      <img
        src={guide.portraitPath}
        alt={`${guide.codename} - ${guide.role}`}
        class="h-16 w-16 shrink-0 rounded-2xl border-2 object-cover shadow-xs {guide.accentBorderClass}"
      />
    {/if}

    <div class="flex-1 space-y-3">
      <div>
        <p class="text-[11px] font-bold uppercase {guide.accentTextClass}">
          {guide.codename} asks:
        </p>
        <h3 id="daily-discovery-heading" class="text-base font-bold text-slate-900">
          {puzzle.title}
        </h3>
        <p class="mt-1 text-xs leading-relaxed text-slate-700 sm:text-sm">{puzzle.prompt}</p>
      </div>

      <div class="grid grid-cols-1 gap-2 sm:grid-cols-3">
        {#each puzzle.options as opt, idx (opt)}
          <button
            type="button"
            onclick={() => chooseOption(idx)}
            class="rounded-xl border px-3.5 py-2.5 text-left text-xs font-semibold transition-all {selectedOption ===
            idx
              ? idx === puzzle.correctIndex
                ? 'border-emerald-500 bg-emerald-50 text-emerald-950'
                : 'border-amber-500 bg-amber-50 text-amber-950'
              : 'border-slate-200 bg-slate-50/70 text-slate-800 hover:border-indigo-300 hover:bg-indigo-50/40'}"
          >
            {opt}
          </button>
        {/each}
      </div>

      <div class="flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          onclick={() => (showHint = !showHint)}
          class="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:underline"
        >
          <Lightbulb class="h-3.5 w-3.5" />
          <span>{showHint ? 'Hide hint' : 'Need a hint?'}</span>
        </button>
        <span class="text-[11px] text-slate-400">
          Optional curiosity challenge - skipping never erases your progress.
        </span>
      </div>

      {#if showHint}
        <p class="rounded-xl border border-indigo-100 bg-indigo-50/50 px-3.5 py-2 text-xs text-indigo-950">
          <strong>{guide.codename}’s Hint:</strong> {puzzle.hint}
        </p>
      {/if}

      {#if selectedOption !== null}
        <p
          role="status"
          aria-live="polite"
          class="rounded-xl border px-3.5 py-2.5 text-xs leading-relaxed {isCorrect
            ? 'border-emerald-200 bg-emerald-50 font-semibold text-emerald-900'
            : 'border-amber-200 bg-amber-50 text-amber-950'}"
        >
          {#if isCorrect}
            {puzzle.explanation}
          {:else}
            Not quite! Let’s examine that again - check {guide.codename}’s hint above and try another
            option.
          {/if}
        </p>
      {/if}
    </div>
  </div>
</section>
