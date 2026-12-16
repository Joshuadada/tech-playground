<script lang="ts">
  // Infographic E: Understanding Model Training (Circular 6-Step Learning Loop)
</script>

<figure class="rounded-2xl border border-orange-200/80 bg-white p-4 shadow-2xs sm:p-5">
  <div class="mb-3 flex flex-wrap items-center justify-between gap-2">
    <div>
      <span class="text-[11px] font-bold tracking-wider text-orange-600 uppercase">
        Training Cycle Infographic
      </span>
      <h3 class="text-sm font-bold text-slate-900 sm:text-base">
        The 6-Step Learning Loop (Repeated Every Epoch)
      </h3>
    </div>
  </div>

  <svg
    viewBox="0 0 800 280"
    class="h-auto w-full rounded-xl border border-slate-100 bg-slate-50/70"
    role="img"
    aria-label="Circular 6-step training loop: 1. Receive Example, 2. Make Prediction, 3. Compare with Answer, 4. Calculate Error, 5. Adjust Weights, 6. Try Again"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <!-- Central Loop Ring -->
    <ellipse
      cx="400"
      cy="140"
      rx="200"
      ry="86"
      stroke="#fdba74"
      stroke-width="3.5"
      stroke-dasharray="8 6"
      class="animate-signal-flow"
    />

    <!-- Center Epoch Core -->
    <circle cx="400" cy="140" r="52" fill="#fff7ed" stroke="#ea580c" stroke-width="3" />
    <text x="400" y="135" text-anchor="middle" fill="#9a3412" font-size="13" font-weight="900">
      1 EPOCH
    </text>
    <text x="400" y="152" text-anchor="middle" fill="#c2410c" font-size="9.5" font-weight="700">
      Repeat to learn!
    </text>

    <!-- Step 1 (Top Left) -->
    <rect
      x="66"
      y="22"
      width="194"
      height="62"
      rx="14"
      fill="#eff6ff"
      stroke="#3b82f6"
      stroke-width="2"
    />
    <circle cx="90" cy="53" r="14" fill="#2563eb" />
    <text x="90" y="57" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="800">
      1
    </text>
    <text x="112" y="48" fill="#1e3a8a" font-size="11" font-weight="800">Receive Example</text>
    <text x="112" y="64" fill="#475569" font-size="9.5">Feed coordinates (x₁, x₂)</text>

    <!-- Step 2 (Top Right) -->
    <rect
      x="540"
      y="22"
      width="194"
      height="62"
      rx="14"
      fill="#f5f3ff"
      stroke="#8b5cf6"
      stroke-width="2"
    />
    <circle cx="564" cy="53" r="14" fill="#7c3aed" />
    <text x="564" y="57" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="800">
      2
    </text>
    <text x="586" y="48" fill="#4c1d95" font-size="11" font-weight="800">Make Prediction</text>
    <text x="586" y="64" fill="#475569" font-size="9.5">Forward pass outputs ŷ</text>

    <!-- Step 3 (Middle Right) -->
    <rect
      x="590"
      y="109"
      width="194"
      height="62"
      rx="14"
      fill="#ecfdf5"
      stroke="#10b981"
      stroke-width="2"
    />
    <circle cx="614" cy="140" r="14" fill="#059669" />
    <text x="614" y="144" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="800">
      3
    </text>
    <text x="636" y="135" fill="#065f46" font-size="11" font-weight="800">Compare Answer</text>
    <text x="636" y="151" fill="#475569" font-size="9.5">Check ŷ vs true label y</text>

    <!-- Step 4 (Bottom Right) -->
    <rect
      x="540"
      y="196"
      width="194"
      height="62"
      rx="14"
      fill="#fef2f2"
      stroke="#ef4444"
      stroke-width="2"
    />
    <circle cx="564" cy="227" r="14" fill="#dc2626" />
    <text x="564" y="231" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="800">
      4
    </text>
    <text x="586" y="222" fill="#991b1b" font-size="11" font-weight="800">Calculate Error</text>
    <text x="586" y="238" fill="#475569" font-size="9.5">Score mistake with Loss</text>

    <!-- Step 5 (Bottom Left) -->
    <rect
      x="66"
      y="196"
      width="194"
      height="62"
      rx="14"
      fill="#fff7ed"
      stroke="#ea580c"
      stroke-width="2"
    />
    <circle cx="90" cy="227" r="14" fill="#ea580c" />
    <text x="90" y="231" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="800">
      5
    </text>
    <text x="112" y="222" fill="#9a3412" font-size="11" font-weight="800">Adjust Weights</text>
    <text x="112" y="238" fill="#475569" font-size="9.5">Backprop + Gradient Descent</text>

    <!-- Step 6 (Middle Left) -->
    <rect
      x="16"
      y="109"
      width="194"
      height="62"
      rx="14"
      fill="#f0f9ff"
      stroke="#0284c7"
      stroke-width="2"
    />
    <circle cx="40" cy="140" r="14" fill="#0284c7" />
    <text x="40" y="144" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="800">
      6
    </text>
    <text x="62" y="135" fill="#075985" font-size="11" font-weight="800">Try Again!</text>
    <text x="62" y="151" fill="#475569" font-size="9.5">Each pass lowers Loss</text>
  </svg>
</figure>
