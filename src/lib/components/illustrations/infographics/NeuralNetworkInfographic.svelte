<script lang="ts">
  // Infographic D: Understanding Neural Networks (Large Colourful Annotated Architecture)
</script>

<figure class="rounded-2xl border border-purple-200/80 bg-white p-4 shadow-2xs sm:p-5">
  <div class="mb-3 flex flex-wrap items-center justify-between gap-2">
    <div>
      <span class="text-[11px] font-bold tracking-wider text-purple-600 uppercase">
        Neural Network Infographic
      </span>
      <h3 class="text-sm font-bold text-slate-900 sm:text-base">
        Inside a Neural Network: Inputs, Weights, Bias, Hidden Layers &amp; Output
      </h3>
    </div>
  </div>

  <svg
    viewBox="0 0 800 300"
    class="h-auto w-full rounded-xl border border-slate-100 bg-slate-50/70"
    role="img"
    aria-label="Colourful annotated neural network infographic showing blue input neurons, weighted connection pipes, purple hidden neurons with bias knobs, and a green output neuron producing a prediction"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <!-- Layer Backdrops -->
    <rect
      x="26"
      y="42"
      width="160"
      height="200"
      rx="18"
      fill="#eff6ff"
      stroke="#93c5fd"
      stroke-width="2"
    />
    <text x="106" y="30" text-anchor="middle" fill="#1d4ed8" font-size="12" font-weight="800">
      1. INPUT LAYER
    </text>

    <rect
      x="306"
      y="42"
      width="188"
      height="200"
      rx="18"
      fill="#f5f3ff"
      stroke="#c4b5fd"
      stroke-width="2"
    />
    <text x="400" y="30" text-anchor="middle" fill="#6d28d9" font-size="12" font-weight="800">
      2. HIDDEN LAYER
    </text>

    <rect
      x="614"
      y="42"
      width="160"
      height="200"
      rx="18"
      fill="#ecfdf5"
      stroke="#6ee7b7"
      stroke-width="2"
    />
    <text x="694" y="30" text-anchor="middle" fill="#047857" font-size="12" font-weight="800">
      3. OUTPUT LAYER
    </text>

    <!-- Weighted Connections -->
    <g stroke-linecap="round">
      <line
        x1="134"
        y1="104"
        x2="372"
        y2="88"
        stroke="#2563eb"
        stroke-width="4"
        class="animate-signal-flow"
      />
      <line x1="134" y1="104" x2="372" y2="144" stroke="#94a3b8" stroke-width="2" />
      <line
        x1="134"
        y1="104"
        x2="372"
        y2="200"
        stroke="#ef4444"
        stroke-width="2.5"
        stroke-dasharray="6 4"
      />

      <line x1="134" y1="184" x2="372" y2="88" stroke="#94a3b8" stroke-width="2" />
      <line
        x1="134"
        y1="184"
        x2="372"
        y2="144"
        stroke="#7c3aed"
        stroke-width="4"
        class="animate-signal-flow"
      />
      <line x1="134" y1="184" x2="372" y2="200" stroke="#2563eb" stroke-width="3" />

      <line
        x1="428"
        y1="88"
        x2="662"
        y2="142"
        stroke="#10b981"
        stroke-width="4"
        class="animate-signal-flow"
      />
      <line x1="428" y1="144" x2="662" y2="142" stroke="#7c3aed" stroke-width="3" />
      <line
        x1="428"
        y1="200"
        x2="662"
        y2="142"
        stroke="#ef4444"
        stroke-width="2.2"
        stroke-dasharray="5 4"
      />
    </g>

    <!-- Weight Callout Pill -->
    <rect
      x="198"
      y="132"
      width="96"
      height="36"
      rx="10"
      fill="#ffffff"
      stroke="#1e293b"
      stroke-width="1.8"
    />
    <text x="246" y="147" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="800">
      Weights (w)
    </text>
    <text x="246" y="160" text-anchor="middle" fill="#475569" font-size="8.5">
      Connection strength
    </text>

    <!-- Input Neurons -->
    <circle cx="106" cy="104" r="28" fill="#ffffff" stroke="#2563eb" stroke-width="3" />
    <text x="106" y="102" text-anchor="middle" fill="#1e3a8a" font-size="13" font-weight="900">
      x₁
    </text>
    <text x="106" y="116" text-anchor="middle" fill="#64748b" font-size="8.5" font-weight="700">
      Clue 1
    </text>

    <circle cx="106" cy="184" r="28" fill="#ffffff" stroke="#2563eb" stroke-width="3" />
    <text x="106" y="182" text-anchor="middle" fill="#1e3a8a" font-size="13" font-weight="900">
      x₂
    </text>
    <text x="106" y="196" text-anchor="middle" fill="#64748b" font-size="8.5" font-weight="700">
      Clue 2
    </text>

    <!-- Hidden Neurons (Friendly Characterful Nodes + Bias Badge) -->
    {#each [88, 144, 200] as cy, idx (cy)}
      <circle cx="400" {cy} r="24" fill="#ffffff" stroke="#7c3aed" stroke-width="3" />
      <circle cx="393" cy={cy - 4} r="2.5" fill="#4c1d95" />
      <circle cx="407" cy={cy - 4} r="2.5" fill="#4c1d95" />
      <path
        d="M394 {cy + 6}C397 {cy + 10} 403 {cy + 10} 406 {cy + 6}"
        stroke="#7c3aed"
        stroke-width="2"
        stroke-linecap="round"
      />
      <rect
        x="424"
        y={cy - 10}
        width="32"
        height="18"
        rx="6"
        fill="#ffedd5"
        stroke="#ea580c"
        stroke-width="1.5"
      />
      <text
        x="440"
        y={cy + 2}
        text-anchor="middle"
        fill="#9a3412"
        font-size="8.5"
        font-weight="800"
      >
        +b{idx + 1}
      </text>
    {/each}

    <!-- Output Neuron -->
    <circle cx="694" cy="142" r="34" fill="#10b981" stroke="#1e293b" stroke-width="3" />
    <text x="694" y="138" text-anchor="middle" fill="#ffffff" font-size="15" font-weight="900">
      ŷ
    </text>
    <text x="694" y="155" text-anchor="middle" fill="#ecfdf5" font-size="9" font-weight="700">
      0% – 100%
    </text>

    <!-- Bottom Legend Strip -->
    <rect
      x="26"
      y="256"
      width="748"
      height="32"
      rx="10"
      fill="#ffffff"
      stroke="#e2e8f0"
      stroke-width="1.5"
    />
    <text x="400" y="276" text-anchor="middle" fill="#334155" font-size="10.5" font-weight="700">
      Inputs bring clues • Weights scale each clue • Bias (+b) shifts the threshold • Activation
      bends the curve • Output predicts!
    </text>
  </svg>
</figure>
