<script lang="ts">
  import { Database, BookOpen, ArrowRight } from '@lucide/svelte'
  import { navigationStore } from '../../stores/navigation.svelte'
  import PageHeader from '../../components/ui/PageHeader.svelte'
  import Badge from '../../components/ui/Badge.svelte'
  import Button from '../../components/ui/Button.svelte'
  import DataLabWidget from './DataLabWidget.svelte'
</script>

<div class="space-y-6">
  <PageHeader
    title="Data & SQL Playground"
    description="Filter and sort structured tables, explore live summary statistics and bar charts, and execute real browser-based SQL queries."
  >
    {#snippet badge()}
      <Badge variant="info">
        <Database class="h-3 w-3" />
        Interactive Data Lab
      </Badge>
    {/snippet}

    {#snippet actions()}
      <Button
        variant="outline"
        size="sm"
        onclick={() => navigationStore.navigateToDomainLesson('data-science', 'data-1-tables')}
      >
        <BookOpen class="h-3.5 w-3.5 text-sky-600" />
        <span>Data Lessons</span>
        <ArrowRight class="h-3.5 w-3.5" />
      </Button>
    {/snippet}
  </PageHeader>

  <DataLabWidget initialMode="sql" />
</div>
