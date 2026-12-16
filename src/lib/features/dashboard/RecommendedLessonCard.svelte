<script lang="ts">
  import { Sparkles, ArrowRight, Clock, BookOpen, Check } from '@lucide/svelte'
  import { FOUNDATIONAL_MODULES } from '../../data/sample-curriculum'
  import { progressStore } from '../../stores/progress.svelte'
  import { navigationStore } from '../../stores/navigation.svelte'
  import Card from '../../components/ui/Card.svelte'
  import Badge from '../../components/ui/Badge.svelte'
  import Button from '../../components/ui/Button.svelte'

  // Determine the next uncompleted module, or the first one if all are done
  const nextModule = $derived(
    FOUNDATIONAL_MODULES.find((m) => !progressStore.data.completedModuleIds.includes(m.id)) ??
      FOUNDATIONAL_MODULES[0]!
  )

  const isCompleted = $derived(progressStore.data.completedModuleIds.includes(nextModule.id))
</script>

<Card padding="lg" class="border-indigo-100 bg-gradient-to-br from-white to-indigo-50/30">
  <div class="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
    <div class="space-y-2">
      <div class="flex items-center gap-2">
        <Badge variant="info">
          <Sparkles class="h-3 w-3" />
          Recommended Next Step
        </Badge>
        <span class="text-xs font-medium text-slate-500">Theme: {nextModule.themeLabel}</span>
      </div>

      <h3 class="text-xl font-semibold text-slate-900">
        {nextModule.title}
      </h3>

      <p class="max-w-xl text-sm leading-relaxed text-slate-600">
        {nextModule.summary}
      </p>

      <div class="flex items-center gap-4 pt-1 text-xs text-slate-500">
        <span class="inline-flex items-center gap-1 font-medium">
          <Clock class="h-3.5 w-3.5 text-slate-400" />
          ~{nextModule.estimatedMinutes} mins
        </span>
        <span class="inline-flex items-center gap-1 font-medium">
          <BookOpen class="h-3.5 w-3.5 text-slate-400" />
          {nextModule.totalLessons} interactive exercises
        </span>
      </div>
    </div>

    <div class="flex shrink-0 flex-col items-stretch gap-2.5 sm:flex-row sm:items-center">
      <Button
        variant="primary"
        size="md"
        onclick={() => navigationStore.navigate(nextModule.targetSection)}
      >
        <span>Start Lesson</span>
        <ArrowRight class="h-4 w-4" />
      </Button>

      {#if !isCompleted}
        <Button
          variant="outline"
          size="md"
          onclick={() => progressStore.completeModule(nextModule.id)}
          ariaLabel="Mark lesson completed"
        >
          <Check class="h-4 w-4 text-emerald-600" />
          <span class="text-xs">Mark Completed</span>
        </Button>
      {/if}
    </div>
  </div>
</Card>
