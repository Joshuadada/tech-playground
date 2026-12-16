<script lang="ts">
  interface Props {
    topic: 'data-1-tables' | 'data-2-charts' | 'data-3-sql'
  }

  const { topic }: Props = $props()
</script>

<figure class="overflow-hidden rounded-2xl border border-sky-200/80 bg-white p-5 shadow-2xs">
  {#if topic === 'data-1-tables'}
    <svg
      viewBox="0 0 720 190"
      class="h-auto w-full"
      role="img"
      aria-label="Diagram illustrating how a structured data table organizes facts into Columns (fields) and Rows (records)"
    >
      <rect width="720" height="190" rx="14" fill="#f8fafc" />
      <text x="24" y="28" fill="#0f172a" font-size="14" font-weight="700">
        Anatomy of a Structured Data Table
      </text>

      <!-- Table visual -->
      <rect x="30" y="48" width="440" height="120" rx="10" fill="#ffffff" stroke="#0284c7" stroke-width="2" />
      <rect x="30" y="48" width="440" height="32" rx="8" fill="#e0f2fe" />
      <text x="64" y="69" fill="#0369a1" font-size="11" font-weight="700">city</text>
      <text x="190" y="69" fill="#0369a1" font-size="11" font-weight="700">country</text>
      <text x="330" y="69" fill="#0369a1" font-size="11" font-weight="700">tech_hub_score</text>

      <!-- Highlighted row -->
      <rect x="34" y="84" width="432" height="28" rx="6" fill="#fef3c7" />
      <text x="64" y="102" fill="#0f172a" font-size="11" font-weight="600">Lagos</text>
      <text x="190" y="102" fill="#0f172a" font-size="11">Nigeria</text>
      <text x="330" y="102" fill="#0f172a" font-size="11" font-weight="700">91</text>

      <text x="64" y="132" fill="#475569" font-size="11">Nairobi</text>
      <text x="190" y="132" fill="#475569" font-size="11">Kenya</text>
      <text x="330" y="132" fill="#475569" font-size="11">88</text>

      <text x="64" y="156" fill="#475569" font-size="11">Kigali</text>
      <text x="190" y="156" fill="#475569" font-size="11">Rwanda</text>
      <text x="330" y="156" fill="#475569" font-size="11">82</text>

      <!-- Callouts -->
      <rect x="496" y="48" width="198" height="52" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5" />
      <text x="510" y="70" fill="#0369a1" font-size="11" font-weight="700">COLUMNS (Attributes)</text>
      <text x="510" y="88" fill="#334155" font-size="10">Consistent type per column</text>

      <rect x="496" y="114" width="198" height="54" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="1.5" />
      <text x="510" y="136" fill="#92400e" font-size="11" font-weight="700">ROW (One Record)</text>
      <text x="510" y="154" fill="#78350f" font-size="10">All facts about one city</text>
    </svg>
  {:else if topic === 'data-2-charts'}
    <svg
      viewBox="0 0 720 190"
      class="h-auto w-full"
      role="img"
      aria-label="Diagram comparing bar chart heights on a zero baseline so values are easy to compare"
    >
      <rect width="720" height="190" rx="14" fill="#f8fafc" />
      <text x="24" y="28" fill="#0f172a" font-size="14" font-weight="700">
        Visual Encoding: Bar Height from Zero Makes Comparisons Instant
      </text>

      <line x1="60" y1="150" x2="660" y2="150" stroke="#94a3b8" stroke-width="2" />
      <text x="48" y="154" text-anchor="end" fill="#64748b" font-size="11" font-weight="700">0</text>

      <rect x="100" y="54" width="90" height="96" rx="8" fill="#0284c7" />
      <text x="145" y="46" text-anchor="middle" fill="#0369a1" font-size="11" font-weight="700">91</text>
      <text x="145" y="168" text-anchor="middle" fill="#334155" font-size="11" font-weight="600">Lagos</text>

      <rect x="240" y="58" width="90" height="92" rx="8" fill="#0ea5e9" />
      <text x="285" y="50" text-anchor="middle" fill="#0369a1" font-size="11" font-weight="700">88</text>
      <text x="285" y="168" text-anchor="middle" fill="#334155" font-size="11" font-weight="600">Nairobi</text>

      <rect x="380" y="64" width="90" height="86" rx="8" fill="#38bdf8" />
      <text x="425" y="56" text-anchor="middle" fill="#0369a1" font-size="11" font-weight="700">82</text>
      <text x="425" y="168" text-anchor="middle" fill="#334155" font-size="11" font-weight="600">Kigali</text>

      <rect x="520" y="72" width="90" height="78" rx="8" fill="#7dd3fc" />
      <text x="565" y="64" text-anchor="middle" fill="#0369a1" font-size="11" font-weight="700">75</text>
      <text x="565" y="168" text-anchor="middle" fill="#334155" font-size="11" font-weight="600">Dakar</text>
    </svg>
  {:else}
    <svg
      viewBox="0 0 720 185"
      class="h-auto w-full"
      role="img"
      aria-label="SQL pipeline diagram showing FROM table, WHERE filter, SELECT columns, ORDER BY sort, and LIMIT top rows"
    >
      <rect width="720" height="185" rx="14" fill="#f8fafc" />
      <text x="24" y="28" fill="#0f172a" font-size="14" font-weight="700">
        How a Database Processes a SQL Query
      </text>

      <rect x="24" y="62" width="122" height="84" rx="12" fill="#e0f2fe" stroke="#0284c7" stroke-width="2" />
      <text x="85" y="92" text-anchor="middle" fill="#0369a1" font-size="12" font-weight="800">FROM</text>
      <text x="85" y="114" text-anchor="middle" fill="#334155" font-size="11">Pick table</text>

      <path d="M150 104 L172 104" stroke="#0284c7" stroke-width="2.5" />

      <rect x="176" y="62" width="126" height="84" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="2" />
      <text x="239" y="92" text-anchor="middle" fill="#92400e" font-size="12" font-weight="800">WHERE</text>
      <text x="239" y="114" text-anchor="middle" fill="#334155" font-size="11">Filter rows</text>

      <path d="M306 104 L328 104" stroke="#0284c7" stroke-width="2.5" />

      <rect x="332" y="62" width="126" height="84" rx="12" fill="#ede9fe" stroke="#7c3aed" stroke-width="2" />
      <text x="395" y="92" text-anchor="middle" fill="#6d28d9" font-size="12" font-weight="800">SELECT</text>
      <text x="395" y="114" text-anchor="middle" fill="#334155" font-size="11">Keep columns</text>

      <path d="M462 104 L484 104" stroke="#0284c7" stroke-width="2.5" />

      <rect x="488" y="62" width="206" height="84" rx="12" fill="#d1fae5" stroke="#059669" stroke-width="2" />
      <text x="591" y="92" text-anchor="middle" fill="#047857" font-size="12" font-weight="800">ORDER BY + LIMIT</text>
      <text x="591" y="114" text-anchor="middle" fill="#334155" font-size="11">Sort &amp; take top N</text>
    </svg>
  {/if}
</figure>
