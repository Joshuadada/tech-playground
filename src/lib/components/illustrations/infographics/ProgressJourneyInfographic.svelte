<script lang="ts">
  import { GUIDED_MODULES } from '../../../data/guided-curriculum'
  import type { GuidedModuleId } from '../../../types/navigation'

  interface Props {
    completedIds: string[]
    hasBuiltModel: boolean
    onselectmodule: (id: GuidedModuleId) => void
  }

  const { completedIds, hasBuiltModel, onselectmodule }: Props = $props()

  const stations = [
    { x: 76, y: 120, color: '#2563eb', bg: '#eff6ff', short: 'Intro AI' },
    { x: 198, y: 66, color: '#0284c7', bg: '#f0f9ff', short: 'Datasets' },
    { x: 326, y: 124, color: '#7c3aed', bg: '#f5f3ff', short: 'Neurons' },
    { x: 454, y: 66, color: '#6366f1', bg: '#eef2ff', short: 'Layers' },
    { x: 582, y: 124, color: '#ea580c', bg: '#fff7ed', short: 'Training' },
    { x: 706, y: 72, color: '#059669', bg: '#ecfdf5', short: 'Pipelines' },
  ]

  const nextIndex = $derived(GUIDED_MODULES.findIndex((m) => !completedIds.includes(m.id)))
</script>

<figure class="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs sm:p-5">
  <div class="mb-3 flex flex-wrap items-center justify-between gap-2">
    <div>
      <span class="text-[11px] font-bold tracking-wider text-blue-600 uppercase">
        Visual Learning Map
      </span>
      <h2 class="text-sm font-bold text-slate-900 sm:text-base">
        Your Journey From First Pattern to Full AI Pipeline
      </h2>
    </div>
    <span class="text-[11px] font-medium text-slate-500">
      Click any station to jump straight to that lesson
    </span>
  </div>

  <svg
    viewBox="0 0 800 192"
    class="h-auto w-full rounded-xl border border-slate-100 bg-slate-50/70"
    role="img"
    aria-label="Illustrated 6-station winding map showing completed, next, and upcoming AI Playground lessons"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <!-- Soft Decorative Clouds / Hills -->
    <ellipse cx="140" cy="178" rx="130" ry="22" fill="#e0f2fe" opacity="0.65" />
    <ellipse cx="420" cy="182" rx="160" ry="24" fill="#ede9fe" opacity="0.55" />
    <ellipse cx="680" cy="178" rx="140" ry="22" fill="#dcfce7" opacity="0.65" />

    <!-- Connecting Path Segments -->
    {#each stations.slice(0, -1) as st, idx (idx)}
      {@const nextSt = stations[idx + 1]!}
      {@const segDone = completedIds.includes(GUIDED_MODULES[idx]!.id)}
      <path
        d="M {st.x} {st.y} C {(st.x + nextSt.x) / 2} {st.y}, {(st.x + nextSt.x) /
          2} {nextSt.y}, {nextSt.x} {nextSt.y}"
        stroke={segDone ? '#10b981' : '#cbd5e1'}
        stroke-width={segDone ? '5' : '4'}
        stroke-dasharray={segDone ? undefined : '7 6'}
        stroke-linecap="round"
      />
    {/each}

    <!-- Interactive Lesson Station Nodes -->
    {#each GUIDED_MODULES as mod, idx (mod.id)}
      {@const st = stations[idx]!}
      {@const isDone = completedIds.includes(mod.id)}
      {@const isNext = idx === nextIndex}

      <g
        role="button"
        tabindex="0"
        aria-label={`Open Lesson ${mod.number}: ${mod.title}`}
        onclick={() => onselectmodule(mod.id)}
        onkeydown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            onselectmodule(mod.id)
          }
        }}
        class="cursor-pointer focus:outline-none"
      >
        <!-- Outer Highlight Ring for Next Up -->
        {#if isNext}
          <circle
            cx={st.x}
            cy={st.y}
            r="31"
            fill={st.bg}
            stroke={st.color}
            stroke-width="2"
            stroke-dasharray="4 4"
          />
        {/if}

        <!-- Station Circle -->
        <circle
          cx={st.x}
          cy={st.y}
          r="24"
          fill={isDone ? '#10b981' : isNext ? '#ffffff' : st.bg}
          stroke={isDone ? '#047857' : st.color}
          stroke-width="3"
        />

        {#if isDone}
          <!-- Checkmark -->
          <path
            d="M {st.x - 8} {st.y} L {st.x - 2} {st.y + 6} L {st.x + 9} {st.y - 6}"
            stroke="#ffffff"
            stroke-width="3.2"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        {:else}
          <text
            x={st.x}
            y={st.y + 5}
            text-anchor="middle"
            fill={st.color}
            font-size="14"
            font-weight="900"
          >
            {mod.number}
          </text>
        {/if}

        <!-- Station Label -->
        <text
          x={st.x}
          y={st.y + 42}
          text-anchor="middle"
          fill={isDone ? '#065f46' : '#1e293b'}
          font-size="11"
          font-weight="800"
        >
          {st.short}
        </text>
        <text
          x={st.x}
          y={st.y + 56}
          text-anchor="middle"
          fill={isDone ? '#059669' : isNext ? st.color : '#64748b'}
          font-size="9.5"
          font-weight="700"
        >
          {isDone ? 'Completed' : isNext ? 'Up Next' : 'Open'}
        </text>
      </g>
    {/each}

    <!-- Builder Star Flag at End of Map -->
    <g transform="translate(756, 30)">
      <line x1="8" y1="6" x2="8" y2="54" stroke="#1e293b" stroke-width="3" stroke-linecap="round" />
      <path
        d="M8 8L34 18L8 28Z"
        fill={hasBuiltModel ? '#f97316' : '#cbd5e1'}
        stroke="#1e293b"
        stroke-width="2"
        stroke-linejoin="round"
      />
    </g>
  </svg>
</figure>
