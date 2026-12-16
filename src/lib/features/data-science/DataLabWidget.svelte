<script lang="ts">
  import {
    Database,
    Search,
    ArrowUpDown,
    BarChart3,
    Play,
    AlertCircle,
    CheckCircle2,
  } from '@lucide/svelte'
  import {
    SAMPLE_DATASETS,
    computeColumnStats,
    executeSqlQuery,
    getDatasetById,
    type SqlExecutionResponse,
  } from '../../engines/data/sql-engine'
  import { progressStore } from '../../stores/progress.svelte'
  import Button from '../../components/ui/Button.svelte'
  import Badge from '../../components/ui/Badge.svelte'

  interface Props {
    initialMode?: 'table' | 'chart' | 'sql'
  }

  const { initialMode = 'table' }: Props = $props()

  let selectedDatasetId = $state<'african_cities' | 'student_study'>('african_cities')
  let searchFilter = $state('')
  let sortCol = $state<string | null>(null)
  let sortDir = $state<'asc' | 'desc'>('desc')
  let selectedMetricKey = $state<string>('tech_hub_score')
  let sqlText = $state<string>('')
  let sqlResponse = $state<SqlExecutionResponse | null>(null)

  const dataset = $derived(getDatasetById(selectedDatasetId))
  const numericCols = $derived(dataset.columns.filter((c) => c.type === 'number'))
  const labelColKey = $derived(dataset.columns[0]!.key)

  $effect(() => {
    const firstNum = dataset.columns.find((c) => c.type === 'number')
    selectedMetricKey = firstNum ? firstNum.key : dataset.columns[0]!.key
    sortCol = null
    searchFilter = ''
    sqlText = dataset.starterQueries[0]?.sql ?? `SELECT * FROM ${dataset.tableName}`
    sqlResponse = null
  })

  const filteredAndSortedRows = $derived.by(() => {
    const q = searchFilter.trim().toLowerCase()
    let rows = dataset.rows.filter((row) => {
      if (!q) return true
      return Object.values(row).some((val) => String(val).toLowerCase().includes(q))
    })

    if (sortCol) {
      const col = sortCol
      const dir = sortDir === 'asc' ? 1 : -1
      rows = [...rows].sort((a, b) => {
        const av = a[col]!
        const bv = b[col]!
        if (typeof av === 'number' && typeof bv === 'number') return (av - bv) * dir
        return String(av).localeCompare(String(bv)) * dir
      })
    }
    return rows
  })

  const metricStats = $derived(computeColumnStats(filteredAndSortedRows, selectedMetricKey))
  const metricCol = $derived(
    dataset.columns.find((c) => c.key === selectedMetricKey) ?? numericCols[0]
  )
  const maxBarValue = $derived(Math.max(1, metricStats.max))

  function toggleSort(colKey: string): void {
    if (sortCol === colKey) {
      sortDir = sortDir === 'asc' ? 'desc' : 'asc'
    } else {
      sortCol = colKey
      sortDir = 'desc'
    }
    progressStore.earnAchievement('data-detective')
  }

  function handleRunSql(): void {
    const result = executeSqlQuery(sqlText, dataset)
    sqlResponse = result
    if (result.ok) {
      progressStore.earnAchievement('sql-navigator')
    }
  }

  function applyStarterQuery(sql: string): void {
    sqlText = sql
    handleRunSql()
  }
</script>

