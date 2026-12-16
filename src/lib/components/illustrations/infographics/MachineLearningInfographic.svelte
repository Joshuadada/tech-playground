<script lang="ts">
  // Infographic B: Understanding Machine Learning: Traditional Programming vs. Machine Learning
</script>

<figure class="rounded-2xl border border-purple-200/80 bg-white p-4 shadow-2xs sm:p-5">
  <div class="mb-3 flex flex-wrap items-center justify-between gap-2">
    <div>
      <span class="text-[11px] font-bold tracking-wider text-purple-600 uppercase">
        Visual Comparison Infographic
      </span>
      <h3 class="text-sm font-bold text-slate-900 sm:text-base">
        Traditional Rules vs. Machine Learning (Examples → Learning → Model → Prediction)
      </h3>
    </div>
  </div>

  <svg
    viewBox="0 0 800 250"
    class="h-auto w-full rounded-xl border border-slate-100 bg-slate-50/70"
    role="img"
    aria-label="Infographic comparing Traditional Programming where humans write fixed rules against Machine Learning where examples and labels train a model to make predictions"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <!-- ROW 1: TRADITIONAL PROGRAMMING -->
    <rect
      x="16"
      y="16"
      width="768"
      height="98"
      rx="14"
      fill="#ffffff"
      stroke="#cbd5e1"
      stroke-width="2"
    />
    <text x="34" y="40" fill="#475569" font-size="11.5" font-weight="800">
      TRADITIONAL PROGRAMMING (Human writes every rule by hand)
    </text>

    <rect
      x="34"
      y="52"
      width="136"
      height="46"
      rx="10"
      fill="#eff6ff"
      stroke="#3b82f6"
      stroke-width="2"
    />
    <text x="102" y="72" text-anchor="middle" fill="#1d4ed8" font-size="11" font-weight="800">
      Input Data
    </text>
    <text x="102" y="88" text-anchor="middle" fill="#475569" font-size="9.5">Numbers / Clues</text>

    <text x="190" y="80" text-anchor="middle" fill="#64748b" font-size="18" font-weight="800">
      +
    </text>

    <rect
      x="210"
      y="52"
      width="170"
      height="46"
      rx="10"
      fill="#f1f5f9"
      stroke="#64748b"
      stroke-width="2"
    />
    <text x="295" y="72" text-anchor="middle" fill="#1e293b" font-size="11" font-weight="800">
      Fixed Human Rules
    </text>
    <text x="295" y="88" text-anchor="middle" fill="#475569" font-size="9.5">
      if (x &gt; 5) then A else B
    </text>

    <path d="M394 75H438" stroke="#64748b" stroke-width="2.5" stroke-linecap="round" />
    <path d="M432 69L440 75L432 81" stroke="#64748b" stroke-width="2.5" stroke-linecap="round" />

    <rect
      x="452"
      y="52"
      width="136"
      height="46"
      rx="10"
      fill="#e2e8f0"
      stroke="#475569"
      stroke-width="2"
    />
    <text x="520" y="79" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="800">
      Computer Runs
    </text>

    <path d="M600 75H634" stroke="#64748b" stroke-width="2.5" stroke-linecap="round" />
    <path d="M628 69L636 75L628 81" stroke="#64748b" stroke-width="2.5" stroke-linecap="round" />

    <rect
      x="646"
      y="52"
      width="120"
      height="46"
      rx="10"
      fill="#ecfdf5"
      stroke="#10b981"
      stroke-width="2"
    />
    <text x="706" y="79" text-anchor="middle" fill="#047857" font-size="11" font-weight="800">
      Answers
    </text>

    <!-- ROW 2: MACHINE LEARNING -->
    <rect
      x="16"
      y="130"
      width="768"
      height="104"
      rx="14"
      fill="#f5f3ff"
      stroke="#8b5cf6"
      stroke-width="2.2"
    />
    <text x="34" y="154" fill="#5b21b6" font-size="11.5" font-weight="800">
      MACHINE LEARNING (Computer discovers the pattern from examples)
    </text>

    <rect
      x="34"
      y="168"
      width="144"
      height="48"
      rx="10"
      fill="#dbeafe"
      stroke="#2563eb"
      stroke-width="2"
    />
    <text x="106" y="189" text-anchor="middle" fill="#1e3a8a" font-size="11" font-weight="800">
      1. Examples
    </text>
    <text x="106" y="205" text-anchor="middle" fill="#1e40af" font-size="9.5">
      Features + Labels
    </text>

    <path d="M188 192H214" stroke="#7c3aed" stroke-width="2.5" stroke-linecap="round" />
    <path d="M208 186L216 192L208 198" stroke="#7c3aed" stroke-width="2.5" stroke-linecap="round" />

    <rect
      x="224"
      y="168"
      width="150"
      height="48"
      rx="10"
      fill="#ffedd5"
      stroke="#ea580c"
      stroke-width="2"
    />
    <text x="299" y="189" text-anchor="middle" fill="#9a3412" font-size="11" font-weight="800">
      2. Learning
    </text>
    <text x="299" y="205" text-anchor="middle" fill="#c2410c" font-size="9.5">
      Adjust weights from error
    </text>

    <path d="M384 192H410" stroke="#7c3aed" stroke-width="2.5" stroke-linecap="round" />
    <path d="M404 186L412 192L404 198" stroke="#7c3aed" stroke-width="2.5" stroke-linecap="round" />

    <rect
      x="420"
      y="168"
      width="156"
      height="48"
      rx="10"
      fill="#7c3aed"
      stroke="#1e293b"
      stroke-width="2"
    />
    <text x="498" y="189" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="800">
      3. Trained Model
    </text>
    <text x="498" y="205" text-anchor="middle" fill="#ede9fe" font-size="9.5">
      Learned boundary rules
    </text>

    <path d="M586 192H614" stroke="#059669" stroke-width="2.5" stroke-linecap="round" />
    <path d="M608 186L616 192L608 198" stroke="#059669" stroke-width="2.5" stroke-linecap="round" />

    <rect
      x="624"
      y="168"
      width="142"
      height="48"
      rx="10"
      fill="#10b981"
      stroke="#1e293b"
      stroke-width="2"
    />
    <text x="695" y="189" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="800">
      4. Prediction
    </text>
    <text x="695" y="205" text-anchor="middle" fill="#ecfdf5" font-size="9.5">
      Classify new dots
    </text>
  </svg>
</figure>
