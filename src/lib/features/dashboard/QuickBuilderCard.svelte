<script lang="ts">
  import { Blocks, ArrowUpRight } from '@lucide/svelte'
  import { navigationStore } from '../../stores/navigation.svelte'
  import Card from '../../components/ui/Card.svelte'
  import Badge from '../../components/ui/Badge.svelte'
  import Button from '../../components/ui/Button.svelte'
</script>

<Card
  interactive
  padding="lg"
  class="relative overflow-hidden border-blue-200 bg-gradient-to-br from-blue-50/70 via-white to-indigo-50/50"
  onclick={() => navigationStore.navigate('builder')}
>
  <div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
    <div class="flex items-start gap-4">
      <div
        class="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-sm"
      >
        <Blocks class="h-6 w-6" />
      </div>
      <div>
        <div class="flex items-center gap-2">
          <h3 class="text-lg font-semibold text-slate-900">Visual AI Builder</h3>
          <Badge variant="info">Blockly Canvas</Badge>
        </div>
        <p class="mt-1 max-w-lg text-sm leading-relaxed text-slate-600">
          Snap together neural layers, activation nodes, and training parameters using visual
          drag-and-drop blocks. Run your graph to see how information flows.
        </p>
      </div>
    </div>

    <div class="flex shrink-0 items-center gap-2 self-end sm:self-center">
      <Button variant="secondary" size="sm">
        <span>Open Canvas</span>
        <ArrowUpRight class="h-4 w-4" />
      </Button>
    </div>
  </div>
</Card>
