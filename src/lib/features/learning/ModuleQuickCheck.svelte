<script lang="ts">
  import { CheckCircle2, XCircle, HelpCircle, RotateCcw } from '@lucide/svelte'
  import type { ModuleQuickCheckQuestion } from '../../data/guided-curriculum'
  import { progressStore } from '../../stores/progress.svelte'
  import Button from '../../components/ui/Button.svelte'
  import Badge from '../../components/ui/Badge.svelte'
  import MascotPip from '../../components/illustrations/MascotPip.svelte'

  interface Props {
    moduleId: string
    questions: ModuleQuickCheckQuestion[]
  }

  const { moduleId, questions }: Props = $props()

  let selectedAnswers = $state<Record<string, number>>({})
  let isSubmitted = $state(false)

  // Reset local quiz state when switching between modules or resetting progress
  $effect(() => {
    void moduleId
    void progressStore.resetCounter
    selectedAnswers = {}
    isSubmitted = false
  })

  const answeredCount = $derived(
    questions.filter((q) => selectedAnswers[q.id] !== undefined).length
  )
  const allAnswered = $derived(answeredCount === questions.length)
  const correctCount = $derived(
    questions.filter((q) => selectedAnswers[q.id] === q.correctIndex).length
  )
  const isModuleCompleted = $derived(progressStore.data.completedModuleIds.includes(moduleId))

  function selectOption(questionId: string, optionIndex: number): void {
    if (isSubmitted) return
    selectedAnswers = {
      ...selectedAnswers,
      [questionId]: optionIndex,
    }
  }

  function handleSubmit(): void {
    if (!allAnswered) return
    isSubmitted = true
    if (correctCount === questions.length) {
      progressStore.completeModule(moduleId)
    }
  }

  function handleRetry(): void {
    selectedAnswers = {}
    isSubmitted = false
  }
</script>

<section
  aria-labelledby="quick-check-heading"
  class="space-y-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs sm:p-6"
>
  <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
    <div class="flex items-center gap-2.5">
      <div class="flex h-8 w-8 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
        <HelpCircle class="h-4 w-4" />
      </div>
      <div>
        <h2 id="quick-check-heading" class="text-base font-semibold text-slate-900">Quick Check</h2>
        <p class="text-xs text-slate-500">
          Test your intuition with {questions.length} short reflection
          {questions.length === 1 ? 'question' : 'questions'}.
        </p>
      </div>
    </div>

    {#if isModuleCompleted}
      <Badge variant="success">
        <CheckCircle2 class="h-3 w-3" />
        Module Completed
      </Badge>
    {/if}
  </div>

  <div class="space-y-5">
    {#each questions as q, qIdx (q.id)}
      {@const chosen = selectedAnswers[q.id]}
      {@const isCorrect = isSubmitted && chosen === q.correctIndex}
      <fieldset class="space-y-2.5 rounded-xl border border-slate-200/80 bg-slate-50/50 p-4">
        <legend class="px-1 text-sm font-semibold text-slate-800">
          {qIdx + 1}. {q.question}
        </legend>

        <div class="space-y-2 pt-1">
          {#each q.options as option, optIdx (optIdx)}
            {@const isSelected = chosen === optIdx}
            {@const isRightOption = optIdx === q.correctIndex}
            <label
              class="flex cursor-pointer items-start gap-3 rounded-xl border p-3 text-xs leading-relaxed transition-colors {isSubmitted
                ? isRightOption
                  ? 'border-emerald-300 bg-emerald-50/80 text-emerald-950'
                  : isSelected
                    ? 'border-rose-300 bg-rose-50/80 text-rose-950'
                    : 'border-slate-200 bg-white text-slate-500'
                : isSelected
                  ? 'border-blue-500 bg-blue-50/60 font-medium text-blue-950 ring-1 ring-blue-500/30'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'}"
            >
              <input
                type="radio"
                name={`quick-check-${q.id}`}
                value={optIdx}
                checked={isSelected}
                disabled={isSubmitted}
                onchange={() => selectOption(q.id, optIdx)}
                class="mt-0.5 h-4 w-4 shrink-0 accent-blue-600"
              />
              <span>{option}</span>
            </label>
          {/each}
        </div>

        {#if isSubmitted}
          <div
            class="mt-3 flex items-start gap-2 rounded-xl border p-3 text-xs leading-relaxed {isCorrect
              ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
              : 'border-amber-200 bg-amber-50 text-amber-950'}"
            role="status"
          >
            {#if isCorrect}
              <CheckCircle2 class="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
            {:else}
              <XCircle class="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
            {/if}
            <div>
              <span class="font-semibold">
                {isCorrect ? 'Spot on!' : 'Not quite - here is why:'}
              </span>
              <span>{q.explanation}</span>
            </div>
          </div>
        {/if}
      </fieldset>
    {/each}
  </div>

  <!-- Action Footer -->
  <div class="flex flex-wrap items-center justify-between gap-3 pt-1">
    {#if !isSubmitted}
      <span class="text-xs text-slate-500">
        {answeredCount} of {questions.length} answered
      </span>
      <Button
        variant="primary"
        size="md"
        onclick={handleSubmit}
        disabled={!allAnswered}
        ariaLabel="Check Quick Check answers"
      >
        <span>Check Answers</span>
      </Button>
    {:else}
      <div class="flex items-center gap-3 text-xs font-semibold">
        <MascotPip
          mood={correctCount === questions.length ? 'celebrating' : 'encouraging'}
          size="sm"
          label={correctCount === questions.length ? 'Pip celebrating' : 'Pip encouraging you'}
        />
        {#if correctCount === questions.length}
          <span class="text-emerald-700">
            Score: {correctCount} / {questions.length} - Great work! Module marked complete.
          </span>
        {:else}
          <span class="text-amber-700">
            Score: {correctCount} / {questions.length} - Review the explanations above and try again if
            you like.
          </span>
        {/if}
      </div>

      <div class="flex items-center gap-2">
        <Button variant="outline" size="sm" onclick={handleRetry}>
          <RotateCcw class="h-3.5 w-3.5" />
          <span>Try Again</span>
        </Button>
        {#if !isModuleCompleted}
          <Button
            variant="secondary"
            size="sm"
            onclick={() => progressStore.completeModule(moduleId)}
          >
            <span>Mark Module Complete</span>
          </Button>
        {/if}
      </div>
    {/if}
  </div>
</section>
