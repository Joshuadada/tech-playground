<script lang="ts">
  import type { PageData } from './$types'
  import TrackIntroTemplate from '$lib/components/tracks/TrackIntroTemplate.svelte'

  interface Props {
    data: PageData
  }

  const { data }: Props = $props()
</script>

<svelte:head>
  <title>{data.domain.name} - Track Introduction | Tech Playground</title>
</svelte:head>

<TrackIntroTemplate domain={data.domain} intro={data.intro} lessons={data.lessons} />
