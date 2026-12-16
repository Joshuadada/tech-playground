<script lang="ts">
  import {
    Play,
    StepForward,
    RotateCcw,
    Code2,
    Terminal,
    Cpu,
    SlidersHorizontal,
    CheckCircle2,
  } from '@lucide/svelte'
  import {
    PROGRAM_PRESETS,
    executeProgram,
    generateJavaScriptCode,
    getPresetById,
    type ProgramPreset,
  } from '../../engines/programming/interpreter'
  import { progressStore } from '../../stores/progress.svelte'
  import Button from '../../components/ui/Button.svelte'
  import Badge from '../../components/ui/Badge.svelte'

  interface Props {
    initialPresetId?: string
    showPresetSelector?: boolean
  }

  const { initialPresetId = 'jollof-algorithm', showPresetSelector = true }: Props = $props()

  let selectedPresetId = $derived(initialPresetId)
  let paramValues = $state<Record<string, number>>({})
  let currentStepIdx = $state(-1)
  let showJsCode = $state(true)

  const activePreset = $derived<ProgramPreset>(getPresetById(selectedPresetId))

  // Initialize default parameter values whenever preset changes
  $effect(() => {
    const defaults: Record<string, number> = {}
    for (const p of activePreset.params) {
      defaults[p.key] = p.defaultValue
    }
    paramValues = defaults
    currentStepIdx = -1
  })

  const instructions = $derived(activePreset.buildInstructions(paramValues))
  const frames = $derived(executeProgram(instructions))
  const jsSource = $derived(generateJavaScriptCode(instructions))

  const activeFrame = $derived(
    currentStepIdx >= 0 && currentStepIdx < frames.length ? frames[currentStepIdx]! : null
  )
  const isFinished = $derived(frames.length > 0 && currentStepIdx >= frames.length - 1)

  function handleStep(): void {
    if (frames.length === 0) return
    if (currentStepIdx < frames.length - 1) {
      currentStepIdx += 1
      if (currentStepIdx === frames.length - 1) {
        progressStore.earnAchievement('code-builder')
      }
    }
  }

  function handleRunAll(): void {
    if (frames.length === 0) return
    currentStepIdx = frames.length - 1
    progressStore.earnAchievement('code-builder')
  }

  function handleReset(): void {
    currentStepIdx = -1
  }

  function handleParamChange(key: string, val: number): void {
    paramValues = { ...paramValues, [key]: val }
    currentStepIdx = -1
  }
</script>

