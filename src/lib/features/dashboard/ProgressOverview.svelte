<script lang="ts">
  import { CheckCircle2, Trophy, Flame, HardDrive } from '@lucide/svelte'
  import { progressStore } from '../../stores/progress.svelte'
  import { FOUNDATIONAL_MODULES } from '../../data/sample-curriculum'
  import Card from '../../components/ui/Card.svelte'
  import Badge from '../../components/ui/Badge.svelte'

  const completedCount = $derived(progressStore.data.completedModuleIds.length)
  const totalCount = FOUNDATIONAL_MODULES.length
  const percentComplete = $derived(Math.round((completedCount / totalCount) * 100))
</script>

<div class="grid grid-cols-1 gap-4 sm:grid-cols-3">
  <!-- Completed Modules -->
  <Card padding="md" class="relative overflow-hidden">
    <div class="flex items-start justify-between">
      <div>
        <p class="text-xs font-semibold tracking-wider text-slate-500 uppercase">
          Completed Modules
        </p>
        <p class="mt-2 text-3xl font-bold text-slate-900">
          {completedCount} <span class="text-lg font-medium text-slate-400">/ {totalCount}</span>
        </p>
      </div>
      <div class="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
        <CheckCircle2 class="h-6 w-6" />
      </div>
    </div>

    <!-- Progress Bar -->
    <div class="mt-4">
      <div class="mb-1.5 flex items-center justify-between text-xs font-medium text-slate-500">
        <span>Curriculum Progress</span>
        <span>{percentComplete}%</span>
      </div>
      <div class="h-2 w-full overflow-hidden rounded-full bg-slate-100">
        <div
          class="h-full rounded-full bg-blue-600 transition-all duration-500"
          style="width: {percentComplete}%"
        ></div>
      </div>
    </div>

    <div class="mt-3 flex items-center gap-1.5 text-[11px] text-slate-400">
      <HardDrive class="h-3 w-3" />
      <span>Stored locally in browser</span>
    </div>
  </Card>

  <!-- Challenges Mastered -->
  <Card padding="md">
    <div class="flex items-start justify-between">
      <div>
        <p class="text-xs font-semibold tracking-wider text-slate-500 uppercase">
          Challenges Solved
        </p>
        <p class="mt-2 text-3xl font-bold text-slate-900">
          {progressStore.data.completedChallengeIds.length}
        </p>
      </div>
      <div
        class="flex h-11 w-11 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600"
      >
        <Trophy class="h-6 w-6" />
      </div>
    </div>
    <p class="mt-4 text-xs leading-normal text-slate-500">
      Practical puzzle scenarios testing your neural architectures and tuning strategies.
    </p>
    <div class="mt-3">
      <Badge variant="neutral" size="sm">Available in Challenges tab</Badge>
    </div>
  </Card>

  <!-- Learning Momentum / Streak -->
  <Card padding="md">
    <div class="flex items-start justify-between">
      <div>
        <p class="text-xs font-semibold tracking-wider text-slate-500 uppercase">Daily Streak</p>
        <p class="mt-2 text-3xl font-bold text-slate-900">
          {progressStore.data.streakDays}
          <span class="text-base font-normal text-slate-500">days</span>
        </p>
      </div>
      <div
        class="flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-50 text-amber-700"
      >
        <Flame class="h-6 w-6" />
      </div>
    </div>
    <p class="mt-4 text-xs leading-normal text-slate-500">
      Explore a simulation or adjust a hyperparameter daily to maintain momentum.
    </p>
    <div class="mt-3">
      <Badge variant="warning" size="sm">Active session</Badge>
    </div>
  </Card>
</div>
