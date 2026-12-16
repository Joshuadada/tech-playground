<script lang="ts">
  import {
    Network,
    Layers,
    Database,
    Cpu,
    Clock,
    ArrowRight,
    CheckCircle2,
    Circle,
  } from '@lucide/svelte'
  import { FOUNDATIONAL_MODULES } from '../../data/sample-curriculum'
  import { progressStore } from '../../stores/progress.svelte'
  import { navigationStore } from '../../stores/navigation.svelte'
  import Card from '../../components/ui/Card.svelte'
  import Badge from '../../components/ui/Badge.svelte'
  import Button from '../../components/ui/Button.svelte'

  const icons = {
    network: Network,
    layers: Layers,
    database: Database,
    cpu: Cpu,
    clock: Clock,
  }
</script>

<div class="space-y-4">
  <div class="flex items-center justify-between">
    <div>
      <h3 class="text-lg font-semibold text-slate-900">Foundational Curriculum Modules</h3>
      <p class="text-xs text-slate-500">
        Five core concepts designed for deep understanding through direct visual simulation.
      </p>
    </div>
    <Button
      variant="ghost"
      size="sm"
      onclick={() => navigationStore.navigate('learning')}
      class="text-xs font-semibold text-blue-600 hover:text-blue-800"
    >
      View All Curriculum
      <ArrowRight class="h-3.5 w-3.5" />
    </Button>
  </div>

  <div class="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
    {#each FOUNDATIONAL_MODULES as module (module.id)}
      {@const IconComponent = icons[module.iconType]}
      {@const isDone = progressStore.data.completedModuleIds.includes(module.id)}

      <Card
        interactive
        padding="md"
        class="flex flex-col justify-between transition-all hover:border-blue-300"
        onclick={() => navigationStore.navigate(module.targetSection)}
      >
        <div class="space-y-3">
          <div class="flex items-center justify-between">
            <div
              class="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-700 transition-colors group-hover:bg-blue-50 group-hover:text-blue-600"
            >
              <IconComponent class="h-5 w-5" />
            </div>

            {#if isDone}
              <Badge variant="success">
                <CheckCircle2 class="h-3 w-3" />
                Done
              </Badge>
            {:else}
              <Badge variant="neutral">
                <Circle class="h-2.5 w-2.5 text-slate-400" />
                Not Started
              </Badge>
            {/if}
          </div>

          <div>
            <span class="text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
              {module.themeLabel}
            </span>
            <h4 class="mt-0.5 text-base font-semibold text-slate-900">
              {module.title}
            </h4>
            <p class="mt-1.5 line-clamp-3 text-xs leading-relaxed text-slate-500">
              {module.summary}
            </p>
          </div>
        </div>

        <div
          class="mt-5 flex items-center justify-between border-t border-slate-100 pt-3 text-xs text-slate-500"
        >
          <span class="font-medium">~{module.estimatedMinutes} mins</span>
          <span class="flex items-center gap-1 font-semibold text-blue-600">
            Explore
            <ArrowRight class="h-3.5 w-3.5" />
          </span>
        </div>
      </Card>
    {/each}
  </div>
</div>
