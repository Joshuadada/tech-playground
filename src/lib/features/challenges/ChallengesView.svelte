<script lang="ts">
  import { Trophy, Target, Award, ArrowRight } from '@lucide/svelte'
  import PageHeader from '../../components/ui/PageHeader.svelte'
  import Badge from '../../components/ui/Badge.svelte'
  import EmptyState from '../../components/feedback/EmptyState.svelte'
  import Card from '../../components/ui/Card.svelte'
  import Button from '../../components/ui/Button.svelte'
  import { navigationStore } from '../../stores/navigation.svelte'
</script>

<div class="space-y-6">
  <PageHeader
    title="AI Challenges"
    description="Hands-on puzzle scenarios designed to test your understanding of neural network design, hyperparameter tuning, and data curation."
  >
    {#snippet badge()}
      <Badge variant="info">
        <Trophy class="h-3 w-3" />
        Interactive Challenges
      </Badge>
    {/snippet}
  </PageHeader>

  <!-- Overview Cards -->
  <div class="grid grid-cols-1 gap-4 sm:grid-cols-3">
    <Card padding="md">
      <div class="flex items-center gap-3">
        <div class="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
          <Target class="h-5 w-5" />
        </div>
        <div>
          <h4 class="text-sm font-semibold text-slate-900">Puzzle Scenarios</h4>
          <p class="text-xs text-slate-500">Problem-solving missions</p>
        </div>
      </div>
      <p class="mt-3 text-xs leading-relaxed text-slate-600">
        Example: "Separate concentric rings with minimum hidden neurons" or "Find the optimal
        learning rate without diverging".
      </p>
    </Card>

    <Card padding="md">
      <div class="flex items-center gap-3">
        <div
          class="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600"
        >
          <Award class="h-5 w-5" />
        </div>
        <div>
          <h4 class="text-sm font-semibold text-slate-900">Automated Grading</h4>
          <p class="text-xs text-slate-500">Instant educational feedback</p>
        </div>
      </div>
      <p class="mt-3 text-xs leading-relaxed text-slate-600">
        Solutions are evaluated locally on test sets with clear explanation criteria and guidance
        when errors occur.
      </p>
    </Card>

    <Card padding="md">
      <div class="flex items-center gap-3">
        <div
          class="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600"
        >
          <Trophy class="h-5 w-5" />
        </div>
        <div>
          <h4 class="text-sm font-semibold text-slate-900">Local Badges</h4>
          <p class="text-xs text-slate-500">Skill achievements</p>
        </div>
      </div>
      <p class="mt-3 text-xs leading-relaxed text-slate-600">
        Earn mastery badges recorded directly in your local browser storage as you complete each
        category.
      </p>
    </Card>
  </div>

  <!-- Meaningful Empty State -->
  <EmptyState
    title="Challenges Coming Soon"
    description="Hands-on AI challenges are on the way. In the meantime, explore Track 1 Guided Learning or build your own pipelines in the Visual AI Builder."
  >
    {#snippet iconSnippet()}
      <Trophy class="h-7 w-7 text-indigo-600" />
    {/snippet}

    {#snippet actionSnippet()}
      <Button variant="primary" size="sm" onclick={() => navigationStore.navigate('learning')}>
        <span>Start Guided Learning</span>
        <ArrowRight class="h-4 w-4" />
      </Button>
    {/snippet}
  </EmptyState>
</div>
