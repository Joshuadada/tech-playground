<script lang="ts">
  // Infographic C: Understanding Datasets: Features, Labels & 4 Pattern Shapes
</script>

<figure class="rounded-2xl border border-blue-200/80 bg-white p-4 shadow-2xs sm:p-5">
  <div class="mb-3 flex flex-wrap items-center justify-between gap-2">
    <div>
      <span class="text-[11px] font-bold tracking-wider text-blue-600 uppercase">
        Dataset Infographic
      </span>
      <h3 class="text-sm font-bold text-slate-900 sm:text-base">
        Anatomy of a Dataset: Features, Labels &amp; The 4 Patterns You Will Explore
      </h3>
    </div>
  </div>

  <svg
    viewBox="0 0 800 230"
    class="h-auto w-full rounded-xl border border-slate-100 bg-slate-50/70"
    role="img"
    aria-label="Infographic explaining a single data point with features x1 and x2 plus a class label, alongside the four benchmark patterns: Linear, XOR, Circle, and Spiral"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <!-- LEFT: Anatomy of One Data Point -->
    <rect
      x="14"
      y="16"
      width="248"
      height="198"
      rx="16"
      fill="#eff6ff"
      stroke="#60a5fa"
      stroke-width="2"
    />
    <text x="30" y="40" fill="#1e3a8a" font-size="12" font-weight="800">
      One Data Point = Clues + Label
    </text>

    <!-- Mini Coordinate Card -->
    <rect
      x="30"
      y="54"
      width="216"
      height="96"
      rx="12"
      fill="#ffffff"
      stroke="#1e293b"
      stroke-width="2"
    />
    <line x1="50" y1="132" x2="226" y2="132" stroke="#94a3b8" stroke-width="1.8" />
    <line x1="68" y1="68" x2="68" y2="142" stroke="#94a3b8" stroke-width="1.8" />
    <text x="218" y="126" fill="#2563eb" font-size="9.5" font-weight="800">x₁</text>
    <text x="74" y="76" fill="#2563eb" font-size="9.5" font-weight="800">x₂</text>
    <!-- Highlighted Dot -->
    <circle cx="152" cy="94" r="9" fill="#f97316" stroke="#1e293b" stroke-width="2" />
    <line
      x1="152"
      y1="103"
      x2="152"
      y2="132"
      stroke="#2563eb"
      stroke-width="1.5"
      stroke-dasharray="3 3"
    />
    <line
      x1="68"
      y1="94"
      x2="143"
      y2="94"
      stroke="#2563eb"
      stroke-width="1.5"
      stroke-dasharray="3 3"
    />
    <rect
      x="166"
      y="76"
      width="70"
      height="24"
      rx="6"
      fill="#ffedd5"
      stroke="#ea580c"
      stroke-width="1.5"
    />
    <text x="201" y="92" text-anchor="middle" fill="#9a3412" font-size="9" font-weight="800">
      Label: Class 1
    </text>

    <text x="30" y="172" fill="#1e40af" font-size="10" font-weight="700">
      • Features (x₁, x₂): Where the dot sits
    </text>
    <text x="30" y="190" fill="#9a3412" font-size="10" font-weight="700">
      • Label (0 or 1): Which group it belongs to
    </text>

    <!-- RIGHT: 4 Pattern Thumbnails -->
    <text x="282" y="36" fill="#0f172a" font-size="12" font-weight="800">
      The 4 Patterns Inside AI Playground
    </text>

    <!-- 1. Linear -->
    <rect
      x="282"
      y="48"
      width="116"
      height="166"
      rx="14"
      fill="#ffffff"
      stroke="#cbd5e1"
      stroke-width="2"
    />
    <text x="340" y="70" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="800">
      Linear
    </text>
    <circle cx="308" cy="134" r="5" fill="#2563eb" />
    <circle cx="322" cy="144" r="5" fill="#2563eb" />
    <circle cx="306" cy="150" r="5" fill="#2563eb" />
    <circle cx="362" cy="96" r="5" fill="#f97316" />
    <circle cx="374" cy="108" r="5" fill="#f97316" />
    <circle cx="354" cy="108" r="5" fill="#f97316" />
    <line
      x1="296"
      y1="90"
      x2="384"
      y2="156"
      stroke="#10b981"
      stroke-width="2.2"
      stroke-dasharray="4 3"
    />
    <text x="340" y="182" text-anchor="middle" fill="#059669" font-size="9.5" font-weight="700">
      1 straight line
    </text>
    <text x="340" y="196" text-anchor="middle" fill="#64748b" font-size="9">Beginner</text>

    <!-- 2. XOR -->
    <rect
      x="410"
      y="48"
      width="116"
      height="166"
      rx="14"
      fill="#ffffff"
      stroke="#cbd5e1"
      stroke-width="2"
    />
    <text x="468" y="70" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="800">
      XOR
    </text>
    <circle cx="436" cy="100" r="5" fill="#2563eb" />
    <circle cx="446" cy="108" r="5" fill="#2563eb" />
    <circle cx="494" cy="144" r="5" fill="#2563eb" />
    <circle cx="502" cy="136" r="5" fill="#2563eb" />
    <circle cx="496" cy="100" r="5" fill="#f97316" />
    <circle cx="488" cy="108" r="5" fill="#f97316" />
    <circle cx="438" cy="144" r="5" fill="#f97316" />
    <circle cx="448" cy="136" r="5" fill="#f97316" />
    <text x="468" y="182" text-anchor="middle" fill="#7c3aed" font-size="9.5" font-weight="700">
      Opposite corners!
    </text>
    <text x="468" y="196" text-anchor="middle" fill="#64748b" font-size="9">
      Needs hidden layer
    </text>

    <!-- 3. Circle -->
    <rect
      x="538"
      y="48"
      width="116"
      height="166"
      rx="14"
      fill="#ffffff"
      stroke="#cbd5e1"
      stroke-width="2"
    />
    <text x="596" y="70" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="800">
      Circle
    </text>
    <circle cx="596" cy="122" r="28" stroke="#f97316" stroke-width="3" stroke-dasharray="5 5" />
    <circle cx="596" cy="122" r="10" fill="#2563eb" opacity="0.85" />
    <circle cx="596" cy="122" r="19" stroke="#10b981" stroke-width="2" stroke-dasharray="3 3" />
    <text x="596" y="182" text-anchor="middle" fill="#7c3aed" font-size="9.5" font-weight="700">
      Ring around core
    </text>
    <text x="596" y="196" text-anchor="middle" fill="#64748b" font-size="9">Closed curve</text>

    <!-- 4. Spiral -->
    <rect
      x="666"
      y="48"
      width="118"
      height="166"
      rx="14"
      fill="#ffffff"
      stroke="#cbd5e1"
      stroke-width="2"
    />
    <text x="725" y="70" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="800">
      Two Spirals
    </text>
    <path
      d="M725 122 C733 114 745 122 738 134 C730 148 708 144 704 126 C700 104 724 90 746 102"
      stroke="#2563eb"
      stroke-width="3.2"
      stroke-linecap="round"
    />
    <path
      d="M725 122 C717 130 705 122 712 110 C720 96 742 100 746 118 C750 140 726 154 704 142"
      stroke="#f97316"
      stroke-width="3.2"
      stroke-linecap="round"
    />
    <text x="725" y="182" text-anchor="middle" fill="#ea580c" font-size="9.5" font-weight="700">
      Twisting arms
    </text>
    <text x="725" y="196" text-anchor="middle" fill="#64748b" font-size="9">Deep challenge</text>
  </svg>
</figure>