<div class="space-y-6">
  <!-- Dataset Switcher & Search Bar -->
  <div class="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs sm:p-5">
    <div class="flex flex-col justify-between gap-4 md:flex-row md:items-center">
      <div class="flex flex-wrap items-center gap-2">
        {#each SAMPLE_DATASETS as ds (ds.id)}
          <button
            type="button"
            onclick={() => (selectedDatasetId = ds.id)}
            class="inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all {selectedDatasetId ===
            ds.id
              ? 'border-sky-600 bg-sky-600 text-white shadow-2xs'
              : 'border-slate-200 bg-white text-slate-700 hover:border-sky-300 hover:bg-sky-50/50'}"
          >
            <Database class="h-3.5 w-3.5" />
            <span>{ds.title}</span>
          </button>
        {/each}
      </div>

      <div class="relative w-full md:w-64">
        <Search
          class="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400"
        />
        <label for="data-table-search" class="sr-only">Filter table rows</label>
        <input
          id="data-table-search"
          type="search"
          bind:value={searchFilter}
          placeholder="Filter rows (e.g. Nigeria)..."
          class="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-2 pr-3 pl-9 text-xs text-slate-800 focus:border-sky-500 focus:bg-white focus:outline-none"
        />
      </div>
    </div>

    <p class="mt-2.5 text-xs text-slate-600">{dataset.description}</p>
  </div>

  <!-- Summary Statistics + Live SVG Bar Chart -->
  <div class="grid grid-cols-1 gap-5 lg:grid-cols-12">
    <!-- Summary Stats -->
    <div class="space-y-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs lg:col-span-4">
      <div class="flex items-center justify-between gap-2">
        <h3 class="text-xs font-bold tracking-wide text-slate-500 uppercase">Summary Statistics</h3>
        <Badge variant="info">{filteredAndSortedRows.length} rows</Badge>
      </div>

      <div>
        <label for="metric-select" class="block text-xs font-semibold text-slate-700">
          Numeric Metric
        </label>
        <select
          id="metric-select"
          bind:value={selectedMetricKey}
          onchange={() => progressStore.earnAchievement('data-detective')}
          class="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-800 focus:border-sky-500 focus:bg-white focus:outline-none"
        >
          {#each numericCols as col (col.key)}
            <option value={col.key}>{col.label} ({col.unit ?? 'value'})</option>
          {/each}
        </select>
      </div>

      <div class="grid grid-cols-2 gap-2.5 pt-1">
        <div class="rounded-xl border border-slate-100 bg-slate-50 p-3">
          <p class="text-[10px] font-semibold text-slate-500 uppercase">Mean (Avg)</p>
          <p class="mt-0.5 font-mono text-lg font-extrabold text-sky-700">{metricStats.mean}</p>
        </div>
        <div class="rounded-xl border border-slate-100 bg-slate-50 p-3">
          <p class="text-[10px] font-semibold text-slate-500 uppercase">Count</p>
          <p class="mt-0.5 font-mono text-lg font-extrabold text-slate-900">{metricStats.count}</p>
        </div>
        <div class="rounded-xl border border-slate-100 bg-slate-50 p-3">
          <p class="text-[10px] font-semibold text-slate-500 uppercase">Minimum</p>
          <p class="mt-0.5 font-mono text-lg font-extrabold text-slate-800">{metricStats.min}</p>
        </div>
        <div class="rounded-xl border border-slate-100 bg-slate-50 p-3">
          <p class="text-[10px] font-semibold text-slate-500 uppercase">Maximum</p>
          <p class="mt-0.5 font-mono text-lg font-extrabold text-emerald-700">{metricStats.max}</p>
        </div>
      </div>
    </div>

    <!-- Live Interactive Bar Chart -->
    <div class="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs lg:col-span-8">
      <div class="mb-3 flex items-center justify-between gap-2">
        <div class="flex items-center gap-2">
          <BarChart3 class="h-4 w-4 text-sky-600" />
          <h3 class="text-xs font-bold tracking-wide text-slate-500 uppercase">
            Live Chart: {metricCol?.label ?? selectedMetricKey}
          </h3>
        </div>
        <span class="text-[11px] text-slate-500">Zero-baseline comparison</span>
      </div>

      {#if filteredAndSortedRows.length > 0}
        <div class="space-y-2.5" role="img" aria-label={`Bar chart of ${metricCol?.label ?? selectedMetricKey}`}>
          {#each filteredAndSortedRows as row (String(row[labelColKey]))}
            {@const val = Number(row[selectedMetricKey] ?? 0)}
            {@const pct = Math.max(4, Math.round((val / maxBarValue) * 100))}
            <div class="grid grid-cols-12 items-center gap-2 text-xs">
              <span class="col-span-3 truncate font-semibold text-slate-700 sm:col-span-2">
                {row[labelColKey]}
              </span>
              <div class="col-span-7 h-6 overflow-hidden rounded-lg bg-slate-100 sm:col-span-8">
                <div
                  class="flex h-full items-center rounded-lg bg-sky-600 px-2 text-[11px] font-bold text-white transition-all duration-300"
                  style="width: {pct}%"
                >
                  {#if pct > 22}
                    <span>{val}</span>
                  {/if}
                </div>
              </div>
              <span class="col-span-2 text-right font-mono font-bold text-slate-800">
                {val}{metricCol?.unit ? ` ${metricCol.unit}` : ''}
              </span>
            </div>
          {/each}
        </div>
      {:else}
        <p class="py-8 text-center text-xs text-slate-500">No rows match your current filter.</p>
      {/if}
    </div>
  </div>

  <!-- Accessible Sortable Data Table -->
  <div class="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xs">
    <div class="overflow-x-auto">
      <table class="w-full border-collapse text-left text-xs">
        <caption class="border-b border-slate-100 bg-slate-50/70 px-5 py-3 text-left font-bold text-slate-800">
          Table: <code class="font-mono text-sky-700">{dataset.tableName}</code> (click column headers to sort)
        </caption>
        <thead>
          <tr class="border-b border-slate-200 bg-slate-50 text-slate-600">
            {#each dataset.columns as col (col.key)}
              <th
                scope="col"
                aria-sort={sortCol === col.key
                  ? sortDir === 'asc'
                    ? 'ascending'
                    : 'descending'
                  : 'none'}
                class="px-4 py-3 font-semibold"
              >
                <button
                  type="button"
                  onclick={() => toggleSort(col.key)}
                  class="inline-flex items-center gap-1.5 text-left hover:text-sky-700 focus-visible:underline focus-visible:outline-none"
                >
                  <span>{col.label}</span>
                  <ArrowUpDown class="h-3 w-3 text-slate-400" />
                </button>
              </th>
            {/each}
          </tr>
        </thead>
        <tbody class="divide-y divide-slate-100">
          {#each filteredAndSortedRows as row, idx (idx)}
            <tr class="hover:bg-sky-50/40">
              {#each dataset.columns as col (col.key)}
                <td class="px-4 py-2.5 text-slate-700 {col.type === 'number' ? 'font-mono font-semibold text-slate-900' : ''}">
                  {row[col.key]}
                </td>
              {/each}
            </tr>
          {/each}
        </tbody>
      </table>
    </div>
  </div>

  <!-- Interactive SQL Query Runner -->
  <section
    aria-labelledby="sql-sandbox-heading"
    class="rounded-2xl border {initialMode === 'sql'
      ? 'border-sky-300 ring-1 ring-sky-200'
      : 'border-slate-200'} bg-white p-5 shadow-2xs space-y-4"
  >
    <div class="flex flex-wrap items-center justify-between gap-2">
      <div>
        <h3 id="sql-sandbox-heading" class="text-sm font-bold text-slate-900">
          Interactive SQL Query Runner
        </h3>
        <p class="text-xs text-slate-600">
          Query table <code class="font-mono font-semibold text-sky-700">{dataset.tableName}</code> using
          <code class="font-mono">SELECT</code>, <code class="font-mono">WHERE</code>,
          <code class="font-mono">ORDER BY</code>, and <code class="font-mono">LIMIT</code>.
        </p>
      </div>
      <Button variant="primary" size="sm" onclick={handleRunSql} ariaLabel="Run SQL Query">
        <Play class="h-3.5 w-3.5" />
        <span>Run SQL Query</span>
      </Button>
    </div>

    <!-- Starter Query Chips -->
    <div class="flex flex-wrap items-center gap-2">
      <span class="text-[11px] font-semibold text-slate-500">Try starter queries:</span>
      {#each dataset.starterQueries as starter (starter.label)}
        <button
          type="button"
          onclick={() => applyStarterQuery(starter.sql)}
          class="rounded-full border border-sky-200 bg-sky-50/70 px-3 py-1 text-[11px] font-semibold text-sky-800 transition-colors hover:bg-sky-100"
        >
          {starter.label}
        </button>
      {/each}
    </div>

    <div>
      <label for="sql-editor-input" class="sr-only">SQL query input</label>
      <textarea
        id="sql-editor-input"
        bind:value={sqlText}
        rows="2"
        class="w-full rounded-xl border border-slate-300 bg-slate-950 p-3 font-mono text-xs text-sky-200 focus:border-sky-500 focus:outline-none"
      ></textarea>
    </div>

    {#if sqlResponse}
      {#if sqlResponse.ok}
        <div class="space-y-3" role="status" aria-live="polite">
          <div class="flex items-center gap-2 text-xs font-semibold text-emerald-700">
            <CheckCircle2 class="h-4 w-4" />
            <span>{sqlResponse.summary}</span>
          </div>

          {#if sqlResponse.rows.length > 0}
            <div class="overflow-x-auto rounded-xl border border-emerald-200">
              <table class="w-full border-collapse text-left text-xs">
                <thead class="bg-emerald-50 text-emerald-900">
                  <tr>
                    {#each sqlResponse.columns as col (col)}
                      <th scope="col" class="px-3.5 py-2 font-mono font-bold">{col}</th>
                    {/each}
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-100 bg-white">
                  {#each sqlResponse.rows as r, i (i)}
                    <tr>
                      {#each sqlResponse.columns as col (col)}
                        <td class="px-3.5 py-2 font-mono text-slate-800">{r[col]}</td>
                      {/each}
                    </tr>
                  {/each}
                </tbody>
              </table>
            </div>
          {:else}
            <p class="rounded-xl bg-slate-50 px-4 py-3 text-xs text-slate-600">
              Query succeeded, but 0 rows matched your WHERE condition. Try adjusting your threshold!
            </p>
          {/if}
        </div>
      {:else}
        <div
          role="alert"
          class="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-800"
        >
          <AlertCircle class="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
          <span>{sqlResponse.error}</span>
        </div>
      {/if}
    {/if}
  </section>
</div>
