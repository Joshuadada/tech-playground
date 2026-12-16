<script lang="ts">
  import { Code2, BookOpen, ArrowRight } from '@lucide/svelte'
  import { navigationStore } from '../../stores/navigation.svelte'
  import PageHeader from '../../components/ui/PageHeader.svelte'
  import Badge from '../../components/ui/Badge.svelte'
  import Button from '../../components/ui/Button.svelte'
  import ProgrammingLabWidget from './ProgrammingLabWidget.svelte'

  const starterPresetId = $derived.by(() => {
    const prompt = navigationStore.labStarterPrompt
    if (prompt && prompt.startsWith('preset:')) {
      return prompt.replace('preset:', '')
    }
    return 'savings-goal'
  })
</script>

<div class="space-y-6">
  <PageHeader
    title="Programming Playground"
    description="Experiment with real programming logic. Adjust inputs, step through instructions one line at a time, watch live memory update, and inspect equivalent JavaScript code."
  >
    {#snippet badge()}
      <Badge variant="success">
        <Code2 class="h-3 w-3" />
        Interactive Code Lab
      </Badge>
    {/snippet}

    {#snippet actions()}
      <Button
        variant="outline"
        size="sm"
        onclick={() => navigationStore.navigateToDomainLesson('programming', 'prog-1-algorithms')}
      >
        <BookOpen class="h-3.5 w-3.5 text-teal-600" />
        <span>Programming Lessons</span>
        <ArrowRight class="h-3.5 w-3.5" />
      </Button>
    {/snippet}
  </PageHeader>

  <ProgrammingLabWidget initialPresetId={starterPresetId} showPresetSelector={true} />
</div>
