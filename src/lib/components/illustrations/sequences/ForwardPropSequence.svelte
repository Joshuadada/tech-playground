<script lang="ts">
  import { onDestroy } from 'svelte'
  import { Play, Pause, ChevronLeft, ChevronRight } from '@lucide/svelte'
  import Button from '../../ui/Button.svelte'

  let frame = $state(0)
  let isPlaying = $state(false)
  let timer: ReturnType<typeof setInterval> | null = null

  const frames = [
    {
      title: 'Frame 1: Clues Enter the Network',
      caption:
        'A data point arrives with two numerical clues: x₁ = 1.0 and x₂ = 0.5. Nothing has been calculated yet.',
      badge: 'Inputs Ready',
    },
    {
      title: 'Frame 2: Input Neurons Light Up',
      caption:
        'The blue Input Layer holds x₁ and x₂ and sends them forward along the weighted connection pipes.',
      badge: 'Input Layer Active',
    },
    {
      title: 'Frame 3: Hidden Neurons Combine Signals',
      caption:
        'Each purple hidden neuron multiplies every clue by its weight, adds its bias (+b), and applies ReLU or Sigmoid.',
      badge: 'Hidden Layer Computing',
    },
    {
      title: 'Frame 4: Output Neuron Produces a Probability',
      caption:
        'The green output neuron combines the hidden signals and squashes the final score into a probability between 0% and 100%.',
      badge: 'Output Layer Deciding',
    },
    {
      title: 'Frame 5: Prediction Revealed!',
      caption:
        'The network predicts ŷ = 0.78 (78% confidence → Class 1). Try stepping through real live numbers in Tab 2!',
      badge: 'Prediction Complete',
    },
  ]

  const current = $derived(frames[frame] ?? frames[0]!)

  function togglePlay() {
    if (isPlaying) {
      stopPlay()
    } else {
      isPlaying = true
      timer = setInterval(() => {
        frame = (frame + 1) % frames.length
      }, 2200)
    }
  }

  function stopPlay() {
    isPlaying = false
    if (timer) {
      clearInterval(timer)
      timer = null
    }
  }

  onDestroy(stopPlay)
</script>

