<script lang="ts">
  import {
    FolderKanban,
    Clock,
    CheckCircle2,
    ArrowRight,
    Sparkles,
    FlaskConical,
  } from '@lucide/svelte'
  import { ACTIVE_DOMAINS, GUIDED_PROJECTS, getDomainById } from '../../domains/registry'
  import { getProjectUrl } from '../../platform/routing'
  import { navigationStore } from '../../stores/navigation.svelte'
  import { progressStore } from '../../stores/progress.svelte'
  import type { ActiveDomainId } from '../../types/domain'
  import PageHeader from '../../components/ui/PageHeader.svelte'
  import Badge from '../../components/ui/Badge.svelte'
  import Button from '../../components/ui/Button.svelte'

  let selectedDomain = $state<ActiveDomainId | 'all'>('all')
  const completedProjectIds = $derived(progressStore.data.completedProjectIds)

  const visibleProjects = $derived(
    selectedDomain === 'all'
      ? GUIDED_PROJECTS
      : GUIDED_PROJECTS.filter((p) => p.domainId === selectedDomain)
  )

  function getAccentBadge(accent: string) {
    if (accent === 'teal') return 'bg-teal-50 text-teal-800 border-teal-200'
    if (accent === 'purple') return 'bg-purple-50 text-purple-800 border-purple-200'
    if (accent === 'sky') return 'bg-sky-50 text-sky-800 border-sky-200'
    return 'bg-amber-50 text-amber-900 border-amber-200'
  }
</script>

<div class="space-y-6">
  <PageHeader
    title="Guided Practical Projects"
    description="Move beyond reading - apply what you learned to build working simulations, models, dashboards, and security audits."
  >
    {#snippet badge()}
      <Badge variant="info">
        <FolderKanban class="h-3 w-3" />
        {completedProjectIds.length}/{GUIDED_PROJECTS.length} Completed
      </Badge>
    {/snippet}

    {#snippet actions()}
      <div class="flex flex-wrap items-center gap-1 rounded-xl border border-slate-200 bg-white p-1">
        <button
          type="button"
          onclick={() => (selectedDomain = 'all')}
          class="rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors {selectedDomain ===
          'all'
            ? 'bg-slate-900 text-white'
            : 'text-slate-600 hover:bg-slate-100'}"
        >
          All
        </button>
        {#each ACTIVE_DOMAINS as dom (dom.id)}
          <button
            type="button"
            onclick={() => (selectedDomain = dom.id as ActiveDomainId)}
            class="rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors {selectedDomain ===
            dom.id
              ? 'bg-slate-900 text-white'
              : 'text-slate-600 hover:bg-slate-100'}"
          >
            {dom.shortName}
          </button>
        {/each}
      </div>
    {/snippet}
  </PageHeader>

  <div class="grid grid-cols-1 gap-5 lg:grid-cols-2">
    {#each visibleProjects as project (project.id)}
      {@const domain = getDomainById(project.domainId)}
      {@const isDone = completedProjectIds.includes(project.id)}

      <article
        class="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs"
      >
        <div class="space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span
              class="inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold {getAccentBadge(
                project.accent
              )}"
            >
              {domain.shortName}
            </span>
            <div class="flex items-center gap-2 text-xs text-slate-500">
              <span class="inline-flex items-center gap-1">
                <Clock class="h-3.5 w-3.5" />
                ~{project.estimatedMinutes} min
              </span>
              {#if isDone}
                <Badge variant="success">
                  <CheckCircle2 class="h-3 w-3" />
                  Completed
                </Badge>
              {/if}
            </div>
          </div>

          <div>
            <h2 class="text-lg font-bold text-slate-900">
              <a
                href={getProjectUrl(project.id)}
                class="transition-colors hover:text-blue-700 hover:underline"
              >
                {project.title}
              </a>
            </h2>
            <p class="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">
              {project.tagline}
            </p>
          </div>

          <div class="grid grid-cols-1 gap-3 rounded-xl bg-slate-50/80 p-4 text-xs sm:grid-cols-2">
            <div>
              <p class="font-bold text-slate-900">What you build</p>
              <p class="mt-0.5 leading-relaxed text-slate-600">{project.whatYouBuild}</p>
            </div>
            <div>
              <p class="font-bold text-slate-900">Why it matters</p>
              <p class="mt-0.5 leading-relaxed text-slate-600">{project.whyItMatters}</p>
            </div>
          </div>

          <div class="flex flex-wrap items-center gap-1.5">
            {#each project.conceptsInvolved as concept (concept)}
              <span class="rounded-lg bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-700">
                {concept}
              </span>
            {/each}
          </div>

          <details class="rounded-xl border border-slate-200/80 bg-white px-4 py-3 text-xs">
            <summary class="cursor-pointer font-semibold text-slate-800">
              View Step-by-Step Instructions &amp; Experiment Beyond
            </summary>
            <div class="mt-3 space-y-3 border-t border-slate-100 pt-3">
              <div>
                <p class="font-bold text-slate-900">Steps to Follow</p>
                <ol class="mt-1.5 list-decimal space-y-1 pl-5 text-slate-700">
                  {#each project.steps as step (step)}
                    <li>{step}</li>
                  {/each}
                </ol>
              </div>
              <div>
                <p class="font-bold text-slate-900">Expected Outcome</p>
                <p class="mt-0.5 text-slate-600">{project.expectedOutcome}</p>
              </div>
              <div>
                <p class="flex items-center gap-1 font-bold text-indigo-700">
                  <Sparkles class="h-3.5 w-3.5" />
                  <span>Experiment Beyond</span>
                </p>
                <ul class="mt-1 list-disc space-y-1 pl-5 text-slate-600">
                  {#each project.experimentBeyond as idea (idea)}
                    <li>{idea}</li>
                  {/each}
                </ul>
              </div>
            </div>
          </details>
        </div>

        <div class="mt-5 flex flex-wrap items-center justify-between gap-2.5 border-t border-slate-100 pt-4">
          <Button
            variant="primary"
            size="sm"
            onclick={() => {
              if (project.launchPrompt) {
                navigationStore.launchLabWithPrompt(project.launchSection, project.launchPrompt)
              } else {
                navigationStore.navigate(project.launchSection)
              }
            }}
          >
            <FlaskConical class="h-3.5 w-3.5" />
            <span>Open Project Workspace</span>
            <ArrowRight class="h-3.5 w-3.5" />
          </Button>

          {#if !isDone}
            <Button
              variant="outline"
              size="sm"
              onclick={() => progressStore.completeProject(project.id)}
            >
              <CheckCircle2 class="h-3.5 w-3.5 text-emerald-600" />
              <span>Mark Completed</span>
            </Button>
          {/if}
        </div>
      </article>
    {/each}
  </div>
</div>
