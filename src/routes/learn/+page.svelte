<script lang="ts">
  import { ArrowRight, BookOpen } from '@lucide/svelte'
  import { getActiveDomainSummaries } from '$lib/platform/routing'
  import PageHeader from '$lib/components/ui/PageHeader.svelte'
  import Badge from '$lib/components/ui/Badge.svelte'

  const domains = getActiveDomainSummaries()
</script>

<svelte:head>
  <title>Learn | Tech Playground</title>
</svelte:head>

<div class="space-y-6">
  <PageHeader
    title="Guided Learning Pathways"
    description="Choose a technology discipline below to begin structured, interactive lessons."
  >
    {#snippet badge()}
      <Badge variant="info">
        <BookOpen class="h-3 w-3" />
        {domains.length} Active Pathways
      </Badge>
    {/snippet}
  </PageHeader>

  <div class="grid grid-cols-1 gap-5 md:grid-cols-2">
    {#each domains as dom (dom.id)}
      <a
        href={dom.firstLessonUrl}
        class="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs transition-all hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-sm"
      >
        <div class="space-y-2">
          <div class="flex items-center justify-between gap-2">
            <h2 class="text-lg font-bold text-slate-900 group-hover:text-blue-700">
              {dom.courseTitle}
            </h2>
            <Badge variant="neutral">{dom.lessonCount} Lessons</Badge>
          </div>
          <p class="text-sm leading-relaxed text-slate-600">{dom.description}</p>
        </div>

        <div class="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600">
          <span>Start Lesson 1</span>
          <ArrowRight class="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
        </div>
      </a>
    {/each}
  </div>
</div>
