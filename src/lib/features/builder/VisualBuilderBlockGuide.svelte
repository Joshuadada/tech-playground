<script lang="ts">
  import { Database, Layers, Sliders, Target, HelpCircle } from '@lucide/svelte'
  import MascotPip from '../../components/illustrations/MascotPip.svelte'

  interface BlockHelpItem {
    id: string
    label: string
    role: string
    tip: string
    badgeClass: string
    icon: typeof Database
  }

  const blockItems: BlockHelpItem[] = [
    {
      id: 'dataset',
      label: 'Dataset Block',
      role: 'Chooses the 2D pattern (XOR, Linear, Circle, or Spiral), number of examples, and noise level.',
      tip: 'Try increasing noise to see how messy real-world data affects test accuracy.',
      badgeClass: 'border-blue-200 bg-blue-50 text-blue-800',
      icon: Database,
    },
    {
      id: 'input',
      label: 'Input Layer',
      role: 'Receives each dot’s two coordinates (x₁ and x₂) and feeds them into the network.',
      tip: 'Always uses 2 neurons because every 2D dot has 2 features.',
      badgeClass: 'border-purple-200 bg-purple-50 text-purple-800',
      icon: Layers,
    },
    {
      id: 'hidden',
      label: 'Hidden Layer',
      role: 'Detects intermediate patterns and bends the decision boundary using ReLU or Sigmoid.',
      tip: 'Try changing from 4 neurons to 1 neuron on XOR to see why hidden capacity matters!',
      badgeClass: 'border-indigo-200 bg-indigo-50 text-indigo-800',
      icon: Layers,
    },
    {
      id: 'output',
      label: 'Output Layer',
      role: 'Produces a final probability between 0 and 1 (using Sigmoid) to predict Class 0 or Class 1.',
      tip: 'Probabilities ≥ 0.5 predict Class 1 (Amber); below 0.5 predict Class 0 (Blue).',
      badgeClass: 'border-emerald-200 bg-emerald-50 text-emerald-800',
      icon: Target,
    },
    {
      id: 'training',
      label: 'Training Block',
      role: 'Sets the learning rate (step size) and epochs (how many full passes through the training data).',
      tip: 'Expand Advanced Settings above whenever you want to tune Loss, Initialisation, or Seed.',
      badgeClass: 'border-orange-200 bg-orange-50 text-orange-800',
      icon: Sliders,
    },
  ]

  let selectedId = $state<string>('dataset')
  const activeItem = $derived(blockItems.find((b) => b.id === selectedId) ?? blockItems[0]!)
</script>

<div class="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs">
  <div class="flex flex-wrap items-center justify-between gap-2">
    <span class="inline-flex items-center gap-1.5 text-xs font-bold text-slate-800">
      <HelpCircle class="h-4 w-4 text-blue-600" />
      What Does Each Block Do?
    </span>
    <span class="text-[11px] text-slate-500">Tap a block below for a plain-language guide</span>
  </div>

  <div class="mt-3 flex flex-wrap gap-2" role="tablist" aria-label="Block explanations">
    {#each blockItems as item (item.id)}
      {@const Icon = item.icon}
      {@const isSelected = selectedId === item.id}
      <button
        type="button"
        role="tab"
        aria-selected={isSelected}
        onclick={() => (selectedId = item.id)}
        class="inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-all {isSelected
          ? `${item.badgeClass} ring-2 ring-slate-900/10`
          : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'}"
      >
        <Icon class="h-3.5 w-3.5" />
        <span>{item.label}</span>
      </button>
    {/each}
  </div>

  <div
    class="mt-3 flex flex-col items-center gap-3 rounded-xl border border-slate-100 bg-slate-50/80 px-3.5 py-2.5 text-xs sm:flex-row"
  >
    <MascotPip mood="explaining" size="sm" label="Pip explaining a Blockly block" />
    <div>
      <p class="font-medium text-slate-800">{activeItem.role}</p>
      <p class="mt-1 text-slate-600">
        <strong class="font-semibold text-slate-700">Try this:</strong>
        {activeItem.tip}
      </p>
    </div>
  </div>
</div>
