<script lang="ts">
  import { onDestroy } from 'svelte'
  import { Play, Pause, ChevronLeft, ChevronRight } from '@lucide/svelte'
  import Button from '../../ui/Button.svelte'

  let frame = $state(0)
  let isPlaying = $state(false)
  let timer: ReturnType<typeof setInterval> | null = null

  const frames = [
    {
      title: 'Frame 1: The Model Makes an Initial Guess',
      caption:
        'With random starting weights, the network predicts ŷ = 0.28 for an example whose real label is y = 1.',
    },
    {
      title: 'Frame 2: Compare Guess Against the True Answer',
      caption:
        'The prediction (0.28) is far from the true answer (1.00). The model needs to know how big this mistake is.',
    },
    {
      title: 'Frame 3: Calculate Error (Loss = 1.27)',
      caption:
        'The Binary Cross-Entropy loss function scores the mistake: a big miss produces a high loss.',
    },
    {
      title: 'Frame 4: Backpropagation Nudges Weights Backward',
      caption:
        'Error signals flow backward from output to hidden layers, telling each weight which way to move (w ← w - η · gradient).',
    },
    {
      title: 'Frame 5: Next Pass Predicts Much Closer (ŷ = 0.74!)',
      caption:
        'After updating weights, the next forward pass produces a much better prediction and lower loss. Try live training in Tab 2!',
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
      }, 2400)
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

<div class="rounded-2xl border border-orange-200/80 bg-white p-4 shadow-2xs sm:p-5">
  <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
    <div>
      <span class="text-[11px] font-bold tracking-wider text-orange-600 uppercase">
        Interactive Visual Sequence • How Backpropagation Learns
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
        ariaLabel="Previous backpropagation frame"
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
        ariaLabel="Next backpropagation frame"
      >
        <ChevronRight class="h-4 w-4" />
      </Button>
    </div>
  </div>

  <div class="mt-4">
    <svg
      viewBox="0 0 760 190"
      class="h-auto w-full rounded-xl border border-slate-100 bg-slate-50/70"
      role="img"
      aria-label={current.title}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <!-- Network Nodes -->
      <g
        stroke={frame === 3 ? '#ea580c' : frame === 4 ? '#10b981' : '#94a3b8'}
        stroke-width={frame === 3 ? '3.5' : '2.2'}
      >
        <line x1="120" y1="62" x2="290" y2="62" class={frame === 3 ? 'animate-signal-flow' : ''} />
        <line
          x1="120"
          y1="128"
          x2="290"
          y2="128"
          class={frame === 3 ? 'animate-signal-flow' : ''}
        />
        <line x1="120" y1="62" x2="290" y2="128" />
        <line x1="120" y1="128" x2="290" y2="62" />
        <line x1="330" y1="62" x2="470" y2="95" class={frame === 3 ? 'animate-signal-flow' : ''} />
        <line x1="330" y1="128" x2="470" y2="95" class={frame === 3 ? 'animate-signal-flow' : ''} />
      </g>

      <!-- Backward Error Arrow (Frame 3) -->
      {#if frame === 3}
        <path d="M450 28H150" stroke="#ea580c" stroke-width="3.5" stroke-linecap="round" />
        <path
          d="M162 20L148 28L162 36"
          stroke="#ea580c"
          stroke-width="3.5"
          stroke-linecap="round"
        />
        <rect
          x="242"
          y="14"
          width="144"
          height="24"
          rx="12"
          fill="#fff7ed"
          stroke="#ea580c"
          stroke-width="1.8"
        />
        <text x="314" y="30" text-anchor="middle" fill="#9a3412" font-size="10" font-weight="800">
          ← Updating Weights!
        </text>
      {/if}

      <circle cx="96" cy="62" r="22" fill="#eff6ff" stroke="#2563eb" stroke-width="2.5" />
      <text x="96" y="66" text-anchor="middle" fill="#1e3a8a" font-size="11" font-weight="800">
        x₁
      </text>
      <circle cx="96" cy="128" r="22" fill="#eff6ff" stroke="#2563eb" stroke-width="2.5" />
      <text x="96" y="132" text-anchor="middle" fill="#1e3a8a" font-size="11" font-weight="800">
        x₂
      </text>

      <circle
        cx="310"
        cy="62"
        r="22"
        fill={frame === 3 ? '#fff7ed' : '#f5f3ff'}
        stroke={frame === 3 ? '#ea580c' : '#7c3aed'}
        stroke-width="2.8"
      />
      <text x="310" y="66" text-anchor="middle" fill="#4c1d95" font-size="10.5" font-weight="800">
        h₁
      </text>

      <circle
        cx="310"
        cy="128"
        r="22"
        fill={frame === 3 ? '#fff7ed' : '#f5f3ff'}
        stroke={frame === 3 ? '#ea580c' : '#7c3aed'}
        stroke-width="2.8"
      />
      <text x="310" y="132" text-anchor="middle" fill="#4c1d95" font-size="10.5" font-weight="800">
        h₂
      </text>

      <circle
        cx="496"
        cy="95"
        r="28"
        fill={frame === 4 ? '#10b981' : '#ffffff'}
        stroke={frame === 4 ? '#047857' : '#1e293b'}
        stroke-width="2.8"
      />
      <text
        x="496"
        y="99"
        text-anchor="middle"
        fill={frame === 4 ? '#ffffff' : '#0f172a'}
        font-size="12"
        font-weight="900"
      >
        {frame === 4 ? '0.74' : '0.28'}
      </text>

      <!-- Loss / Comparison Card -->
      <rect
        x="558"
        y="46"
        width="180"
        height="98"
        rx="14"
        fill={frame === 2 ? '#fef2f2' : frame === 4 ? '#ecfdf5' : '#ffffff'}
        stroke={frame === 2 ? '#dc2626' : frame === 4 ? '#10b981' : '#cbd5e1'}
        stroke-width="2.2"
      />
      <text x="648" y="72" text-anchor="middle" fill="#334155" font-size="10.5" font-weight="800">
        {frame === 4 ? 'Improved Prediction!' : 'Target Label: y = 1.00'}
      </text>
      <text
        x="648"
        y="98"
        text-anchor="middle"
        fill={frame === 2 ? '#dc2626' : frame === 4 ? '#047857' : '#ea580c'}
        font-size="14"
        font-weight="900"
      >
        {frame === 0
          ? 'Guess: 0.28'
          : frame === 1
            ? 'Gap: -0.72'
            : frame === 2
              ? 'Loss = 1.27'
              : frame === 3
                ? 'Sending Gradients'
                : 'Loss = 0.30 ↓'}
      </text>
      <text x="648" y="122" text-anchor="middle" fill="#64748b" font-size="9.5" font-weight="600">
        {frame === 4 ? 'Much closer to 1.00!' : 'Lower loss = better fit'}
      </text>
    </svg>
  </div>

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
          aria-label={`Backpropagation frame ${idx + 1}`}
          class="h-2 rounded-full transition-all {idx === frame
            ? 'w-7 bg-orange-600'
            : 'w-2 bg-slate-200 hover:bg-slate-300'}"
        ></button>
      {/each}
    </div>
  </div>
</div>
