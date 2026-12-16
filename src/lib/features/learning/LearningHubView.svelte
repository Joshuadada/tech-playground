<script lang="ts">
  import { navigationStore } from '../../stores/navigation.svelte'
  import { ACTIVE_DOMAINS } from '../../domains/registry'
  import {
    CYBER_LESSONS,
    DATA_LESSONS,
    PROGRAMMING_LESSONS,
    getDomainLessonById,
  } from '../../domains/curriculum'
  import { getPresetForLesson } from '../../engines/programming/interpreter'
  import type { ActiveDomainId } from '../../types/domain'
  import UnifiedLessonShell from '../../components/learning/UnifiedLessonShell.svelte'
  import ProgrammingInfographic from '../../components/illustrations/infographics/ProgrammingInfographic.svelte'
  import ProgrammingLabWidget from '../programming/ProgrammingLabWidget.svelte'
  import DataScienceInfographic from '../../components/illustrations/infographics/DataScienceInfographic.svelte'
  import DataLabWidget from '../data-science/DataLabWidget.svelte'
  import CybersecurityInfographic from '../../components/illustrations/infographics/CybersecurityInfographic.svelte'
  import CyberLabWidget from '../cybersecurity/CyberLabWidget.svelte'
  import Module0IntroAI from './modules/Module0IntroAI.svelte'
  import Module1Neurons from './modules/Module1Neurons.svelte'
  import Module2DataPatterns from './modules/Module2DataPatterns.svelte'
  import Module3TrainingLoop from './modules/Module3TrainingLoop.svelte'
  import Module4MultiLayer from './modules/Module4MultiLayer.svelte'
  import Module5Pipelines from './modules/Module5Pipelines.svelte'

  const activeDomainId = $derived(navigationStore.activeDomainId)
  const activeModuleId = $derived(navigationStore.activeModuleId)
  const activeLessonId = $derived(navigationStore.activeLessonId)

  const currentDomainLesson = $derived.by(() => {
    const found = getDomainLessonById(activeLessonId)
    if (found && found.domainId === activeDomainId) return found
    if (activeDomainId === 'programming') return PROGRAMMING_LESSONS[0]!
    if (activeDomainId === 'data-science') return DATA_LESSONS[0]!
    if (activeDomainId === 'cybersecurity') return CYBER_LESSONS[0]!
    return null
  })

  const programmingPresetId = $derived(
    currentDomainLesson?.domainId === 'programming'
      ? getPresetForLesson(currentDomainLesson.id).id
      : 'jollof-algorithm'
  )

  const cyberToolForLesson = $derived.by<'password' | 'phishing' | 'cipher'>(() => {
    if (currentDomainLesson?.id === 'cyber-2-phishing') return 'phishing'
    if (currentDomainLesson?.id === 'cyber-3-encryption') return 'cipher'
    return 'password'
  })

  const dataModeForLesson = $derived.by<'table' | 'chart' | 'sql'>(() => {
    if (currentDomainLesson?.id === 'data-3-sql') return 'sql'
    if (currentDomainLesson?.id === 'data-2-charts') return 'chart'
    return 'table'
  })
</script>

<div class="space-y-5">
  <!-- Cross-Domain Pathway Switcher -->
  <div
    class="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-2.5 shadow-2xs"
    aria-label="Learning domain switcher"
  >
    <span class="text-xs font-semibold text-slate-500">Learning Pathway:</span>
    <div class="flex flex-wrap items-center gap-1.5">
      {#each ACTIVE_DOMAINS as dom (dom.id)}
        <button
          type="button"
          onclick={() => {
            if (dom.firstLessonId) {
              navigationStore.navigateToDomainLesson(
                dom.id as ActiveDomainId,
                dom.firstLessonId
              )
            }
          }}
          class="rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors {activeDomainId ===
          dom.id
            ? 'bg-slate-900 text-white shadow-2xs'
            : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}"
        >
          {dom.shortName}
        </button>
      {/each}
    </div>
  </div>

  <!-- Domain Lesson Renderer -->
  {#if activeDomainId === 'ai-ml'}
    {#if activeModuleId === 'module-0-intro-ai'}
      <Module0IntroAI />
    {:else if activeModuleId === 'module-1-neurons'}
      <Module1Neurons />
    {:else if activeModuleId === 'module-2-data'}
      <Module2DataPatterns />
    {:else if activeModuleId === 'module-3-training'}
      <Module3TrainingLoop />
    {:else if activeModuleId === 'module-4-layers'}
      <Module4MultiLayer />
    {:else if activeModuleId === 'module-5-pipelines'}
      <Module5Pipelines />
    {:else}
      <Module0IntroAI />
    {/if}
  {:else if activeDomainId === 'programming' && currentDomainLesson}
    <UnifiedLessonShell
      lesson={currentDomainLesson}
      playgroundButtonLabel="Open Programming Playground"
      onLaunchPlayground={() => navigationStore.navigate('programming-lab')}
    >
      {#snippet infographic()}
        <ProgrammingInfographic
          topic={currentDomainLesson.id as
            | 'prog-1-algorithms'
            | 'prog-2-variables'
            | 'prog-3-conditions'
            | 'prog-4-loops'
            | 'prog-5-functions'
            | 'prog-6-problem-solving'}
        />
      {/snippet}

      {#snippet interactiveLab()}
        <ProgrammingLabWidget
          initialPresetId={programmingPresetId}
          showPresetSelector={false}
        />
      {/snippet}
    </UnifiedLessonShell>
  {:else if activeDomainId === 'data-science' && currentDomainLesson}
    <UnifiedLessonShell
      lesson={currentDomainLesson}
      playgroundButtonLabel="Open Data & SQL Playground"
      onLaunchPlayground={() => navigationStore.navigate('data-lab')}
    >
      {#snippet infographic()}
        <DataScienceInfographic
          topic={currentDomainLesson.id as 'data-1-tables' | 'data-2-charts' | 'data-3-sql'}
        />
      {/snippet}

      {#snippet interactiveLab()}
        <DataLabWidget initialMode={dataModeForLesson} />
      {/snippet}
    </UnifiedLessonShell>
  {:else if activeDomainId === 'cybersecurity' && currentDomainLesson}
    <UnifiedLessonShell
      lesson={currentDomainLesson}
      playgroundButtonLabel="Open Cybersecurity Lab"
      onLaunchPlayground={() => navigationStore.navigate('cyber-lab')}
    >
      {#snippet infographic()}
        <CybersecurityInfographic
          topic={currentDomainLesson.id as
            | 'cyber-1-passwords'
            | 'cyber-2-phishing'
            | 'cyber-3-encryption'}
        />
      {/snippet}

      {#snippet interactiveLab()}
        <CyberLabWidget initialTool={cyberToolForLesson} />
      {/snippet}
    </UnifiedLessonShell>
  {/if}
</div>
