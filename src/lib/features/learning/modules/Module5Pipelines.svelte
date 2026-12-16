<script lang="ts">
  import {
    Database,
    Layers,
    Sliders,
    LineChart,
    Blocks,
    ArrowRight,
    Sparkles,
  } from '@lucide/svelte'
  import { getGuidedModuleById } from '../../../data/guided-curriculum'
  import { navigationStore } from '../../../stores/navigation.svelte'
  import { progressStore } from '../../../stores/progress.svelte'
  import GuidedModuleShell from '../GuidedModuleShell.svelte'
  import Button from '../../../components/ui/Button.svelte'

  const module = getGuidedModuleById('module-5-pipelines')

  const pipelineStages = [
    {
      step: '1',
      title: 'Dataset Block',
      icon: Database,
      color: 'bg-sky-100 text-sky-700',
      summary:
        'Generates 2D points (x₁, x₂) and splits them cleanly into Train, Validation, and Test.',
      example: 'XOR Dataset • 200 samples',
    },
    {
      step: '2',
      title: 'Network Layers',
      icon: Layers,
      color: 'bg-violet-100 text-violet-700',
      summary:
        'Stacks Input (2), Hidden Layer(s) with non-linear activations, and Output (1 Sigmoid).',
      example: '2 → 4 (ReLU) → 1 (Sigmoid)',
    },
    {
      step: '3',
      title: 'Training Block',
      icon: Sliders,
      color: 'bg-teal-100 text-teal-700',
      summary: 'Sets Learning Rate (step size) and Epochs (training passes) for gradient descent.',
      example: 'Learning Rate: 0.5 • 100 Epochs',
    },
    {
      step: '4',
      title: 'Run & Inspect',
      icon: LineChart,
      color: 'bg-emerald-100 text-emerald-700',
      summary:
        'Trains the real model and plots Learning Curves, Decision Boundary, and Test Accuracy.',
      example: 'Verify on unseen Test points',
    },
  ]

  function handleLaunchVisualBuilder(): void {
    progressStore.completeModule(module.id)
    navigationStore.launchBuilderWithPrompt(
      'Module 5 Starter Challenge: Click "Run Pipeline" to train the pre-loaded XOR model and check its Decision Boundary. Next, change ONE setting (for example, set Hidden Layer neurons from 4 to 1 or switch to Concentric Circles) and re-run to test your hypothesis!'
    )
  }
</script>

<GuidedModuleShell {module} onLaunchBuilder={handleLaunchVisualBuilder}>
  {#snippet simulation()}
    <!-- 4-Stage Pipeline Blueprint -->
    <div class="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs sm:p-6">
      <div class="border-b border-slate-100 pb-3">
        <span class="text-[11px] font-semibold tracking-wider text-indigo-600 uppercase">
          How Every Visual AI Pipeline Fits Together
        </span>
        <h3 class="mt-0.5 text-base font-semibold text-slate-900">
          From Modules 1–4 to a Complete Visual Workflow
        </h3>
      </div>

      <div class="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
        {#each pipelineStages as stage (stage.step)}
          {@const Icon = stage.icon}
          <div
            class="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4"
          >
            <div>
              <div class="flex items-center justify-between">
                <div class="flex h-9 w-9 items-center justify-center rounded-xl {stage.color}">
                  <Icon class="h-4.5 w-4.5" />
                </div>
                <span
                  class="rounded-full bg-white px-2 py-0.5 text-[10px] font-semibold text-slate-500 ring-1 ring-slate-200"
                >
                  Step {stage.step}
                </span>
              </div>
              <h4 class="mt-3 text-sm font-semibold text-slate-900">{stage.title}</h4>
              <p class="mt-1 text-xs leading-relaxed text-slate-600">{stage.summary}</p>
            </div>
            <div
              class="mt-3 rounded-lg bg-white px-2.5 py-1.5 font-mono text-[11px] font-semibold text-slate-700 ring-1 ring-slate-200/70"
            >
              {stage.example}
            </div>
          </div>
        {/each}
      </div>
    </div>

    <!-- Direct Launch Card into Track 2 Visual AI Builder -->
    <div
      class="rounded-3xl border-2 border-indigo-200 bg-gradient-to-br from-indigo-50/80 via-white to-blue-50/70 p-6 shadow-sm"
    >
      <div class="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <div class="max-w-2xl space-y-2">
          <div
            class="inline-flex items-center gap-1.5 rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-800"
          >
            <Sparkles class="h-3.5 w-3.5" />
            Ready for Track 2 • Starter Pipeline Pre-Loaded
          </div>
          <h3 class="text-xl font-bold text-slate-900">Put Your Knowledge Into Action</h3>
          <p class="text-sm leading-relaxed text-slate-600">
            Launch the <strong>Visual AI Builder</strong> with a working XOR starter pipeline ready to
            run. Observe the learning curve and curved decision boundary, then change one block at a time
            to test your own hypotheses!
          </p>
        </div>

        <div class="shrink-0">
          <Button variant="primary" size="lg" onclick={handleLaunchVisualBuilder}>
            <Blocks class="h-5 w-5" />
            <span>Try This in Visual AI Builder</span>
            <ArrowRight class="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  {/snippet}
</GuidedModuleShell>
