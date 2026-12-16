<script lang="ts">
  // Infographic F: Training vs. Testing (Side-by-Side School Exam Analogy)
</script>

<figure class="rounded-2xl border border-emerald-200/80 bg-white p-4 shadow-2xs sm:p-5">
  <div class="mb-3 flex flex-wrap items-center justify-between gap-2">
    <div>
      <span class="text-[11px] font-bold tracking-wider text-emerald-700 uppercase">
        Data Splitting Infographic
      </span>
      <h3 class="text-sm font-bold text-slate-900 sm:text-base">
        Training vs. Validation vs. Test Data (The Fair Exam Rule)
      </h3>
    </div>
  </div>

  <svg
    viewBox="0 0 800 220"
    class="h-auto w-full rounded-xl border border-slate-100 bg-slate-50/70"
    role="img"
    aria-label="Side-by-side infographic comparing Training data as a 70 percent study guide, Validation data as a 15 percent practice quiz, and Test data as a locked 15 percent unseen final exam"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <!-- 1. TRAINING SET (70%) -->
    <rect
      x="16"
      y="18"
      width="246"
      height="184"
      rx="16"
      fill="#eff6ff"
      stroke="#3b82f6"
      stroke-width="2.2"
    />
    <rect x="30" y="30" width="84" height="22" rx="11" fill="#2563eb" />
    <text x="72" y="45" text-anchor="middle" fill="#ffffff" font-size="10" font-weight="800">
      ~70% TRAIN
    </text>
    <text x="30" y="74" fill="#1e3a8a" font-size="13" font-weight="800">The Study Guide</text>
    <!-- Open Book Cartoon -->
    <rect
      x="86"
      y="88"
      width="44"
      height="40"
      rx="6"
      fill="#ffffff"
      stroke="#1e293b"
      stroke-width="2"
    />
    <rect
      x="130"
      y="88"
      width="44"
      height="40"
      rx="6"
      fill="#ffffff"
      stroke="#1e293b"
      stroke-width="2"
    />
    <line x1="94" y1="100" x2="122" y2="100" stroke="#93c5fd" stroke-width="2.5" />
    <line x1="94" y1="110" x2="120" y2="110" stroke="#93c5fd" stroke-width="2.5" />
    <line x1="138" y1="100" x2="166" y2="100" stroke="#93c5fd" stroke-width="2.5" />
    <line x1="138" y1="110" x2="162" y2="110" stroke="#93c5fd" stroke-width="2.5" />
    <text x="139" y="156" text-anchor="middle" fill="#1e40af" font-size="10.5" font-weight="700">
      Updates weights &amp; biases
    </text>
    <text x="139" y="174" text-anchor="middle" fill="#475569" font-size="9.5">
      Model studies these examples every epoch
    </text>

    <!-- 2. VALIDATION SET (15%) -->
    <rect
      x="277"
      y="18"
      width="246"
      height="184"
      rx="16"
      fill="#f5f3ff"
      stroke="#8b5cf6"
      stroke-width="2.2"
    />
    <rect x="291" y="30" width="106" height="22" rx="11" fill="#7c3aed" />
    <text x="344" y="45" text-anchor="middle" fill="#ffffff" font-size="10" font-weight="800">
      ~15% VALIDATION
    </text>
    <text x="291" y="74" fill="#4c1d95" font-size="13" font-weight="800">The Practice Quiz</text>
    <!-- Clipboard Cartoon -->
    <rect
      x="374"
      y="86"
      width="52"
      height="46"
      rx="8"
      fill="#ffffff"
      stroke="#1e293b"
      stroke-width="2"
    />
    <rect
      x="388"
      y="80"
      width="24"
      height="10"
      rx="4"
      fill="#8b5cf6"
      stroke="#1e293b"
      stroke-width="1.8"
    />
    <path d="M385 104L391 110L401 98" stroke="#10b981" stroke-width="2.5" stroke-linecap="round" />
    <line x1="406" y1="106" x2="418" y2="106" stroke="#cbd5e1" stroke-width="2.5" />
    <line x1="385" y1="120" x2="416" y2="120" stroke="#cbd5e1" stroke-width="2.5" />
    <text x="400" y="156" text-anchor="middle" fill="#5b21b6" font-size="10.5" font-weight="700">
      Checks for overfitting (read-only)
    </text>
    <text x="400" y="174" text-anchor="middle" fill="#475569" font-size="9.5">
      Never changes weights during training
    </text>

    <!-- 3. TEST SET (15%) -->
    <rect
      x="538"
      y="18"
      width="246"
      height="184"
      rx="16"
      fill="#ecfdf5"
      stroke="#10b981"
      stroke-width="2.2"
    />
    <rect x="552" y="30" width="82" height="22" rx="11" fill="#059669" />
    <text x="593" y="45" text-anchor="middle" fill="#ffffff" font-size="10" font-weight="800">
      ~15% TEST
    </text>
    <text x="552" y="74" fill="#065f46" font-size="13" font-weight="800">
      The Unseen Final Exam
    </text>
    <!-- Padlock Cartoon -->
    <path d="M648 102V94C648 86 674 86 674 94V102" stroke="#1e293b" stroke-width="3" />
    <rect
      x="640"
      y="100"
      width="42"
      height="32"
      rx="8"
      fill="#10b981"
      stroke="#1e293b"
      stroke-width="2.2"
    />
    <circle cx="661" cy="114" r="4" fill="#ffffff" />
    <line
      x1="661"
      y1="118"
      x2="661"
      y2="124"
      stroke="#ffffff"
      stroke-width="2.5"
      stroke-linecap="round"
    />
    <text x="661" y="156" text-anchor="middle" fill="#047857" font-size="10.5" font-weight="700">
      Locked away until training ends!
    </text>
    <text x="661" y="174" text-anchor="middle" fill="#475569" font-size="9.5">
      Proves real generalisation on new data
    </text>
  </svg>
</figure>
