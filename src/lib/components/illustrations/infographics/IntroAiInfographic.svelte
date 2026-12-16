<script lang="ts">
  // Infographic A: Introduction to Artificial Intelligence (4-Stage Illustrated Sequence)
</script>

<figure class="rounded-2xl border border-blue-200/80 bg-white p-4 shadow-2xs sm:p-5">
  <div class="mb-3 flex flex-wrap items-center justify-between gap-2">
    <div>
      <span class="text-[11px] font-bold tracking-wider text-blue-600 uppercase">
        Educational Infographic
      </span>
      <h3 class="text-sm font-bold text-slate-900 sm:text-base">
        How Does a Computer Learn From Examples?
      </h3>
    </div>
    <span class="rounded-full bg-blue-50 px-2.5 py-0.5 text-[11px] font-semibold text-blue-700">
      Conceptual Illustration
    </span>
  </div>

  <svg
    viewBox="0 0 800 220"
    class="h-auto w-full rounded-xl border border-slate-100 bg-slate-50/70"
    role="img"
    aria-label="Four-stage illustrated infographic: 1. Human gives labelled examples, 2. Computer spots patterns, 3. Model adjusts internal dials, 4. Model predicts on a new example"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <!-- Connecting Arrows -->
    <g stroke="#94a3b8" stroke-width="2.5" stroke-linecap="round">
      <line x1="186" y1="106" x2="212" y2="106" />
      <path d="M206 100L214 106L206 112" />
      <line x1="386" y1="106" x2="412" y2="106" />
      <path d="M406 100L414 106L406 112" />
      <line x1="586" y1="106" x2="612" y2="106" />
      <path d="M606 100L614 106L606 112" />
    </g>

    <!-- STAGE 1: Human Gives Labelled Examples (Blue) -->
    <rect
      x="14"
      y="18"
      width="170"
      height="184"
      rx="16"
      fill="#eff6ff"
      stroke="#93c5fd"
      stroke-width="2"
    />
    <rect x="26" y="28" width="24" height="24" rx="12" fill="#2563eb" />
    <text x="38" y="44" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="800">
      1
    </text>
    <text x="58" y="44" fill="#1e3a8a" font-size="12" font-weight="800">Give Examples</text>
    <!-- Cute Cartoon Flashcards -->
    <rect
      x="34"
      y="64"
      width="56"
      height="66"
      rx="10"
      fill="#ffffff"
      stroke="#1e293b"
      stroke-width="2"
    />
    <circle cx="62" cy="88" r="12" fill="#3b82f6" />
    <rect x="44" y="108" width="36" height="12" rx="6" fill="#dbeafe" />
    <text x="62" y="117" text-anchor="middle" fill="#1d4ed8" font-size="8" font-weight="700">
      Group A
    </text>

    <rect
      x="104"
      y="72"
      width="56"
      height="66"
      rx="10"
      fill="#ffffff"
      stroke="#1e293b"
      stroke-width="2"
    />
    <rect x="120" y="84" width="24" height="24" rx="6" fill="#f97316" />
    <rect x="114" y="116" width="36" height="12" rx="6" fill="#ffedd5" />
    <text x="132" y="125" text-anchor="middle" fill="#c2410c" font-size="8" font-weight="700">
      Group B
    </text>

    <text x="99" y="164" text-anchor="middle" fill="#334155" font-size="10.5" font-weight="600">
      Human shows labelled
    </text>
    <text x="99" y="179" text-anchor="middle" fill="#334155" font-size="10.5" font-weight="600">
      examples (clues + answer)
    </text>

    <!-- STAGE 2: Spot Patterns (Purple) -->
    <rect
      x="214"
      y="18"
      width="170"
      height="184"
      rx="16"
      fill="#f5f3ff"
      stroke="#c4b5fd"
      stroke-width="2"
    />
    <rect x="226" y="28" width="24" height="24" rx="12" fill="#7c3aed" />
    <text x="238" y="44" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="800">
      2
    </text>
    <text x="258" y="44" fill="#4c1d95" font-size="12" font-weight="800">Spot Patterns</text>
    <!-- Pattern Lens -->
    <rect
      x="238"
      y="64"
      width="122"
      height="72"
      rx="12"
      fill="#ffffff"
      stroke="#1e293b"
      stroke-width="2"
    />
    <circle cx="264" cy="92" r="6" fill="#3b82f6" />
    <circle cx="278" cy="112" r="6" fill="#3b82f6" />
    <circle cx="256" cy="116" r="6" fill="#3b82f6" />
    <rect x="318" y="80" width="11" height="11" rx="3" fill="#f97316" />
    <rect x="334" y="96" width="11" height="11" rx="3" fill="#f97316" />
    <rect x="322" y="112" width="11" height="11" rx="3" fill="#f97316" />
    <line
      x1="298"
      y1="68"
      x2="298"
      y2="132"
      stroke="#7c3aed"
      stroke-width="2.5"
      stroke-dasharray="4 4"
    />
    <text x="299" y="164" text-anchor="middle" fill="#334155" font-size="10.5" font-weight="600">
      Computer looks for
    </text>
    <text x="299" y="179" text-anchor="middle" fill="#334155" font-size="10.5" font-weight="600">
      boundaries between groups
    </text>

    <!-- STAGE 3: Learn From Mistakes (Orange) -->
    <rect
      x="414"
      y="18"
      width="170"
      height="184"
      rx="16"
      fill="#fff7ed"
      stroke="#fdba74"
      stroke-width="2"
    />
    <rect x="426" y="28" width="24" height="24" rx="12" fill="#ea580c" />
    <text x="438" y="44" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="800">
      3
    </text>
    <text x="458" y="44" fill="#7c2d12" font-size="12" font-weight="800">Tune Weights</text>
    <!-- Tuning Dials Illustration -->
    <rect
      x="438"
      y="64"
      width="122"
      height="72"
      rx="12"
      fill="#ffffff"
      stroke="#1e293b"
      stroke-width="2"
    />
    <line
      x1="454"
      y1="86"
      x2="544"
      y2="86"
      stroke="#cbd5e1"
      stroke-width="4"
      stroke-linecap="round"
    />
    <circle cx="518" cy="86" r="7" fill="#ea580c" stroke="#1e293b" stroke-width="2" />
    <line
      x1="454"
      y1="112"
      x2="544"
      y2="112"
      stroke="#cbd5e1"
      stroke-width="4"
      stroke-linecap="round"
    />
    <circle cx="480" cy="112" r="7" fill="#7c3aed" stroke="#1e293b" stroke-width="2" />
    <text x="499" y="164" text-anchor="middle" fill="#334155" font-size="10.5" font-weight="600">
      Adjusts internal numbers
    </text>
    <text x="499" y="179" text-anchor="middle" fill="#334155" font-size="10.5" font-weight="600">
      to shrink prediction error
    </text>

    <!-- STAGE 4: Predict on New Item (Green) -->
    <rect
      x="614"
      y="18"
      width="172"
      height="184"
      rx="16"
      fill="#ecfdf5"
      stroke="#6ee7b7"
      stroke-width="2"
    />
    <rect x="626" y="28" width="24" height="24" rx="12" fill="#059669" />
    <text x="638" y="44" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="800">
      4
    </text>
    <text x="658" y="44" fill="#065f46" font-size="12" font-weight="800">Predict New!</text>
    <!-- New Mystery Card -> Checkmark -->
    <rect
      x="636"
      y="66"
      width="54"
      height="68"
      rx="10"
      fill="#ffffff"
      stroke="#1e293b"
      stroke-width="2"
    />
    <text x="663" y="96" text-anchor="middle" fill="#7c3aed" font-size="22" font-weight="900">
      ?
    </text>
    <text x="663" y="120" text-anchor="middle" fill="#64748b" font-size="8.5" font-weight="700">
      New Dot
    </text>
    <path d="M698 100H714" stroke="#059669" stroke-width="2.5" stroke-linecap="round" />
    <circle cx="742" cy="100" r="22" fill="#10b981" stroke="#1e293b" stroke-width="2.2" />
    <path
      d="M733 100L740 107L753 93"
      stroke="#ffffff"
      stroke-width="3.5"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <text x="700" y="164" text-anchor="middle" fill="#334155" font-size="10.5" font-weight="600">
      Makes smart predictions
    </text>
    <text x="700" y="179" text-anchor="middle" fill="#334155" font-size="10.5" font-weight="600">
      on unseen examples
    </text>
  </svg>
</figure>
