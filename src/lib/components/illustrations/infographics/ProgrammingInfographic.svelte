<script lang="ts">
  interface Props {
    topic:
      | 'prog-1-algorithms'
      | 'prog-2-variables'
      | 'prog-3-conditions'
      | 'prog-4-loops'
      | 'prog-5-functions'
      | 'prog-6-problem-solving'
  }

  const { topic }: Props = $props()
</script>

<figure
  class="overflow-hidden rounded-2xl border border-teal-200/80 bg-white p-5 shadow-2xs"
>
  {#if topic === 'prog-1-algorithms'}
    <svg
      viewBox="0 0 720 190"
      class="h-auto w-full"
      role="img"
      aria-label="Diagram showing how a computer executes an algorithm step by step from Input to Step 1, Step 2, Step 3, and Output"
    >
      <rect width="720" height="190" rx="14" fill="#f8fafc" />
      <text x="24" y="30" fill="#0f172a" font-size="14" font-weight="700">
        How a Computer Executes an Algorithm (Top-to-Bottom Sequence)
      </text>

      <!-- Boxes -->
      <rect x="24" y="60" width="120" height="84" rx="12" fill="#e0f2fe" stroke="#0284c7" stroke-width="2" />
      <text x="84" y="92" text-anchor="middle" fill="#0369a1" font-size="12" font-weight="700">INPUT</text>
      <text x="84" y="114" text-anchor="middle" fill="#334155" font-size="11">cupsOfRice = 3</text>

      <path d="M148 102 L182 102" stroke="#0d9488" stroke-width="2.5" stroke-linecap="round" />
      <polygon points="182,97 192,102 182,107" fill="#0d9488" />

      <rect x="196" y="60" width="140" height="84" rx="12" fill="#ccfbf1" stroke="#0d9488" stroke-width="2" />
      <text x="266" y="90" text-anchor="middle" fill="#0f766e" font-size="12" font-weight="700">STEP 1</text>
      <text x="266" y="112" text-anchor="middle" fill="#1e293b" font-size="11">Calculate water</text>
      <text x="266" y="128" text-anchor="middle" fill="#475569" font-size="10">water = cups × 2</text>

      <path d="M340 102 L374 102" stroke="#0d9488" stroke-width="2.5" stroke-linecap="round" />
      <polygon points="374,97 384,102 374,107" fill="#0d9488" />

      <rect x="388" y="60" width="140" height="84" rx="12" fill="#ccfbf1" stroke="#0d9488" stroke-width="2" />
      <text x="458" y="90" text-anchor="middle" fill="#0f766e" font-size="12" font-weight="700">STEP 2</text>
      <text x="458" y="112" text-anchor="middle" fill="#1e293b" font-size="11">Simmer rice</text>
      <text x="458" y="128" text-anchor="middle" fill="#475569" font-size="10">uses water = 6</text>

      <path d="M532 102 L566 102" stroke="#059669" stroke-width="2.5" stroke-linecap="round" />
      <polygon points="566,97 576,102 566,107" fill="#059669" />

      <rect x="580" y="60" width="116" height="84" rx="12" fill="#d1fae5" stroke="#059669" stroke-width="2" />
      <text x="638" y="92" text-anchor="middle" fill="#047857" font-size="12" font-weight="700">OUTPUT</text>
      <text x="638" y="114" text-anchor="middle" fill="#1e293b" font-size="11">Serve result!</text>
    </svg>
  {:else if topic === 'prog-2-variables'}
    <svg
      viewBox="0 0 720 190"
      class="h-auto w-full"
      role="img"
      aria-label="Diagram of three variable memory boxes storing a String, a Number, and a Boolean"
    >
      <rect width="720" height="190" rx="14" fill="#f8fafc" />
      <text x="24" y="30" fill="#0f172a" font-size="14" font-weight="700">
        Variables in Memory: Labelled Boxes with Data Types
      </text>

      <rect x="30" y="54" width="200" height="110" rx="14" fill="#ffffff" stroke="#0284c7" stroke-width="2" />
      <rect x="30" y="54" width="200" height="30" rx="12" fill="#e0f2fe" />
      <text x="46" y="74" fill="#0369a1" font-size="12" font-weight="700">student</text>
      <text x="214" y="74" text-anchor="end" fill="#0369a1" font-size="10" font-weight="600">STRING</text>
      <text x="130" y="128" text-anchor="middle" fill="#0f172a" font-size="20" font-weight="800">"Amara"</text>

      <rect x="260" y="54" width="200" height="110" rx="14" fill="#ffffff" stroke="#0d9488" stroke-width="2" />
      <rect x="260" y="54" width="200" height="30" rx="12" fill="#ccfbf1" />
      <text x="276" y="74" fill="#0f766e" font-size="12" font-weight="700">allowance</text>
      <text x="444" y="74" text-anchor="end" fill="#0f766e" font-size="10" font-weight="600">NUMBER</text>
      <text x="360" y="128" text-anchor="middle" fill="#0f172a" font-size="22" font-weight="800">1500</text>

      <rect x="490" y="54" width="200" height="110" rx="14" fill="#ffffff" stroke="#7c3aed" stroke-width="2" />
      <rect x="490" y="54" width="200" height="30" rx="12" fill="#ede9fe" />
      <text x="506" y="74" fill="#6d28d9" font-size="12" font-weight="700">hasSavings</text>
      <text x="674" y="74" text-anchor="end" fill="#6d28d9" font-size="10" font-weight="600">BOOLEAN</text>
      <text x="590" y="128" text-anchor="middle" fill="#059669" font-size="20" font-weight="800">true</text>
    </svg>
  {:else if topic === 'prog-3-conditions'}
    <svg
      viewBox="0 0 720 200"
      class="h-auto w-full"
      role="img"
      aria-label="Decision diamond flowchart showing if score is at least 70 then Distinction else check next branch"
    >
      <rect width="720" height="200" rx="14" fill="#f8fafc" />
      <text x="24" y="28" fill="#0f172a" font-size="14" font-weight="700">
        Conditional Branching: One Question, Two Mutually Exclusive Paths
      </text>

      <!-- Diamond -->
      <polygon points="220,52 330,104 220,156 110,104" fill="#fef3c7" stroke="#d97706" stroke-width="2.5" />
      <text x="220" y="100" text-anchor="middle" fill="#92400e" font-size="12" font-weight="700">score &gt;= 70?</text>
      <text x="220" y="116" text-anchor="middle" fill="#b45309" font-size="10">Boolean Test</text>

      <!-- True path -->
      <path d="M330 104 L440 72" stroke="#059669" stroke-width="2.5" />
      <text x="376" y="76" fill="#047857" font-size="11" font-weight="700">TRUE</text>
      <rect x="444" y="46" width="235" height="52" rx="12" fill="#d1fae5" stroke="#059669" stroke-width="2" />
      <text x="561" y="70" text-anchor="middle" fill="#065f46" font-size="12" font-weight="700">IF Branch Runs</text>
      <text x="561" y="86" text-anchor="middle" fill="#047857" font-size="11">grade = "A (Distinction)"</text>

      <!-- False path -->
      <path d="M330 104 L440 144" stroke="#64748b" stroke-width="2.5" stroke-dasharray="5 4" />
      <text x="376" y="144" fill="#475569" font-size="11" font-weight="700">FALSE</text>
      <rect x="444" y="118" width="235" height="52" rx="12" fill="#f1f5f9" stroke="#64748b" stroke-width="2" />
      <text x="561" y="142" text-anchor="middle" fill="#334155" font-size="12" font-weight="700">ELSE Branch Runs</text>
      <text x="561" y="158" text-anchor="middle" fill="#475569" font-size="11">Check next range / fallback</text>
    </svg>
  {:else if topic === 'prog-4-loops'}
    <svg
      viewBox="0 0 720 200"
      class="h-auto w-full"
      role="img"
      aria-label="Loop cycle diagram showing Start counter, Check condition, Run body, Update counter, and Exit when false"
    >
      <rect width="720" height="200" rx="14" fill="#f8fafc" />
      <text x="24" y="28" fill="#0f172a" font-size="14" font-weight="700">
        Anatomy of a Loop: Counter, Condition &amp; Accumulator
      </text>

      <rect x="28" y="68" width="128" height="62" rx="12" fill="#e0f2fe" stroke="#0284c7" stroke-width="2" />
      <text x="92" y="95" text-anchor="middle" fill="#0369a1" font-size="11" font-weight="700">1. Start</text>
      <text x="92" y="112" text-anchor="middle" fill="#1e293b" font-size="11">week = 1</text>

      <path d="M158 99 L196 99" stroke="#0d9488" stroke-width="2.5" />

      <rect x="200" y="62" width="144" height="74" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="2" />
      <text x="272" y="92" text-anchor="middle" fill="#92400e" font-size="11" font-weight="700">2. Keep Going?</text>
      <text x="272" y="112" text-anchor="middle" fill="#78350f" font-size="12" font-weight="700">week &lt;= 5</text>

      <path d="M346 99 L386 99" stroke="#059669" stroke-width="2.5" />
      <text x="366" y="91" text-anchor="middle" fill="#047857" font-size="10" font-weight="700">YES</text>

      <rect x="390" y="62" width="160" height="74" rx="12" fill="#ccfbf1" stroke="#0d9488" stroke-width="2" />
      <text x="470" y="90" text-anchor="middle" fill="#0f766e" font-size="11" font-weight="700">3. Loop Body</text>
      <text x="470" y="108" text-anchor="middle" fill="#1e293b" font-size="10">saved = saved + deposit</text>
      <text x="470" y="124" text-anchor="middle" fill="#475569" font-size="10">week = week + 1</text>

      <!-- Loop back arrow -->
      <path d="M470 136 L470 172 L272 172 L272 138" fill="none" stroke="#0d9488" stroke-width="2.5" />
      <text x="371" y="166" text-anchor="middle" fill="#0f766e" font-size="10" font-weight="700">Repeat until condition is false</text>

      <!-- Exit -->
      <path d="M554 99 L594 99" stroke="#64748b" stroke-width="2" stroke-dasharray="4 4" />
      <rect x="598" y="68" width="98" height="62" rx="12" fill="#d1fae5" stroke="#059669" stroke-width="2" />
      <text x="647" y="96" text-anchor="middle" fill="#047857" font-size="11" font-weight="700">4. Exit</text>
      <text x="647" y="112" text-anchor="middle" fill="#1e293b" font-size="10">Done!</text>
    </svg>
  {:else}
    <svg
      viewBox="0 0 720 190"
      class="h-auto w-full"
      role="img"
      aria-label="Diagram of a reusable function taking parameters price and percent, computing inside, and returning a final value"
    >
      <rect width="720" height="190" rx="14" fill="#f8fafc" />
      <text x="24" y="28" fill="#0f172a" font-size="14" font-weight="700">
        Reusable Functions: Parameters In → Logic Inside → Return Value Out
      </text>

      <rect x="34" y="64" width="150" height="74" rx="12" fill="#e0f2fe" stroke="#0284c7" stroke-width="2" />
      <text x="109" y="92" text-anchor="middle" fill="#0369a1" font-size="11" font-weight="700">PARAMETERS (Inputs)</text>
      <text x="109" y="114" text-anchor="middle" fill="#1e293b" font-size="12">price = 2500, pct = 20</text>

      <path d="M188 101 L238 101" stroke="#0d9488" stroke-width="2.5" />

      <rect x="242" y="54" width="236" height="94" rx="16" fill="#ede9fe" stroke="#7c3aed" stroke-width="2.5" />
      <text x="360" y="84" text-anchor="middle" fill="#6d28d9" font-size="13" font-weight="800">applyDiscount(price, pct)</text>
      <text x="360" y="108" text-anchor="middle" fill="#334155" font-size="11">price × (1 − pct / 100)</text>
      <text x="360" y="128" text-anchor="middle" fill="#6d28d9" font-size="10" font-weight="600">Reusable for any item!</text>

      <path d="M482 101 L532 101" stroke="#059669" stroke-width="2.5" />

      <rect x="536" y="64" width="150" height="74" rx="12" fill="#d1fae5" stroke="#059669" stroke-width="2" />
      <text x="611" y="92" text-anchor="middle" fill="#047857" font-size="11" font-weight="700">RETURN VALUE</text>
      <text x="611" y="116" text-anchor="middle" fill="#065f46" font-size="16" font-weight="800">2000</text>
    </svg>
  {/if}
</figure>
