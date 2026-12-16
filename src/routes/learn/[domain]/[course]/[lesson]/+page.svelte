<script lang="ts">
  import type { PageData } from './$types'
  import type { GuidedModuleId } from '$lib/types/navigation'
  import { navigationStore } from '$lib/stores/navigation.svelte'
  import LearningHubView from '$lib/features/learning/LearningHubView.svelte'

  interface Props {
    data: PageData
  }

  const { data }: Props = $props()

  $effect(() => {
    navigationStore.activeDomainId = data.domainId
    navigationStore.activeLessonId = data.lessonId
    if (data.domainId === 'ai-ml') {
      navigationStore.activeModuleId = data.lessonId as GuidedModuleId
    }
  })
</script>

<svelte:head>
  <title>{data.lessonTitle} - {data.courseTitle} | Tech Playground</title>
</svelte:head>

<LearningHubView />
