<script lang="ts">
  import {
    Play,
    RotateCcw,
    ArrowRight,
    ArrowDown,
    ArrowUp,
    ArrowLeft,
    Sparkles,
    CheckCircle2,
  } from '@lucide/svelte'
  import Button from '$lib/components/ui/Button.svelte'
  import Badge from '$lib/components/ui/Badge.svelte'

  type MoveCmd = 'right' | 'down' | 'up' | 'left'

  interface GridLevel {
    id: number
    label: string
    start: { x: number; y: number }
    goal: { x: number; y: number }
    obstacles: { x: number; y: number }[]
    starterCommands: MoveCmd[]
    introHint: string
  }

  const COLS = 4
  const ROWS = 3

  const LEVELS: GridLevel[] = [
    {
      id: 1,
      label: 'Level 1: First Steps',
      start: { x: 0, y: 0 },
      goal: { x: 3, y: 2 },
      obstacles: [
        { x: 1, y: 0 },
        { x: 2, y: 2 },
      ],
      starterCommands: ['down', 'right', 'right'],
      introHint: 'Add 2 more instructions so Pip reaches the golden star - watch out for the dark wall blocks!',
    },
    {
      id: 2,
      label: 'Level 2: Zig-Zag Maze',
      start: { x: 0, y: 2 },
      goal: { x: 3, y: 0 },
      obstacles: [
        { x: 1, y: 2 },
        { x: 1, y: 1 },
        { x: 2, y: 0 },
      ],
      starterCommands: ['up', 'up'],
      introHint: 'Navigate up and over the maze wall to reach the top-right star!',
    },
    {
      id: 3,
      label: 'Level 3: Canyon Run',
      start: { x: 0, y: 0 },
      goal: { x: 0, y: 2 },
      obstacles: [
        { x: 0, y: 1 },
        { x: 1, y: 1 },
        { x: 2, y: 1 },
      ],
      starterCommands: ['right', 'right', 'right'],
      introHint: 'The direct path down is blocked - detour around the canyon wall!',
    },
  ]

  let levelIndex = $state(0)
  const level = $derived(LEVELS[levelIndex] ?? LEVELS[0]!)

  let commands = $state<MoveCmd[]>([...LEVELS[0]!.starterCommands])
  let botPos = $state({ ...LEVELS[0]!.start })
  let activeStep = $state<number>(-1)
  let status = $state<'idle' | 'running' | 'won' | 'bumped' | 'short'>('idle')
  let feedback = $state<string>(LEVELS[0]!.introHint)
  let solvedLevels = $state<number[]>([])

  const cmdMeta: Record<MoveCmd, { label: string; dx: number; dy: number }> = {
    right: { label: 'Right', dx: 1, dy: 0 },
    down: { label: 'Down', dx: 0, dy: 1 },
    up: { label: 'Up', dx: 0, dy: -1 },
    left: { label: 'Left', dx: -1, dy: 0 },
  }

  function isObstacle(x: number, y: number): boolean {
    return level.obstacles.some((o) => o.x === x && o.y === y)
  }

  function selectLevel(idx: number): void {
    if (status === 'running') return
    levelIndex = idx
    const target = LEVELS[idx] ?? LEVELS[0]!
    commands = [...target.starterCommands]
    botPos = { ...target.start }
    activeStep = -1
    status = 'idle'
    feedback = target.introHint
  }

  function addCommand(cmd: MoveCmd): void {
    if (status === 'running' || commands.length >= 9) return
    commands = [...commands, cmd]
    if (status !== 'idle') {
      botPos = { ...level.start }
      activeStep = -1
      status = 'idle'
    }
  }

  function removeLast(): void {
    if (status === 'running' || commands.length === 0) return
    commands = commands.slice(0, -1)
    botPos = { ...level.start }
    activeStep = -1
    status = 'idle'
  }

  function handleReset(): void {
    commands = [...level.starterCommands]
    botPos = { ...level.start }
    activeStep = -1
    status = 'idle'
    feedback = level.introHint
  }

  async function handleRun(): Promise<void> {
    if (status === 'running' || commands.length === 0) return
    botPos = { ...level.start }
    activeStep = -1
    status = 'running'
    feedback = 'Running your instructions step by step...'

    let cx = level.start.x
    let cy = level.start.y

    for (let i = 0; i < commands.length; i++) {
      activeStep = i
      const move = cmdMeta[commands[i]!]
      const nx = cx + move.dx
      const ny = cy + move.dy

      await new Promise((r) => setTimeout(r, 240))

      if (nx < 0 || nx >= COLS || ny < 0 || ny >= ROWS || isObstacle(nx, ny)) {
        status = 'bumped'
        feedback = `Good try! On step ${i + 1} (${move.label}), Pip bumped into a wall. Try turning a different direction!`
        return
      }

      cx = nx
      cy = ny
      botPos = { x: cx, y: cy }

      if (cx === level.goal.x && cy === level.goal.y) {
        status = 'won'
        if (!solvedLevels.includes(level.id)) {
          solvedLevels = [...solvedLevels, level.id]
        }
        feedback = `Awesome! You guided Pip to the star in ${i + 1} clear steps - that is an algorithm in action!`
        return
      }
    }

    status = 'short'
    feedback = `You are close! Pip stopped at column ${cx + 1}, row ${cy + 1}. Add one or two more steps to reach the star!`
  }
