<script lang="ts">
  import type { Snippet } from 'svelte'
  import { onDestroy } from 'svelte'
  import {
    Clock,
    CheckCircle2,
    ArrowLeft,
    ArrowRight,
    Sparkles,
    FlaskConical,
    MessageSquareText,
  } from '@lucide/svelte'
  import type { DomainLessonDefinition } from '../../types/domain'
  import {
    getDomainLessons,
    getNextDomainLesson,
    getPreviousDomainLesson,
  } from '../../domains/curriculum'
  import { getDomainById } from '../../domains/registry'
  import { navigationStore } from '../../stores/navigation.svelte'
  import { progressStore } from '../../stores/progress.svelte'
  import {
    buildLessonScenes,
    clampSceneIndex,
    getSceneProgressPercent,
    loadSavedSceneIndex,
    saveSceneIndex,
  } from '$lib/features/scenes/scene-engine'
  import { narrationService } from '$lib/features/voice/narration.svelte'
  import AnimatedCharacterStage from '$lib/features/characters/AnimatedCharacterStage.svelte'
  import Badge from '../ui/Badge.svelte'
  import Button from '../ui/Button.svelte'
  import ModuleQuickCheck from '../../features/learning/ModuleQuickCheck.svelte'

  interface Props {
    lesson: DomainLessonDefinition
    infographic?: Snippet
    interactiveLab?: Snippet
    onLaunchPlayground?: () => void
    playgroundButtonLabel?: string
  }

  const {
    lesson,
    infographic,
    interactiveLab,
    onLaunchPlayground,
    playgroundButtonLabel = 'Open Full Interactive Playground',
  }: Props = $props()

  const scenes = $derived(buildLessonScenes(lesson))
  let sceneIndex = $state(0)
  let reflectionNote = $state('')

  // Restore saved scene position (or start at Scene 1) whenever switching lessons
  $effect(() => {
    const id = lesson.id
    narrationService.stop()
    const saved = typeof window !== 'undefined' ? loadSavedSceneIndex(id) : 0
    sceneIndex = clampSceneIndex(saved, scenes.length)
    reflectionNote = ''
    progressStore.setInProgressModule(id)
  })

  onDestroy(() => {
    narrationService.stop()
  })

  const currentScene = $derived(scenes[sceneIndex] ?? scenes[0]!)
  const scenePercent = $derived(getSceneProgressPercent(sceneIndex, scenes.length))
  const domain = $derived(getDomainById(lesson.domainId))
  const domainLessons = $derived(getDomainLessons(lesson.domainId))
  const completedIds = $derived(progressStore.data.completedModuleIds)
  const isCompleted = $derived(completedIds.includes(lesson.id))
  const prevLesson = $derived(getPreviousDomainLesson(lesson.domainId, lesson.id))
  const nextLesson = $derived(getNextDomainLesson(lesson.domainId, lesson.id))

  function goToScene(nextIdx: number): void {
    narrationService.stop()
    const clamped = clampSceneIndex(nextIdx, scenes.length)
    sceneIndex = clamped
    if (typeof window !== 'undefined') {
      saveSceneIndex(lesson.id, clamped)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }
</script>

<div class="space-y-5">
  <!-- Compact Lesson & Scene Progress Header -->
  <div class="space-y-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs sm:p-5">
    <div class="flex flex-wrap items-center justify-between gap-2">
      <div class="flex flex-wrap items-center gap-2 text-xs">
        <span class="font-bold tracking-wide text-blue-600 uppercase">
          {domain.shortName} • Mission {lesson.number} of {domainLessons.length}
        </span>
        <span class="text-slate-300">•</span>
        <span class="inline-flex items-center gap-1 text-slate-500">
          <Clock class="h-3.5 w-3.5 text-slate-400" />
          ~{lesson.estimatedMinutes} mins
        </span>
        {#if isCompleted}
          <Badge variant="success">
            <CheckCircle2 class="h-3 w-3" />
            Completed
          </Badge>
        {/if}
      </div>

      <span class="text-xs font-bold text-slate-700">
        Scene {sceneIndex + 1} of {scenes.length} • {scenePercent}%
      </span>
    </div>

    <h1 class="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
      Lesson {lesson.number}: {lesson.title}
    </h1>

    <!-- Visual Scene Progress Bar -->
    <div class="h-2 overflow-hidden rounded-full bg-slate-100">
      <div
        class="h-full rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 transition-all duration-300"
        style="width: {scenePercent}%"
      ></div>
    </div>

    <!-- Interactive Scene Pills (Jump or Review any Scene) -->
    <nav aria-label="Lesson scenes" class="flex flex-wrap items-center gap-1.5 pt-1">
      {#each scenes as sc (sc.id)}
        {@const isActive = sc.index === sceneIndex}
        {@const isPast = sc.index < sceneIndex}
        <button
          type="button"
          aria-current={isActive ? 'step' : undefined}
          onclick={() => goToScene(sc.index)}
          class="rounded-xl px-3 py-1.5 text-xs font-semibold transition-all {isActive
            ? 'bg-slate-900 text-white shadow-2xs'
            : isPast
              ? 'bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}"
        >
          {sc.label}
        </button>
      {/each}
    </nav>
  </div>

  <!-- SCENE 1: HOOK (Character-Led Voice Introduction + Objectives) -->
  {#if currentScene.type === 'hook'}
    <div class="animate-node-appear space-y-5">
      <AnimatedCharacterStage
        domainId={lesson.domainId}
        animationState={currentScene.characterState}
        sceneBadge="Scene 1 • Curiosity Hook"
        headline={currentScene.headline}
        script={currentScene.narrationScript}
      />

      <section class="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs">
        <h2 class="text-xs font-bold tracking-wide text-slate-500 uppercase">
          What You Will Master in This Mission
        </h2>
        <ul class="mt-3 grid grid-cols-1 gap-2.5 text-xs text-slate-700 sm:grid-cols-3 sm:text-sm">
          {#each lesson.objectives as obj (obj)}
            <li class="flex items-start gap-2 rounded-xl border border-slate-100 bg-slate-50/70 p-3">
              <Sparkles class="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
              <span>{obj}</span>
            </li>
          {/each}
        </ul>
      </section>
    </div>

    <!-- SCENE 2: VISUAL DISCOVERY (Infographic + Minimal Text + Optional Deep Dive) -->
  {:else if currentScene.type === 'discover'}
    <div class="animate-node-appear space-y-5">
      <AnimatedCharacterStage
        domainId={lesson.domainId}
        animationState={currentScene.characterState}
        sceneBadge="Scene 2 • Visual Discovery"
        headline={currentScene.headline}
        script={currentScene.narrationScript}
      />

      {#if infographic}
        {@render infographic()}
      {/if}

      <section class="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs">
        <div class="grid grid-cols-1 gap-4 text-xs leading-relaxed text-slate-600 sm:grid-cols-2 sm:text-sm">
          <div class="rounded-xl bg-indigo-50/50 p-4">
            <span class="text-[11px] font-bold tracking-wide text-indigo-700 uppercase">
              Everyday Analogy
            </span>
            <p class="mt-1 text-slate-700">{lesson.whatYouWillLearn.analogy}</p>
          </div>
          <div class="rounded-xl bg-slate-50 p-4">
            <span class="text-[11px] font-bold tracking-wide text-slate-500 uppercase">
              Why It Matters
            </span>
            <p class="mt-1 text-slate-700">{lesson.whatYouWillLearn.whyItMatters}</p>
          </div>
        </div>

        <!-- Progressive Disclosure: Optional Technical Explanation & Key Terms -->
        <details class="rounded-xl border border-purple-100 bg-purple-50/40 px-4 py-3 text-xs">
          <summary class="cursor-pointer font-semibold text-purple-800">
            Want to go deeper? (Optional Technical Explanation &amp; Key Vocabulary)
          </summary>
          <p class="mt-2 leading-relaxed text-slate-700">{lesson.technicalDeepDive}</p>
          <dl class="mt-3 grid grid-cols-1 gap-3 border-t border-purple-100 pt-3 sm:grid-cols-2">
            {#each lesson.whatYouWillLearn.keyTerms as item (item.term)}
              <div>
                <dt class="font-bold text-slate-900">{item.term}</dt>
                <dd class="text-slate-600">{item.plainMeaning}</dd>
              </div>
            {/each}
          </dl>
        </details>
      </section>
    </div>

    <!-- SCENE 3: EXPERIMENT LIVE (Embedded Interactive Lab) -->
  {:else if currentScene.type === 'experiment'}
    <div class="animate-node-appear space-y-5">
      <AnimatedCharacterStage
        domainId={lesson.domainId}
        animationState={currentScene.characterState}
        sceneBadge="Scene 3 • Interactive Experiment"
        headline={currentScene.headline}
        script={currentScene.narrationScript}
      />

      <section
        class="rounded-r-2xl border border-l-4 border-slate-200 border-l-blue-600 bg-blue-50/40 px-5 py-3.5"
      >
        <ol class="space-y-1 text-xs text-slate-800">
          {#each lesson.experimentGuide.steps as step, idx (idx)}
            <li class="flex items-start gap-2">
              <span class="font-bold text-blue-700">{idx + 1}.</span>
              <span>{step}</span>
            </li>
          {/each}
        </ol>
      </section>

      {#if interactiveLab}
        {@render interactiveLab()}
      {/if}
    </div>

    <!-- SCENE 4: QUICK CHECK (Mastery Evaluation & Gamification XP) -->
  {:else if currentScene.type === 'check'}
    <div class="animate-node-appear space-y-5">
      <AnimatedCharacterStage
        domainId={lesson.domainId}
        animationState={isCompleted ? 'celebrating' : currentScene.characterState}
        sceneBadge="Scene 4 • Knowledge Check"
        headline={isCompleted ? 'Mission Complete! (+100 XP)' : currentScene.headline}
        script={currentScene.narrationScript}
      />

      <ModuleQuickCheck moduleId={lesson.id} questions={lesson.quickCheck} />
    </div>

    <!-- SCENE 5: SUMMARY & REFLECT -->
  {:else}
    <div class="animate-node-appear space-y-5">
      <AnimatedCharacterStage
        domainId={lesson.domainId}
        animationState="celebrating"
        sceneBadge="Scene 5 • Summary & Reflection"
        headline={currentScene.headline}
        script={currentScene.narrationScript}
      />

      <section class="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs">
        <div class="flex items-start gap-3">
          <div
            class="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700"
          >
            <MessageSquareText class="h-4.5 w-4.5" />
          </div>
          <div class="flex-1 space-y-2">
            <h2 class="text-sm font-bold text-slate-900">Pause &amp; Reflect (Optional)</h2>
            <p class="text-xs leading-relaxed text-slate-600">{lesson.reflectPrompt}</p>
            <label for={`reflection-input-${lesson.id}`} class="sr-only">Your reflection note</label>
            <textarea
              id={`reflection-input-${lesson.id}`}
              bind:value={reflectionNote}
              rows="2"
              placeholder="Write your takeaway in 1–2 sentences (stays private on this device)..."
              class="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-xs text-slate-800 focus:border-blue-500 focus:bg-white focus:outline-none"
            ></textarea>
          </div>
        </div>
      </section>
    </div>
  {/if}

  <!-- Single Primary Scene Action Bar -->
  <div class="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4">
    <div>
      {#if sceneIndex > 0}
        <Button variant="ghost" size="sm" onclick={() => goToScene(sceneIndex - 1)}>
          <ArrowLeft class="h-4 w-4" />
          <span>Previous Scene</span>
        </Button>
      {:else if prevLesson}
        <Button
          variant="ghost"
          size="sm"
          onclick={() => navigationStore.navigateToDomainLesson(lesson.domainId, prevLesson.id)}
        >
          <ArrowLeft class="h-4 w-4" />
          <span>Lesson {prevLesson.number}: {prevLesson.shortTitle}</span>
        </Button>
      {:else}
        <Button variant="ghost" size="sm" onclick={() => navigationStore.navigate('explore')}>
          <ArrowLeft class="h-4 w-4" />
          <span>Explore Domains</span>
        </Button>
      {/if}
    </div>

    <div class="flex flex-wrap items-center gap-2.5">
      {#if sceneIndex < scenes.length - 1}
        <Button variant="primary" size="md" onclick={() => goToScene(sceneIndex + 1)}>
          <span>{currentScene.primaryActionLabel}</span>
          <ArrowRight class="h-4 w-4" />
        </Button>
      {:else}
        {#if !isCompleted}
          <Button
            variant="outline"
            size="md"
            onclick={() => progressStore.completeModule(lesson.id)}
          >
            <CheckCircle2 class="h-4 w-4 text-emerald-600" />
            <span>Mark Completed</span>
          </Button>
        {/if}

        {#if nextLesson}
          <Button
            variant="primary"
            size="md"
            onclick={() => navigationStore.navigateToDomainLesson(lesson.domainId, nextLesson.id)}
          >
            <span>Next Mission: {nextLesson.shortTitle}</span>
            <ArrowRight class="h-4 w-4" />
          </Button>
        {:else if onLaunchPlayground}
          <Button
            variant="primary"
            size="md"
            onclick={() => {
              progressStore.completeModule(lesson.id)
              onLaunchPlayground()
            }}
          >
            <FlaskConical class="h-4 w-4" />
            <span>{playgroundButtonLabel}</span>
            <ArrowRight class="h-4 w-4" />
          </Button>
        {/if}
      {/if}
    </div>
  </div>
</div>
