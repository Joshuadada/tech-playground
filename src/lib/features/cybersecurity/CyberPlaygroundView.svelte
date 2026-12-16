<script lang="ts">
  import { ShieldCheck, BookOpen, ArrowRight } from '@lucide/svelte'
  import { navigationStore } from '../../stores/navigation.svelte'
  import PageHeader from '../../components/ui/PageHeader.svelte'
  import Badge from '../../components/ui/Badge.svelte'
  import Button from '../../components/ui/Button.svelte'
  import CyberLabWidget from './CyberLabWidget.svelte'
</script>

<div class="space-y-6">
  <PageHeader
    title="Cybersecurity & Digital Safety Lab"
    description="Practise defensive security safely in your browser: measure sample password entropy, unmask phishing clues, and test symmetric encryption keys."
  >
    {#snippet badge()}
      <Badge variant="warning">
        <ShieldCheck class="h-3 w-3" />
        Defensive Safety Lab
      </Badge>
    {/snippet}

    {#snippet actions()}
      <Button
        variant="outline"
        size="sm"
        onclick={() => navigationStore.navigateToDomainLesson('cybersecurity', 'cyber-1-passwords')}
      >
        <BookOpen class="h-3.5 w-3.5 text-amber-700" />
        <span>Cybersecurity Lessons</span>
        <ArrowRight class="h-3.5 w-3.5" />
      </Button>
    {/snippet}
  </PageHeader>

  <CyberLabWidget initialTool="password" />
</div>
