<script lang="ts">
  import type { Snippet } from 'svelte'
  import { Clock, CheckCircle2, ArrowLeft, ArrowRight, Blocks } from '@lucide/svelte'
  import {
    GUIDED_MODULES,
    getNextGuidedModule,
    getPreviousGuidedModule,
    type GuidedModuleDefinition,
  } from '../../data/guided-curriculum'
  import { navigationStore } from '../../stores/navigation.svelte'
  import { progressStore } from '../../stores/progress.svelte'
  import Badge from '../../components/ui/Badge.svelte'
  import Button from '../../components/ui/Button.svelte'
  import ModuleQuickCheck from './ModuleQuickCheck.svelte'
  import MascotSpeechScene from '../../components/illustrations/MascotSpeechScene.svelte'
  import type { MascotMood } from '../../components/illustrations/MascotPip.svelte'
  import AnimatedCharacterStage from '../characters/AnimatedCharacterStage.svelte'
  import { narrationService } from '../voice/narration.svelte'
  import IntroAiInfographic from '../../components/illustrations/infographics/IntroAiInfographic.svelte'
  import MachineLearningInfographic from '../../components/illustrations/infographics/MachineLearningInfographic.svelte'
  import DatasetsInfographic from '../../components/illustrations/infographics/DatasetsInfographic.svelte'
  import NeuralNetworkInfographic from '../../components/illustrations/infographics/NeuralNetworkInfographic.svelte'
  import ModelTrainingInfographic from '../../components/illustrations/infographics/ModelTrainingInfographic.svelte'
  import TrainVsTestInfographic from '../../components/illustrations/infographics/TrainVsTestInfographic.svelte'
  import DecisionBoundaryInfographic from '../../components/illustrations/infographics/DecisionBoundaryInfographic.svelte'
  import ForwardPropSequence from '../../components/illustrations/sequences/ForwardPropSequence.svelte'
  import BackpropSequence from '../../components/illustrations/sequences/BackpropSequence.svelte'

  type ModuleTabId = 'learn' | 'practice' | 'check'

  interface Props {
    module: GuidedModuleDefinition
    simulation?: Snippet
    onLaunchBuilder?: () => void
  }

  const { module, simulation, onLaunchBuilder }: Props = $props()

  let activeTab = $state<ModuleTabId>('learn')
  const tabButtonEls: Partial<Record<ModuleTabId, HTMLButtonElement | null>> = {}

  // Reset back to the Learn tab and record active module whenever the learner switches modules
  $effect(() => {
    const id = module.id
    narrationService.stop()
    activeTab = 'learn'
    progressStore.setInProgressModule(id)
  })

  const completedIds = $derived(progressStore.data.completedModuleIds)
  const isCompleted = $derived(completedIds.includes(module.id))
  const prevModule = $derived(getPreviousGuidedModule(module.id))
  const nextModule = $derived(getNextGuidedModule(module.id))

  const tabOrder: ModuleTabId[] = ['learn', 'practice', 'check']

  const storyScenes: Record<
    string,
    { mood: MascotMood; accent: 'blue' | 'purple' | 'orange' | 'green'; dialogue: string }
  > = {
    'module-0-intro-ai': {
      mood: 'welcoming',
      accent: 'blue',
      dialogue:
        'I have a pile of mystery dots! Instead of writing 50 strict rules, let’s see how showing me labelled examples helps me spot the pattern myself.',
    },
    'module-1-neurons': {
      mood: 'explaining',
      accent: 'purple',
      dialogue:
        'Ever wonder what happens inside a single neuron? Follow the colourful signals below, then step through the real math with sliders in Tab 2!',
    },
    'module-2-data': {
      mood: 'curious',
      accent: 'blue',
      dialogue:
        'Some patterns can be divided with one straight ruler, while others twist into XOR corners, rings, and spirals! And remember: we always lock away a Test Set.',
    },
    'module-3-training': {
      mood: 'thinking',
      accent: 'orange',
      dialogue:
        'At Epoch 0 my weights are random, so I make lots of mistakes. Watch the 6-step learning loop below to see how error flows backward to fix my weights!',
    },
    'module-4-layers': {
      mood: 'explaining',
      accent: 'purple',
      dialogue:
        'A single straight line gets stuck on XOR! Let’s see how stacking hidden layers bends the decision boundary right around opposite diagonal corners.',
    },
    'module-5-pipelines': {
      mood: 'celebrating',
      accent: 'green',
      dialogue:
        'You now know data, neurons, training, and hidden layers! Let’s review how they snap together, then launch the Visual AI Builder to run your own experiment.',
    },
  }

  const currentStory = $derived(storyScenes[module.id] ?? storyScenes['module-0-intro-ai']!)

  function selectTab(tab: ModuleTabId): void {
    activeTab = tab
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  function handleTabKeyDown(e: KeyboardEvent, currentIdx: number): void {
    let nextIdx: number | null = null
    if (e.key === 'ArrowRight') nextIdx = (currentIdx + 1) % tabOrder.length
    else if (e.key === 'ArrowLeft') nextIdx = (currentIdx - 1 + tabOrder.length) % tabOrder.length
    else if (e.key === 'Home') nextIdx = 0
    else if (e.key === 'End') nextIdx = tabOrder.length - 1

    if (nextIdx !== null) {
      e.preventDefault()
      const nextTab = tabOrder[nextIdx]!
      activeTab = nextTab
      tabButtonEls[nextTab]?.focus()
    }
  }

  function handleContinueToBuilder(): void {
    progressStore.completeModule(module.id)
    if (onLaunchBuilder) {
      onLaunchBuilder()
      return
    }
    navigationStore.launchBuilderWithPrompt(
      'Starter Experiment: Click "Run Pipeline" to train the pre-loaded XOR network, inspect the Decision Boundary and Learning Curves, then change Hidden Layer neurons from 4 to 1 and re-run to compare!'
    )
  }
</script>

<div class="space-y-6">
  <!-- Module Header + Clean Editorial Underline Tabs -->
  <div class="space-y-4">
    <div class="space-y-2">
      <div class="flex flex-wrap items-center justify-between gap-3">
        <div class="flex flex-wrap items-center gap-2.5 text-xs">
          <span class="font-semibold tracking-wide text-blue-600 uppercase">
            Track 1 • Module {module.number} of {GUIDED_MODULES.length}
          </span>
          <span class="text-slate-300">•</span>
          <span class="inline-flex items-center gap-1 text-slate-500">
            <Clock class="h-3.5 w-3.5 text-slate-400" />
            ~{module.estimatedMinutes} mins
          </span>
          {#if isCompleted}
            <Badge variant="success">
              <CheckCircle2 class="h-3 w-3" />
              Completed
            </Badge>
          {/if}
        </div>

        <!-- Compact 1-5 step dots -->
        <div class="flex items-center gap-1.5" aria-label="Module selector">
          {#each GUIDED_MODULES as stepMod (stepMod.id)}
            {@const stepDone = completedIds.includes(stepMod.id)}
            {@const stepActive = stepMod.id === module.id}
            <button
              type="button"
              onclick={() => navigationStore.navigateToModule(stepMod.id)}
              aria-label={`Go to Module ${stepMod.number}: ${stepMod.shortTitle}`}
              aria-current={stepActive ? 'step' : undefined}
              class="flex h-7 w-7 items-center justify-center rounded-full text-xs font-semibold transition-all {stepActive
                ? 'bg-slate-900 text-white'
                : stepDone
                  ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
                  : 'bg-slate-200/70 text-slate-600 hover:bg-slate-200'}"
            >
              {stepMod.number}
            </button>
          {/each}
        </div>
      </div>

      <h1 class="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
        Module {module.number}: {module.title}
      </h1>
      <p class="max-w-3xl text-sm leading-relaxed text-slate-600">
        {module.summary}
      </p>
    </div>

    <!-- Clean Underline Tab Bar -->
    <div
      role="tablist"
      aria-label="Module sections"
      class="flex items-center gap-6 border-b border-slate-200"
    >
      <button
        bind:this={tabButtonEls.learn}
        type="button"
        role="tab"
        id={`tab-learn-${module.id}`}
        aria-selected={activeTab === 'learn'}
        aria-controls={`panel-learn-${module.id}`}
        tabindex={activeTab === 'learn' ? 0 : -1}
        onclick={() => (activeTab = 'learn')}
        onkeydown={(e) => handleTabKeyDown(e, 0)}
        class="-mb-px border-b-2 pb-3 text-sm font-semibold transition-colors {activeTab === 'learn'
          ? 'border-blue-600 text-blue-700'
          : 'border-transparent text-slate-500 hover:border-slate-300 hover:text-slate-800'}"
      >
        1. Learn
      </button>

      <button
        bind:this={tabButtonEls.practice}
        type="button"
        role="tab"
        id={`tab-practice-${module.id}`}
        aria-selected={activeTab === 'practice'}
        aria-controls={`panel-practice-${module.id}`}
        tabindex={activeTab === 'practice' ? 0 : -1}
        onclick={() => (activeTab = 'practice')}
        onkeydown={(e) => handleTabKeyDown(e, 1)}
        class="-mb-px border-b-2 pb-3 text-sm font-semibold transition-colors {activeTab ===
        'practice'
          ? 'border-blue-600 text-blue-700'
          : 'border-transparent text-slate-500 hover:border-slate-300 hover:text-slate-800'}"
      >
        2. Try It
      </button>

      <button
        bind:this={tabButtonEls.check}
        type="button"
        role="tab"
        id={`tab-check-${module.id}`}
        aria-selected={activeTab === 'check'}
        aria-controls={`panel-check-${module.id}`}
        tabindex={activeTab === 'check' ? 0 : -1}
        onclick={() => (activeTab = 'check')}
        onkeydown={(e) => handleTabKeyDown(e, 2)}
        class="-mb-px inline-flex items-center gap-1.5 border-b-2 pb-3 text-sm font-semibold transition-colors {activeTab ===
        'check'
          ? 'border-blue-600 text-blue-700'
          : 'border-transparent text-slate-500 hover:border-slate-300 hover:text-slate-800'}"
      >
        <span>3. Quick Check</span>
        {#if isCompleted}
          <CheckCircle2 class="h-3.5 w-3.5 text-emerald-600" />
        {/if}
      </button>
    </div>
  </div>

  <!-- TAB 1: LEARN -->
  <div
    role="tabpanel"
    id={`panel-learn-${module.id}`}
    aria-labelledby={`tab-learn-${module.id}`}
    hidden={activeTab !== 'learn'}
    class="space-y-5"
  >
    <!-- Voice-Enabled Modern Anime Guide AIDA + Pip Storytelling Scene -->
    <AnimatedCharacterStage
      domainId="ai-ml"
      animationState={isCompleted ? 'celebrating' : 'explaining'}
      sceneBadge={`AI & ML • Lesson ${module.number} Voice Guide`}
      headline={module.whatYouWillLearn.headline}
      script={currentStory.dialogue}
    />

    <!-- Visual Storytelling Opening Scene with Pip -->
    <MascotSpeechScene
      mood={currentStory.mood}
      accent={currentStory.accent}
      speakerTag={`Lesson ${module.number} • Pip’s Story`}
      headline={module.whatYouWillLearn.headline}
      dialogue={currentStory.dialogue}
    />

    <!-- Topic-Specific Educational Infographics & Visual Sequences -->
    {#if module.id === 'module-0-intro-ai'}
      <IntroAiInfographic />
      <MachineLearningInfographic />
    {:else if module.id === 'module-1-neurons'}
      <NeuralNetworkInfographic />
      <ForwardPropSequence />
    {:else if module.id === 'module-2-data'}
      <DatasetsInfographic />
      <TrainVsTestInfographic />
    {:else if module.id === 'module-3-training'}
      <ModelTrainingInfographic />
      <BackpropSequence />
    {:else if module.id === 'module-4-layers'}
      <DecisionBoundaryInfographic />
      <NeuralNetworkInfographic />
    {:else if module.id === 'module-5-pipelines'}
      <TrainVsTestInfographic />
      <DecisionBoundaryInfographic />
    {/if}

    <section
      aria-labelledby="what-you-learn-heading"
      class="space-y-5 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6"
    >
      <div class="space-y-1">
        <h2
          id="what-you-learn-heading"
          class="text-xs font-semibold tracking-wide text-slate-500 uppercase"
        >
          What You'll Learn & Why It Matters
        </h2>
        <p class="text-base font-semibold text-slate-900">
          {module.whatYouWillLearn.headline}
        </p>
      </div>

      <div class="grid grid-cols-1 gap-5 text-sm leading-relaxed text-slate-600 md:grid-cols-2">
        <div>
          <span class="text-xs font-semibold tracking-wide text-indigo-600 uppercase">
            Everyday Analogy
          </span>
          <p class="mt-1">{module.whatYouWillLearn.analogy}</p>
        </div>

        <div>
          <span class="text-xs font-semibold tracking-wide text-slate-500 uppercase">
            Why It Matters
          </span>
          <p class="mt-1">{module.whatYouWillLearn.whyItMatters}</p>
        </div>
      </div>

      {#if module.technicalDeepDive}
        <details class="rounded-xl border border-purple-100 bg-purple-50/40 px-4 py-3 text-xs">
          <summary class="cursor-pointer font-semibold text-purple-800">
            Want to go deeper? (Optional Technical Explanation)
          </summary>
          <p class="mt-2 leading-relaxed text-slate-700">
            {module.technicalDeepDive}
          </p>
        </details>
      {/if}

      <!-- Key Terms -->
      <dl
        class="grid grid-cols-1 gap-x-6 gap-y-3 border-t border-slate-100 pt-4 sm:grid-cols-2 lg:grid-cols-4"
      >
        {#each module.whatYouWillLearn.keyTerms as item (item.term)}
          <div>
            <dt class="text-xs font-semibold text-slate-900">{item.term}</dt>
            <dd class="mt-0.5 text-xs leading-relaxed text-slate-600">{item.plainMeaning}</dd>
          </div>
        {/each}
      </dl>
    </section>
  </div>

  <!-- TAB 2: TRY IT -->
  <div
    role="tabpanel"
    id={`panel-practice-${module.id}`}
    aria-labelledby={`tab-practice-${module.id}`}
    hidden={activeTab !== 'practice'}
    class="space-y-6"
  >
    <section
      aria-labelledby="try-this-heading"
      class="rounded-r-2xl border border-l-4 border-slate-200 border-l-blue-600 bg-blue-50/40 px-5 py-4"
    >
      <h2 id="try-this-heading" class="text-sm font-semibold text-slate-900">
        Before You Run - Try This
      </h2>

      <p class="mt-1 text-xs text-slate-600">{module.beforeYouRun.intro}</p>

      <ol class="mt-2.5 space-y-1.5 text-xs text-slate-800">
        {#each module.beforeYouRun.steps as step, idx (idx)}
          <li class="flex items-start gap-2">
            <span class="font-semibold text-blue-700">{idx + 1}.</span>
            <span class="leading-relaxed">{step}</span>
          </li>
        {/each}
      </ol>
    </section>

    {#if simulation}
      <div class="space-y-6">
        {@render simulation()}
      </div>
    {/if}
  </div>

  <!-- TAB 3: QUICK CHECK -->
  <div
    role="tabpanel"
    id={`panel-check-${module.id}`}
    aria-labelledby={`tab-check-${module.id}`}
    hidden={activeTab !== 'check'}
  >
    <ModuleQuickCheck moduleId={module.id} questions={module.quickCheck} />
  </div>

  <!-- Single Unified, Context-Aware Bottom Action Bar (1 Primary CTA Max) -->
  <div class="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5">
    <!-- Left Secondary Navigation -->
    <div>
      {#if activeTab === 'learn'}
        {#if prevModule}
          <Button
            variant="ghost"
            size="sm"
            onclick={() => navigationStore.navigateToModule(prevModule.id)}
          >
            <ArrowLeft class="h-4 w-4" />
            <span>Module {prevModule.number}: {prevModule.shortTitle}</span>
          </Button>
        {:else}
          <Button variant="ghost" size="sm" onclick={() => navigationStore.navigate('dashboard')}>
            <ArrowLeft class="h-4 w-4" />
            <span>Dashboard</span>
          </Button>
        {/if}
      {:else if activeTab === 'practice'}
        <Button variant="ghost" size="sm" onclick={() => selectTab('learn')}>
          <ArrowLeft class="h-4 w-4" />
          <span>Back to Learn</span>
        </Button>
      {:else}
        <Button variant="ghost" size="sm" onclick={() => selectTab('practice')}>
          <ArrowLeft class="h-4 w-4" />
          <span>Back to Try It</span>
        </Button>
      {/if}
    </div>

    <!-- Right Single Primary Action -->
    <div class="flex flex-wrap items-center gap-2.5">
      {#if activeTab === 'learn'}
        <Button variant="primary" size="md" onclick={() => selectTab('practice')}>
          <span>Continue to Try It</span>
          <ArrowRight class="h-4 w-4" />
        </Button>
      {:else if activeTab === 'practice'}
        <Button variant="primary" size="md" onclick={() => selectTab('check')}>
          <span>Continue to Quick Check</span>
          <ArrowRight class="h-4 w-4" />
        </Button>
      {:else}
        {#if !isCompleted}
          <Button
            variant="outline"
            size="md"
            onclick={() => progressStore.completeModule(module.id)}
          >
            <CheckCircle2 class="h-4 w-4 text-emerald-600" />
            <span>Mark Completed</span>
          </Button>
        {/if}

        {#if nextModule}
          <Button
            variant="primary"
            size="md"
            onclick={() => navigationStore.navigateToModule(nextModule.id)}
          >
            <span>Next Module: {nextModule.shortTitle}</span>
            <ArrowRight class="h-4 w-4" />
          </Button>
        {:else}
          <Button variant="primary" size="md" onclick={handleContinueToBuilder}>
            <Blocks class="h-4 w-4" />
            <span>Continue to Visual Builder</span>
            <ArrowRight class="h-4 w-4" />
          </Button>
        {/if}
      {/if}
    </div>
  </div>
</div>