</script>

<div class="rounded-2xl border border-cyan-200/90 bg-white p-5 shadow-2xs sm:p-6">
  <div class="flex flex-wrap items-start justify-between gap-3">
    <div>
      <div class="flex flex-wrap items-center gap-2">
        <Badge variant="info">
          <Sparkles class="h-3 w-3" />
          Interactive Discovery
        </Badge>
        {#if status === 'won'}
          <Badge variant="success">
            <CheckCircle2 class="h-3 w-3" />
            Solved!
          </Badge>
        {/if}
      </div>
      <h3 class="mt-2 text-base font-extrabold text-slate-900 sm:text-lg">
        Can you guide Pip to the star?
      </h3>
      <p class="text-xs text-slate-600">
        Build a sequence of instructions, press Run, and watch Pip execute each step in order.
      </p>
    </div>

    <!-- Progressive Level Selector -->
    <div class="flex flex-wrap items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 p-1">
      {#each LEVELS as lv, idx (lv.id)}
        {@const done = solvedLevels.includes(lv.id)}
        <button
          type="button"
          onclick={() => selectLevel(idx)}
          class="rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-colors {idx ===
          levelIndex
            ? 'bg-slate-900 text-white'
            : done
              ? 'bg-emerald-100 text-emerald-800'
              : 'text-slate-600 hover:bg-white'}"
        >
          Lvl {lv.id}{done ? ' ★' : ''}
        </button>
      {/each}
    </div>
  </div>

  <div class="mt-4 grid grid-cols-1 items-start gap-5 md:grid-cols-12">
    <!-- Interactive 4x3 Grid -->
    <div
      class="grid grid-cols-4 gap-2 rounded-2xl border border-slate-800 bg-slate-950 p-3 shadow-inner md:col-span-6"
      role="img"
      aria-label={`Robot navigation grid (${level.label}): Pip is at column ${botPos.x + 1}, row ${botPos.y + 1}.`}
    >
      {#each Array(ROWS) as _, y (y)}
        {#each Array(COLS) as __, x (x)}
          {@const isBot = botPos.x === x && botPos.y === y}
          {@const isGoal = level.goal.x === x && level.goal.y === y}
          {@const wall = isObstacle(x, y)}
          <div
            class="flex h-14 items-center justify-center rounded-xl border text-xs font-bold transition-all duration-200 {wall
              ? 'border-slate-700 bg-slate-800 text-slate-500'
              : isBot
                ? 'scale-[1.03] border-cyan-400 bg-cyan-500/25 text-white ring-2 ring-cyan-400'
                : isGoal
                  ? 'border-amber-400/80 bg-amber-400/20 text-amber-300'
                  : 'border-slate-800 bg-slate-900/70 text-slate-600'}"
          >
            {#if isBot}
              <span class="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-400 font-extrabold text-slate-950 shadow-xs">
                Pip
              </span>
            {:else if isGoal}
              <span class="rounded-full bg-amber-400 px-2 py-0.5 text-[11px] font-extrabold text-slate-950">
                ★ Goal
              </span>
            {:else if wall}
              <span class="text-[10px] uppercase">Wall</span>
            {:else}
              <span class="h-1.5 w-1.5 rounded-full bg-slate-700"></span>
            {/if}
          </div>
        {/each}
      {/each}
    </div>

    <!-- Command Builder + Controls -->
    <div class="space-y-3.5 md:col-span-6">
      <div>
        <p class="text-xs font-semibold text-slate-700">1. Add Instructions (max 9):</p>
        <div class="mt-2 flex flex-wrap gap-2">
          <button
            type="button"
            onclick={() => addCommand('right')}
            disabled={status === 'running' || commands.length >= 9}
            class="inline-flex items-center gap-1 rounded-xl border border-sky-200 bg-sky-50 px-3 py-1.5 text-xs font-semibold text-sky-800 hover:bg-sky-100 disabled:opacity-40"
          >
            <ArrowRight class="h-3.5 w-3.5" />
            <span>Right</span>
          </button>
          <button
            type="button"
            onclick={() => addCommand('down')}
            disabled={status === 'running' || commands.length >= 9}
            class="inline-flex items-center gap-1 rounded-xl border border-sky-200 bg-sky-50 px-3 py-1.5 text-xs font-semibold text-sky-800 hover:bg-sky-100 disabled:opacity-40"
          >
            <ArrowDown class="h-3.5 w-3.5" />
            <span>Down</span>
          </button>
          <button
            type="button"
            onclick={() => addCommand('up')}
            disabled={status === 'running' || commands.length >= 9}
            class="inline-flex items-center gap-1 rounded-xl border border-sky-200 bg-sky-50 px-3 py-1.5 text-xs font-semibold text-sky-800 hover:bg-sky-100 disabled:opacity-40"
          >
            <ArrowUp class="h-3.5 w-3.5" />
            <span>Up</span>
          </button>
          <button
            type="button"
            onclick={() => addCommand('left')}
            disabled={status === 'running' || commands.length >= 9}
            class="inline-flex items-center gap-1 rounded-xl border border-sky-200 bg-sky-50 px-3 py-1.5 text-xs font-semibold text-sky-800 hover:bg-sky-100 disabled:opacity-40"
          >
            <ArrowLeft class="h-3.5 w-3.5" />
            <span>Left</span>
          </button>
        </div>
      </div>

      <!-- Current Sequence -->
      <div class="rounded-xl border border-slate-200 bg-slate-50 p-3">
        <div class="flex items-center justify-between text-[11px] font-semibold text-slate-500">
          <span>Your Algorithm ({commands.length} steps)</span>
          {#if commands.length > 0}
            <button
              type="button"
              onclick={removeLast}
              disabled={status === 'running'}
              class="text-blue-600 hover:underline disabled:opacity-40"
            >
              Undo last
            </button>
          {/if}
        </div>
        <div class="mt-2 flex flex-wrap gap-1.5">
          {#each commands as cmd, idx (idx)}
            <span
              class="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 font-mono text-xs font-bold transition-colors {activeStep ===
              idx
                ? 'bg-cyan-600 text-white shadow-2xs'
                : 'bg-white text-slate-800 ring-1 ring-slate-200'}"
            >
              {idx + 1}. {cmdMeta[cmd].label}
            </span>
          {/each}
        </div>
      </div>

      <div class="flex flex-wrap items-center gap-2">
        <Button variant="primary" size="sm" onclick={handleRun} disabled={status === 'running'}>
          <Play class="h-3.5 w-3.5" />
          <span>Run Program</span>
        </Button>
        <Button variant="outline" size="sm" onclick={handleReset} disabled={status === 'running'}>
          <RotateCcw class="h-3.5 w-3.5" />
          <span>Reset</span>
        </Button>
        {#if status === 'won' && levelIndex < LEVELS.length - 1}
          <Button variant="secondary" size="sm" onclick={() => selectLevel(levelIndex + 1)}>
            <span>Try Level {levelIndex + 2}</span>
            <ArrowRight class="h-3.5 w-3.5" />
          </Button>
        {/if}
      </div>

      <p
        role="status"
        aria-live="polite"
        class="rounded-xl border px-3.5 py-2.5 text-xs leading-relaxed {status === 'won'
          ? 'border-emerald-200 bg-emerald-50 font-semibold text-emerald-900'
          : status === 'bumped' || status === 'short'
            ? 'border-amber-200 bg-amber-50 text-amber-950'
            : 'border-slate-200 bg-slate-50 text-slate-700'}"
      >
        {feedback}
      </p>
    </div>
  </div>
</div>
