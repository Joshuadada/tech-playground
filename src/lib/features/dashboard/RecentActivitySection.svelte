<script lang="ts">
  import { History, Info, CheckCircle2, PlayCircle } from '@lucide/svelte'
  import { DEMO_SAMPLE_ACTIVITIES } from '../../data/sample-activities'
  import { progressStore } from '../../stores/progress.svelte'
  import { FOUNDATIONAL_MODULES } from '../../data/sample-curriculum'
  import Card from '../../components/ui/Card.svelte'
  import Badge from '../../components/ui/Badge.svelte'

  // If user has completed any modules, generate real activity records from user progress
  const userRealActivities = $derived(
    progressStore.data.completedModuleIds.map((id) => {
      const module = FOUNDATIONAL_MODULES.find((m) => m.id === id)
      return {
        id: `user-${id}`,
        title: `Completed: ${module?.title ?? id}`,
        theme: module?.themeLabel ?? 'AI Concept',
        timestamp: 'Persisted in this browser session',
        durationText: 'Verified',
        status: 'completed' as const,
        isReal: true,
      }
    })
  )
</script>

<div class="space-y-4">
  <div class="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
    <div>
      <h3 class="flex items-center gap-2 text-lg font-semibold text-slate-900">
        <History class="h-5 w-5 text-slate-500" />
        Activity Feed
      </h3>
      <p class="text-xs text-slate-500">
        Review your session history and completed exploration milestones.
      </p>
    </div>

    <!-- Clear distinction toggle / indicator -->
    <div class="flex items-center gap-2">
      <Badge variant="warning">
        <Info class="h-3 w-3" />
        Sample demonstration data shown below
      </Badge>
    </div>
  </div>

  <Card padding="sm" class="divide-y divide-slate-100">
    <!-- First: Show real activities if any exist -->
    {#if userRealActivities.length > 0}
      <div class="mb-2 rounded-lg bg-blue-50/40 p-3">
        <span class="text-xs font-semibold tracking-wider text-blue-900 uppercase">
          Your Recorded Activity
        </span>
      </div>
      {#each userRealActivities as act (act.id)}
        <div class="flex items-center justify-between p-3 transition-colors hover:bg-slate-50">
          <div class="flex items-center gap-3">
            <div
              class="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-100 text-emerald-700"
            >
              <CheckCircle2 class="h-4 w-4" />
            </div>
            <div>
              <p class="text-sm font-semibold text-slate-800">{act.title}</p>
              <div class="flex items-center gap-2 text-xs text-slate-400">
                <span>{act.theme}</span>
                <span>•</span>
                <span class="font-medium text-emerald-700">{act.timestamp}</span>
              </div>
            </div>
          </div>
          <Badge variant="success">Completed</Badge>
        </div>
      {/each}
    {/if}

    <!-- Sample demonstration records -->
    <div
      class="flex items-center justify-between p-3 text-[11px] font-semibold tracking-wider text-slate-400 uppercase"
    >
      <span>Illustrative Demo Activities (Example Content)</span>
    </div>

    {#each DEMO_SAMPLE_ACTIVITIES as demo (demo.id)}
      <div
        class="flex items-center justify-between p-3 opacity-80 transition-opacity hover:opacity-100"
      >
        <div class="flex items-center gap-3">
          <div
            class="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-500"
          >
            {#if demo.status === 'completed'}
              <CheckCircle2 class="h-4 w-4 text-slate-400" />
            {:else}
              <PlayCircle class="h-4 w-4 text-blue-500" />
            {/if}
          </div>
          <div>
            <p class="text-sm font-medium text-slate-700">{demo.title}</p>
            <div class="flex items-center gap-2 text-xs text-slate-400">
              <span>{demo.theme}</span>
              <span>•</span>
              <span class="text-slate-400 italic">Example Log</span>
            </div>
          </div>
        </div>

        <Badge variant="neutral" class="text-[11px]">Demo</Badge>
      </div>
    {/each}
  </Card>
</div>
