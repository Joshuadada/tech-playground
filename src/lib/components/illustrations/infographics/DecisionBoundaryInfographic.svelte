<script lang="ts">
  // Infographic G: Understanding Decision Boundaries (Before Training -> Linear Limit -> Curved Hidden Layer)
</script>

<figure class="rounded-2xl border border-indigo-200/80 bg-white p-4 shadow-2xs sm:p-5">
  <div class="mb-3 flex flex-wrap items-center justify-between gap-2">
    <div>
      <span class="text-[11px] font-bold tracking-wider text-indigo-600 uppercase">
        Decision Boundary Infographic
      </span>
      <h3 class="text-sm font-bold text-slate-900 sm:text-base">
        How Training &amp; Hidden Layers Bend the Decision Boundary
      </h3>
    </div>
  </div>

  <svg
    viewBox="0 0 800 230"
    class="h-auto w-full rounded-xl border border-slate-100 bg-slate-50/70"
    role="img"
    aria-label="Three-panel infographic showing an untrained random boundary with errors, a single straight line failing on XOR, and a trained hidden-layer curved boundary separating all four XOR quadrants"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <!-- Panel 1: Untrained -->
    <rect
      x="16"
      y="16"
      width="238"
      height="198"
      rx="16"
      fill="#ffffff"
      stroke="#fca5a5"
      stroke-width="2"
    />
    <text x="135" y="38" text-anchor="middle" fill="#b91c1c" font-size="11.5" font-weight="800">
      1. Epoch 0 (Random Guess)
    </text>
    <rect
      x="40"
      y="50"
      width="190"
      height="114"
      rx="10"
      fill="#eff6ff"
      stroke="#cbd5e1"
      stroke-width="1.5"
    />
    <polygon points="40,50 155,50 105,164 40,164" fill="#ffedd5" opacity="0.7" />
    <line
      x1="155"
      y1="50"
      x2="105"
      y2="164"
      stroke="#dc2626"
      stroke-width="2.5"
      stroke-dasharray="5 4"
    />
    <!-- Dots -->
    <circle cx="72" cy="76" r="6" fill="#2563eb" />
    <circle cx="192" cy="138" r="6" fill="#2563eb" />
    <circle cx="192" cy="76" r="6" fill="#f97316" />
    <circle cx="72" cy="138" r="6" fill="#f97316" />
    <text x="135" y="186" text-anchor="middle" fill="#991b1b" font-size="10" font-weight="700">
      Wrong line → High Loss (~50%)
    </text>
    <text x="135" y="201" text-anchor="middle" fill="#64748b" font-size="9">
      Random initial weights guess blindly
    </text>

    <!-- Arrow 1 -->
    <path d="M262 115H276" stroke="#94a3b8" stroke-width="2.5" stroke-linecap="round" />

    <!-- Panel 2: Single Neuron (No Hidden Layer) -->
    <rect
      x="281"
      y="16"
      width="238"
      height="198"
      rx="16"
      fill="#ffffff"
      stroke="#fdba74"
      stroke-width="2"
    />
    <text x="400" y="38" text-anchor="middle" fill="#c2410c" font-size="11.5" font-weight="800">
      2. No Hidden Layer (Straight Only)
    </text>
    <rect
      x="305"
      y="50"
      width="190"
      height="114"
      rx="10"
      fill="#eff6ff"
      stroke="#cbd5e1"
      stroke-width="1.5"
    />
    <polygon points="305,50 495,50 495,107 305,107" fill="#ffedd5" opacity="0.7" />
    <line x1="305" y1="107" x2="495" y2="107" stroke="#ea580c" stroke-width="2.5" />
    <circle cx="337" cy="76" r="6" fill="#2563eb" />
    <circle cx="457" cy="138" r="6" fill="#2563eb" />
    <circle cx="457" cy="76" r="6" fill="#f97316" />
    <circle cx="337" cy="138" r="6" fill="#f97316" />
    <text x="400" y="186" text-anchor="middle" fill="#c2410c" font-size="10" font-weight="700">
      Stuck! 1 straight cut cannot solve XOR
    </text>
    <text x="400" y="201" text-anchor="middle" fill="#64748b" font-size="9">
      Opposite corners stay mixed
    </text>

    <!-- Arrow 2 -->
    <path d="M527 115H541" stroke="#10b981" stroke-width="2.5" stroke-linecap="round" />

    <!-- Panel 3: Trained Hidden Layer -->
    <rect
      x="546"
      y="16"
      width="238"
      height="198"
      rx="16"
      fill="#ecfdf5"
      stroke="#10b981"
      stroke-width="2.2"
    />
    <text x="665" y="38" text-anchor="middle" fill="#047857" font-size="11.5" font-weight="800">
      3. Trained Hidden Layer (Curved!)
    </text>
    <rect
      x="570"
      y="50"
      width="190"
      height="114"
      rx="10"
      fill="#ffedd5"
      stroke="#10b981"
      stroke-width="1.8"
    />
    <!-- Diagonal Blue Band Separating XOR Corners -->
    <polygon points="570,50 645,50 760,164 685,164" fill="#dbeafe" />
    <line x1="645" y1="50" x2="760" y2="164" stroke="#059669" stroke-width="2.5" />
    <line x1="570" y1="50" x2="685" y2="164" stroke="#059669" stroke-width="2.5" />
    <circle cx="602" cy="76" r="6" fill="#2563eb" />
    <circle cx="722" cy="138" r="6" fill="#2563eb" />
    <circle cx="722" cy="76" r="6" fill="#f97316" />
    <circle cx="602" cy="138" r="6" fill="#f97316" />
    <text x="665" y="186" text-anchor="middle" fill="#047857" font-size="10" font-weight="800">
      Solved! Low Loss (&gt;95% Accuracy)
    </text>
    <text x="665" y="201" text-anchor="middle" fill="#065f46" font-size="9">
      Hidden neurons combine multiple lines
    </text>
  </svg>
</figure>
