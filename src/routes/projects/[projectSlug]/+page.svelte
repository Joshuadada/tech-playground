<script lang="ts">
  import { ArrowLeft, ArrowRight, CheckCircle2, Clock, FlaskConical, Sparkles } from '@lucide/svelte'
  import type { PageData } from './$types'
  import { navigationStore } from '$lib/stores/navigation.svelte'
  import { progressStore } from '$lib/stores/progress.svelte'
  import PageHeader from '$lib/components/ui/PageHeader.svelte'
  import Badge from '$lib/components/ui/Badge.svelte'
  import Button from '$lib/components/ui/Button.svelte'

  interface Props {
    data: PageData
  }

  const { data }: Props = $props()
  const isDone = $derived(progressStore.data.completedProjectIds.includes(data.project.id))
</script>

<svelte:head>
  <title>{data.project.title} - Guided Project | Tech Playground</title>
</svelte:head>

<div class="space-y-6">
  <a
    href="/projects"
    class="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-blue-600"
  >
    <ArrowLeft class="h-3.5 w-3.5" />
    <span>Back to All Projects</span>
  </a>

  <PageHeader title={data.project.title} description={data.project.tagline}>
    {#snippet badge()}
      <Badge variant="info">{data.domain.shortName}</Badge>
    {/snippet}

    {#snippet actions()}
      <div class="flex flex-wrap items-center gap-2">
        <Button
          variant="primary"
          size="md"
          onclick={() => {
            if (data.project.launchPrompt) {
              navigationStore.launchLabWithPrompt(
                data.project.launchSection,
                data.project.launchPrompt
              )
            } else {
              navigationStore.navigate(data.project.launchSection)
            }
          }}
        >
          <FlaskConical class="h-4 w-4" />
          <span>Open Project Workspace</span>
          <ArrowRight class="h-4 w-4" />
        </Button>

        {#if !isDone}
          <Button
            variant="outline"
            size="md"
            onclick={() => progressStore.completeProject(data.project.id)}
          >
            <CheckCircle2 class="h-4 w-4 text-emerald-600" />
            <span>Mark Completed</span>
          </Button>
        {:else}
          <Badge variant="success">
            <CheckCircle2 class="h-3.5 w-3.5" />
            Completed
          </Badge>
        {/if}
      </div>
    {/snippet}
  </PageHeader>

  <div class="grid grid-cols-1 gap-5 lg:grid-cols-12">
    <section class="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs lg:col-span-7">
      <div class="flex items-center gap-3 text-xs text-slate-500">
        <span class="inline-flex items-center gap-1">
          <Clock class="h-3.5 w-3.5" />
          ~{data.project.estimatedMinutes} minutes
        </span>
        <span>•</span>
        <span class="capitalize">{data.project.difficulty}</span>
      </div>

      <div>
        <h2 class="text-sm font-bold text-slate-900">What You Will Build</h2>
        <p class="mt-1 text-sm leading-relaxed text-slate-600">{data.project.whatYouBuild}</p>
      </div>

      <div>
        <h2 class="text-sm font-bold text-slate-900">Why It Matters</h2>
        <p class="mt-1 text-sm leading-relaxed text-slate-600">{data.project.whyItMatters}</p>
      </div>

      <div>
        <h2 class="text-sm font-bold text-slate-900">Steps to Follow</h2>
        <ol class="mt-2 list-decimal space-y-2 pl-5 text-sm text-slate-700">
          {#each data.project.steps as step (step)}
            <li>{step}</li>
          {/each}
        </ol>
      </div>
    </section>

    <aside class="space-y-5 lg:col-span-5">
      <div class="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs">
        <h2 class="text-sm font-bold text-slate-900">Concepts Involved</h2>
        <div class="mt-3 flex flex-wrap gap-2">
          {#each data.project.conceptsInvolved as concept (concept)}
            <span class="rounded-lg bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
              {concept}
            </span>
          {/each}
        </div>
      </div>

      <div class="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs">
        <h2 class="text-sm font-bold text-slate-900">Expected Outcome</h2>
        <p class="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
          {data.project.expectedOutcome}
        </p>
      </div>

      <div class="rounded-2xl border border-indigo-200 bg-indigo-50/50 p-5">
        <h2 class="flex items-center gap-1.5 text-sm font-bold text-indigo-900">
          <Sparkles class="h-4 w-4 text-indigo-600" />
          <span>Experiment Beyond</span>
        </h2>
        <ul class="mt-2 list-disc space-y-1.5 pl-5 text-xs leading-relaxed text-indigo-950">
          {#each data.project.experimentBeyond as idea (idea)}
            <li>{idea}</li>
          {/each}
        </ul>
      </div>
    </aside>
  </div>
</div>