<div class="rounded-2xl border border-blue-200/80 bg-white p-4 shadow-2xs sm:p-5">
  <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
    <div>
      <span class="text-[11px] font-bold tracking-wider text-blue-600 uppercase">
        Interactive Visual Sequence • Conceptual Walkthrough
      </span>
      <h3 class="text-sm font-bold text-slate-900 sm:text-base">{current.title}</h3>
    </div>

    <div class="flex items-center gap-1.5">
      <Button
        variant="outline"
        size="sm"
        onclick={() => {
          stopPlay()
          frame = (frame - 1 + frames.length) % frames.length
        }}
        ariaLabel="Previous frame"
      >
        <ChevronLeft class="h-4 w-4" />
      </Button>
      <Button variant="primary" size="sm" onclick={togglePlay}>
        {#if isPlaying}
          <Pause class="h-3.5 w-3.5" />
          <span>Pause</span>
        {:else}
          <Play class="h-3.5 w-3.5" />
          <span>Play Story</span>
        {/if}
      </Button>
      <Button
        variant="outline"
        size="sm"
        onclick={() => {
          stopPlay()
          frame = (frame + 1) % frames.length
        }}
        ariaLabel="Next frame"
      >
        <ChevronRight class="h-4 w-4" />
      </Button>
    </div>
  </div>

  <!-- Animated 5-Frame Visual Diagram -->
  <div class="mt-4">
    <svg
      viewBox="0 0 760 190"
      class="h-auto w-full rounded-xl border border-slate-100 bg-slate-50/70"
      role="img"
      aria-label={current.title}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <!-- Incoming Data Pill (Frame 0+) -->
      <rect
        x="18"
        y="66"
        width="102"
        height="58"
        rx="12"
        fill={frame === 0 ? '#dbeafe' : '#ffffff'}
        stroke={frame === 0 ? '#2563eb' : '#cbd5e1'}
        stroke-width={frame === 0 ? '3' : '2'}
      />
      <text x="69" y="90" text-anchor="middle" fill="#1e3a8a" font-size="11" font-weight="800">
        x₁ = 1.0
      </text>
      <text x="69" y="108" text-anchor="middle" fill="#1e3a8a" font-size="11" font-weight="800">
        x₂ = 0.5
      </text>

      <!-- Connections Input -> Hidden -->
      <g stroke={frame >= 2 ? '#3b82f6' : '#cbd5e1'} stroke-width={frame === 2 ? '3.5' : '2'}>
        <line x1="214" y1="62" x2="366" y2="48" class={frame === 2 ? 'animate-signal-flow' : ''} />
        <line x1="214" y1="62" x2="366" y2="96" class={frame === 2 ? 'animate-signal-flow' : ''} />
        <line x1="214" y1="62" x2="366" y2="144" />
        <line x1="214" y1="128" x2="366" y2="48" />
        <line x1="214" y1="128" x2="366" y2="96" class={frame === 2 ? 'animate-signal-flow' : ''} />
        <line
          x1="214"
          y1="128"
          x2="366"
          y2="144"
          class={frame === 2 ? 'animate-signal-flow' : ''}
        />
      </g>

      <!-- Connections Hidden -> Output -->
      <g stroke={frame >= 3 ? '#7c3aed' : '#cbd5e1'} stroke-width={frame === 3 ? '3.5' : '2'}>
        <line x1="414" y1="48" x2="546" y2="95" class={frame === 3 ? 'animate-signal-flow' : ''} />
        <line x1="414" y1="96" x2="546" y2="95" class={frame === 3 ? 'animate-signal-flow' : ''} />
        <line x1="414" y1="144" x2="546" y2="95" class={frame === 3 ? 'animate-signal-flow' : ''} />
      </g>

      <!-- Input Nodes (Frame 1+) -->
      <circle
        cx="190"
        cy="62"
        r="24"
        fill={frame >= 1 ? '#3b82f6' : '#ffffff'}
        stroke="#1e293b"
        stroke-width="2.5"
      />
      <text
        x="190"
        y="66"
        text-anchor="middle"
        fill={frame >= 1 ? '#ffffff' : '#1e3a8a'}
        font-size="11"
        font-weight="800"
      >
        x₁
      </text>

      <circle
        cx="190"
        cy="128"
        r="24"
        fill={frame >= 1 ? '#3b82f6' : '#ffffff'}
        stroke="#1e293b"
        stroke-width="2.5"
      />
      <text
        x="190"
        y="132"
        text-anchor="middle"
        fill={frame >= 1 ? '#ffffff' : '#1e3a8a'}
        font-size="11"
        font-weight="800"
      >
        x₂
      </text>

      <!-- Hidden Nodes (Frame 2+) -->
      {#each [48, 96, 144] as cy, idx (cy)}
        <circle
          cx="390"
          {cy}
          r="21"
          fill={frame >= 2 ? '#7c3aed' : '#ffffff'}
          stroke="#1e293b"
          stroke-width="2.5"
        />
        <text
          x="390"
          y={cy + 4}
          text-anchor="middle"
          fill={frame >= 2 ? '#ffffff' : '#4c1d95'}
          font-size="10.5"
          font-weight="800"
        >
          h{idx + 1}
        </text>
      {/each}

      <!-- Output Node (Frame 3+) -->
      <circle
        cx="574"
        cy="95"
        r="28"
        fill={frame >= 3 ? '#10b981' : '#ffffff'}
        stroke="#1e293b"
        stroke-width="2.8"
      />
      <text
        x="574"
        y="99"
        text-anchor="middle"
        fill={frame >= 3 ? '#ffffff' : '#065f46'}
        font-size="13"
        font-weight="900"
      >
        ŷ
      </text>

      <!-- Result Badge (Frame 4) -->
      <rect
        x="632"
        y="64"
        width="110"
        height="62"
        rx="14"
        fill={frame === 4 ? '#ecfdf5' : '#f8fafc'}
        stroke={frame === 4 ? '#10b981' : '#cbd5e1'}
        stroke-width={frame === 4 ? '2.8' : '1.5'}
      />
      <text
        x="687"
        y="91"
        text-anchor="middle"
        fill={frame === 4 ? '#047857' : '#94a3b8'}
        font-size="13"
        font-weight="900"
      >
        {frame === 4 ? '78% Yes!' : 'Waiting...'}
      </text>
      <text
        x="687"
        y="110"
        text-anchor="middle"
        fill={frame === 4 ? '#065f46' : '#94a3b8'}
        font-size="9.5"
        font-weight="700"
      >
        {frame === 4 ? 'Class 1' : 'Step forward'}
      </text>
    </svg>
  </div>

  <!-- Caption & Progress Pills -->
  <div class="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
    <p class="text-xs leading-relaxed text-slate-700 sm:text-sm">{current.caption}</p>
    <div class="flex shrink-0 items-center gap-1.5">
      {#each frames as _, idx (idx)}
        <button
          type="button"
          onclick={() => {
            stopPlay()
            frame = idx
          }}
          aria-label={`Forward propagation frame ${idx + 1}`}
          class="h-2 rounded-full transition-all {idx === frame
            ? 'w-7 bg-blue-600'
            : 'w-2 bg-slate-200 hover:bg-slate-300'}"
        ></button>
      {/each}
    </div>
  </div>
</div>