<div class="space-y-5">
  <!-- Preset Selector Strip -->
  {#if showPresetSelector}
    <div class="flex flex-wrap items-center gap-2">
      {#each PROGRAM_PRESETS as preset (preset.id)}
        <button
          type="button"
          onclick={() => (selectedPresetId = preset.id)}
          class="rounded-xl border px-3 py-1.5 text-xs font-semibold transition-all {selectedPresetId ===
          preset.id
            ? 'border-teal-600 bg-teal-600 text-white shadow-2xs'
            : 'border-slate-200 bg-white text-slate-700 hover:border-teal-300 hover:bg-teal-50/50'}"
        >
          {preset.shortTitle}
        </button>
      {/each}
    </div>
  {/if}

  <!-- Interactive Parameter Controls + Execution Toolbar -->
  <div class="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs sm:p-5">
    <div class="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
      <div>
        <div class="flex items-center gap-2">
          <h3 class="text-base font-bold text-slate-900">{activePreset.title}</h3>
          <Badge variant="info">{frames.length} steps</Badge>
        </div>
        <p class="mt-0.5 text-xs text-slate-600">{activePreset.description}</p>
      </div>

      <div class="flex flex-wrap items-center gap-2">
        <Button
          variant="outline"
          size="sm"
          onclick={handleStep}
          disabled={isFinished}
          ariaLabel="Step 1 Line"
        >
          <StepForward class="h-4 w-4 text-teal-600" />
          <span>Step 1 Line</span>
        </Button>

        <Button variant="primary" size="sm" onclick={handleRunAll} ariaLabel="Run All Steps">
          <Play class="h-4 w-4" />
          <span>Run All</span>
        </Button>

        <Button variant="ghost" size="sm" onclick={handleReset} ariaLabel="Reset Execution">
          <RotateCcw class="h-4 w-4" />
          <span>Reset</span>
        </Button>

        <button
          type="button"
          onclick={() => (showJsCode = !showJsCode)}
          class="inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors {showJsCode
            ? 'border-slate-900 bg-slate-900 text-white'
            : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'}"
        >
          <Code2 class="h-3.5 w-3.5" />
          <span>{showJsCode ? 'Hide JS Code' : 'Show JS Code'}</span>
        </button>
      </div>
    </div>

    <!-- Sliders for live experimentation -->
    {#if activePreset.params.length > 0}
      <div
        class="mt-4 grid grid-cols-1 gap-4 border-t border-slate-100 pt-4 sm:grid-cols-2 lg:grid-cols-3"
      >
        {#each activePreset.params as param (param.key)}
          {@const currentVal = paramValues[param.key] ?? param.defaultValue}
          <div class="rounded-xl border border-slate-100 bg-slate-50/70 px-3.5 py-2.5">
            <div class="flex items-center justify-between text-xs">
              <label for={`prog-param-${param.key}`} class="flex items-center gap-1.5 font-semibold text-slate-700">
                <SlidersHorizontal class="h-3.5 w-3.5 text-teal-600" />
                {param.label}
              </label>
              <span class="font-mono font-bold text-teal-700">
                {param.unit === '₦' ? `₦${currentVal}` : `${currentVal}${param.unit ? ` ${param.unit}` : ''}`}
              </span>
            </div>
            <input
              id={`prog-param-${param.key}`}
              type="range"
              min={param.min}
              max={param.max}
              step={param.step}
              value={currentVal}
              oninput={(e) => handleParamChange(param.key, Number(e.currentTarget.value))}
              class="mt-2 w-full accent-teal-600"
            />
          </div>
        {/each}
      </div>
    {/if}
  </div>

  <!-- Live Step Narration Banner -->
  <div
    role="status"
    aria-live="polite"
    class="rounded-2xl border px-4 py-3 text-xs sm:text-sm {activeFrame
      ? 'border-teal-200 bg-teal-50/60 text-teal-950'
      : 'border-slate-200 bg-slate-50 text-slate-600'}"
  >
    {#if activeFrame}
      <div class="flex flex-wrap items-center justify-between gap-2">
        <p>
          <strong class="font-bold text-teal-800">
            Step {currentStepIdx + 1} of {frames.length}:
          </strong>
          {activeFrame.explanation}
        </p>
        {#if isFinished}
          <Badge variant="success">
            <CheckCircle2 class="h-3 w-3" />
            Program Finished
          </Badge>
        {/if}
      </div>
    {:else}
      <p>
        Click <strong>Step 1 Line</strong> to trace each instruction one at a time, or click
        <strong>Run All</strong> to execute the complete program.
      </p>
    {/if}
  </div>

  <!-- Main 3-Column Interactive Workspace: Execution Trace | Memory + Console | Real JS Code -->
  <div class="grid grid-cols-1 gap-5 lg:grid-cols-12">
    <!-- Left: Step-by-Step Visual Execution Trace -->
    <div class="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs lg:col-span-5">
      <div class="mb-3 flex items-center justify-between">
        <h4 class="text-xs font-bold tracking-wide text-slate-500 uppercase">
          Visual Execution Trace
        </h4>
        <span class="text-[11px] font-medium text-slate-400">
          {currentStepIdx + 1} / {frames.length} executed
        </span>
      </div>

      <ol class="max-h-80 space-y-1.5 overflow-y-auto pr-1">
        {#each frames as frame, idx (frame.stepIndex)}
          {@const isActive = idx === currentStepIdx}
          {@const isPast = idx < currentStepIdx}
          <li
            class="rounded-xl border px-3 py-2 font-mono text-xs transition-all {isActive
              ? 'border-teal-500 bg-teal-50 font-semibold text-teal-950 ring-1 ring-teal-300'
              : isPast
                ? 'border-slate-100 bg-slate-50/70 text-slate-500'
                : 'border-slate-100 bg-white text-slate-700'}"
          >
            <div class="flex items-center justify-between gap-2">
              <span class="truncate">{frame.codeLine}</span>
              <span
                class="shrink-0 rounded px-1.5 py-0.5 text-[10px] font-sans font-semibold {isActive
                  ? 'bg-teal-600 text-white'
                  : 'bg-slate-100 text-slate-500'}"
              >
                #{idx + 1}
              </span>
            </div>
          </li>
        {/each}
      </ol>
    </div>

    <!-- Middle: Live Memory Boxes + Output Console -->
    <div class="space-y-4 lg:col-span-4">
      <!-- Memory Inspector -->
      <div class="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs">
        <div class="mb-3 flex items-center gap-2">
          <Cpu class="h-4 w-4 text-teal-600" />
          <h4 class="text-xs font-bold tracking-wide text-slate-500 uppercase">
            Live Memory (Variables)
          </h4>
        </div>

        {#if activeFrame && activeFrame.memory.length > 0}
          <div class="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1">
            {#each activeFrame.memory as entry (entry.name)}
              {@const isChanged = activeFrame.changedVar === entry.name}
              <div
                class="flex items-center justify-between rounded-xl border px-3 py-2 text-xs transition-all {isChanged
                  ? 'border-teal-400 bg-teal-50 shadow-2xs'
                  : 'border-slate-100 bg-slate-50/70'}"
              >
                <div class="min-w-0">
                  <span class="font-mono font-bold text-slate-900">{entry.name}</span>
                  <span
                    class="ml-1.5 rounded bg-slate-200/80 px-1.5 py-0.5 text-[10px] font-semibold text-slate-600 uppercase"
                  >
                    {entry.valueType}
                  </span>
                </div>
                <span class="font-mono font-extrabold text-teal-700">
                  {typeof entry.value === 'string' ? `"${entry.value}"` : String(entry.value)}
                </span>
              </div>
            {/each}
          </div>
        {:else}
          <p class="rounded-xl bg-slate-50 px-3 py-4 text-center text-xs text-slate-500">
            No variables in memory yet. Press <strong>Step 1 Line</strong> to begin.
          </p>
        {/if}
      </div>

      <!-- Output Console -->
      <div class="rounded-2xl border border-slate-800 bg-slate-900 p-4 text-slate-100 shadow-2xs">
        <div class="mb-2.5 flex items-center gap-2 text-xs font-semibold text-slate-400">
          <Terminal class="h-3.5 w-3.5 text-emerald-400" />
          <span>Output Console</span>
        </div>

        {#if activeFrame && activeFrame.output.length > 0}
          <ul class="space-y-1 font-mono text-xs text-emerald-300">
            {#each activeFrame.output as line, i (i)}
              <li class="flex items-start gap-2">
                <span class="select-none text-slate-500">&gt;</span>
                <span>{line}</span>
              </li>
            {/each}
          </ul>
        {:else}
          <p class="font-mono text-xs text-slate-500">// Output will appear here as your program runs</p>
        {/if}
      </div>
    </div>

    <!-- Right: Equivalent Real JavaScript Code -->
    {#if showJsCode}
      <div class="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs lg:col-span-3">
        <div class="mb-3 flex items-center gap-2">
          <Code2 class="h-4 w-4 text-blue-600" />
          <h4 class="text-xs font-bold tracking-wide text-slate-500 uppercase">
            Real JavaScript Code
          </h4>
        </div>
        <p class="mb-2.5 text-[11px] leading-relaxed text-slate-500">
          Every visual step translates directly into standard JavaScript:
        </p>
        <pre
          class="max-h-72 overflow-auto rounded-xl bg-slate-950 p-3 font-mono text-[11px] leading-relaxed text-sky-200"
        ><code>{jsSource}</code></pre>
      </div>
    {/if}
  </div>
</div>
