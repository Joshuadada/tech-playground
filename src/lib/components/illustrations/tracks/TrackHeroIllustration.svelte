<script lang="ts">
  import type { ActiveDomainId } from '$lib/types/domain'

  interface Props {
    domainId: ActiveDomainId
    size?: 'card' | 'hero'
    class?: string
  }

  const { domainId, size = 'card', class: className = '' }: Props = $props()

  const heightClass = $derived(size === 'hero' ? 'h-48 sm:h-56 w-full' : 'h-32 w-full')
</script>

{#if domainId === 'programming'}
  <!-- Programming: Electric Blue & Cyan - Visual Algorithm Grid + Variable Boxes + Code Blocks -->
  <svg
    viewBox="0 0 420 210"
    class="select-none {heightClass} {className}"
    role="img"
    aria-label="Original illustration of Programming Foundations showing visual instruction blocks, a variable box, and a glowing code path"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <defs>
      <linearGradient id="prog-bg" x1="0" y1="0" x2="420" y2="210" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#0f172a" />
        <stop offset="100%" stop-color="#0369a1" />
      </linearGradient>
    </defs>
    <rect width="420" height="210" rx="18" fill="url(#prog-bg)" />
    <!-- Subtle grid dots -->
    <circle cx="36" cy="34" r="2" fill="#38bdf8" opacity="0.35" />
    <circle cx="384" cy="34" r="2" fill="#38bdf8" opacity="0.35" />
    <circle cx="384" cy="176" r="2" fill="#22d3ee" opacity="0.35" />

    <!-- Left: Visual Instruction Stack -->
    <rect x="28" y="34" width="146" height="34" rx="10" fill="#0ea5e9" />
    <circle cx="44" cy="51" r="5" fill="#e0f2fe" />
    <rect x="56" y="46" width="96" height="10" rx="5" fill="#ffffff" opacity="0.92" />

    <rect x="28" y="76" width="166" height="34" rx="10" fill="#06b6d4" />
    <circle cx="44" cy="93" r="5" fill="#cffafe" />
    <rect x="56" y="88" width="118" height="10" rx="5" fill="#ffffff" opacity="0.92" />

    <rect x="44" y="118" width="150" height="34" rx="10" fill="#2563eb" stroke="#93c5fd" stroke-width="1.5" />
    <circle cx="60" cy="135" r="5" fill="#bfdbfe" />
    <rect x="72" y="130" width="102" height="10" rx="5" fill="#ffffff" opacity="0.92" />

    <!-- Connecting flow arrow -->
    <path
      d="M198 93 C224 93, 224 105, 248 105"
      stroke="#38bdf8"
      stroke-width="3"
      stroke-linecap="round"
      class="animate-signal-flow"
    />
    <polygon points="246,99 258,105 246,111" fill="#38bdf8" />

    <!-- Right: Live Variable Memory + Execution Node -->
    <rect x="262" y="32" width="130" height="62" rx="14" fill="#1e293b" stroke="#38bdf8" stroke-width="2" />
    <rect x="274" y="44" width="54" height="12" rx="6" fill="#0284c7" />
    <rect x="336" y="44" width="44" height="12" rx="6" fill="#10b981" />
    <rect x="274" y="66" width="106" height="16" rx="8" fill="#0f172a" />
    <circle cx="288" cy="74" r="4" fill="#22d3ee" />
    <rect x="300" y="70" width="64" height="8" rx="4" fill="#e0f2fe" />

    <!-- Robot Grid Output -->
    <rect x="262" y="108" width="130" height="68" rx="14" fill="#0f172a" stroke="#22d3ee" stroke-width="1.8" />
    <rect x="276" y="122" width="26" height="26" rx="6" fill="#1e293b" stroke="#334155" />
    <rect x="314" y="122" width="26" height="26" rx="6" fill="#0284c7" stroke="#38bdf8" />
    <rect x="352" y="122" width="26" height="26" rx="6" fill="#10b981" stroke="#6ee7b7" />
    <circle cx="327" cy="135" r="7" fill="#ffffff" />
    <circle cx="325" cy="134" r="1.8" fill="#0f172a" />
    <circle cx="329" cy="134" r="1.8" fill="#0f172a" />
    <path d="M360 135 L365 140 L372 130" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
    <rect x="276" y="156" width="102" height="8" rx="4" fill="#1e293b" />
    <rect x="276" y="156" width="68" height="8" rx="4" fill="#22d3ee" />
  </svg>
{:else if domainId === 'ai-ml'}
  <!-- AI & ML: Violet & Indigo - Glowing Multi-Layer Neural Network + Curved Decision Boundary -->
  <svg
    viewBox="0 0 420 210"
    class="select-none {heightClass} {className}"
    role="img"
    aria-label="Original illustration of Artificial Intelligence and Machine Learning showing a multi-layer neural network and curved decision boundary"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <defs>
      <linearGradient id="ai-bg" x1="0" y1="0" x2="420" y2="210" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#1e1b4b" />
        <stop offset="100%" stop-color="#6d28d9" />
      </linearGradient>
    </defs>
    <rect width="420" height="210" rx="18" fill="url(#ai-bg)" />

    <!-- Neural Network Synapses -->
    <g stroke="#c4b5fd" stroke-width="2" opacity="0.7" class="animate-signal-flow">
      <line x1="68" y1="68" x2="152" y2="48" />
      <line x1="68" y1="68" x2="152" y2="105" />
      <line x1="68" y1="68" x2="152" y2="162" />
      <line x1="68" y1="142" x2="152" y2="48" />
      <line x1="68" y1="142" x2="152" y2="105" />
      <line x1="68" y1="142" x2="152" y2="162" />
      <line x1="152" y1="48" x2="232" y2="105" />
      <line x1="152" y1="105" x2="232" y2="105" />
      <line x1="152" y1="162" x2="232" y2="105" />
    </g>

    <!-- Input Nodes (Blue) -->
    <circle cx="68" cy="68" r="15" fill="#3b82f6" stroke="#ffffff" stroke-width="2.5" />
    <circle cx="68" cy="142" r="15" fill="#3b82f6" stroke="#ffffff" stroke-width="2.5" />

    <!-- Hidden Layer Nodes (Violet) -->
    <circle cx="152" cy="48" r="14" fill="#a855f7" stroke="#f3e8ff" stroke-width="2.5" />
    <circle cx="152" cy="105" r="14" fill="#a855f7" stroke="#f3e8ff" stroke-width="2.5" />
    <circle cx="152" cy="162" r="14" fill="#a855f7" stroke="#f3e8ff" stroke-width="2.5" />

    <!-- Output Node (Emerald) -->
    <circle cx="232" cy="105" r="17" fill="#10b981" stroke="#ffffff" stroke-width="3" />

    <!-- Right: Curved Decision Boundary Card -->
    <rect x="272" y="34" width="122" height="142" rx="16" fill="#0f172a" stroke="#a78bfa" stroke-width="2" />
    <path d="M274 140 Q332 98 392 66 L392 174 L274 174 Z" fill="#7c3aed" opacity="0.28" />
    <path d="M274 140 Q332 98 392 66" stroke="#34d399" stroke-width="3" stroke-linecap="round" />
    <circle cx="300" cy="70" r="5" fill="#38bdf8" />
    <circle cx="322" cy="84" r="5" fill="#38bdf8" />
    <circle cx="348" cy="60" r="5" fill="#38bdf8" />
    <circle cx="316" cy="142" r="5" fill="#fb923c" />
    <circle cx="352" cy="128" r="5" fill="#fb923c" />
    <circle cx="368" cy="150" r="5" fill="#fb923c" />
  </svg>
{:else if domainId === 'data-science'}
  <!-- Data Science: Teal & Emerald - Structured Table Flowing into Rising Bar Chart & SQL Spark -->
  <svg
    viewBox="0 0 420 210"
    class="select-none {heightClass} {className}"
    role="img"
    aria-label="Original illustration of Data Science showing structured table rows transforming into an interactive bar chart"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <defs>
      <linearGradient id="data-bg" x1="0" y1="0" x2="420" y2="210" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#064e3b" />
        <stop offset="100%" stop-color="#0d9488" />
      </linearGradient>
    </defs>
    <rect width="420" height="210" rx="18" fill="url(#data-bg)" />

    <!-- Left: Structured Table -->
    <rect x="26" y="36" width="154" height="138" rx="14" fill="#ffffff" opacity="0.96" />
    <rect x="26" y="36" width="154" height="30" rx="12" fill="#ccfbf1" />
    <rect x="38" y="47" width="38" height="8" rx="4" fill="#0f766e" />
    <rect x="86" y="47" width="36" height="8" rx="4" fill="#0f766e" />
    <rect x="132" y="47" width="34" height="8" rx="4" fill="#0f766e" />

    <rect x="38" y="80" width="130" height="18" rx="6" fill="#fef3c7" />
    <rect x="44" y="86" width="44" height="6" rx="3" fill="#b45309" />
    <rect x="128" y="86" width="32" height="6" rx="3" fill="#0f766e" />

    <rect x="38" y="108" width="130" height="18" rx="6" fill="#f1f5f9" />
    <rect x="44" y="114" width="52" height="6" rx="3" fill="#475569" />
    <rect x="128" y="114" width="24" height="6" rx="3" fill="#0284c7" />

    <rect x="38" y="136" width="130" height="18" rx="6" fill="#f1f5f9" />
    <rect x="44" y="142" width="40" height="6" rx="3" fill="#475569" />
    <rect x="128" y="142" width="28" height="6" rx="3" fill="#0284c7" />

    <!-- Flow connector -->
    <path d="M186 105 L220 105" stroke="#5eead4" stroke-width="3" stroke-linecap="round" class="animate-signal-flow" />
    <polygon points="218,99 230,105 218,111" fill="#5eead4" />

    <!-- Right: Rising Bar Chart Card -->
    <rect x="234" y="36" width="160" height="138" rx="14" fill="#0f172a" stroke="#5eead4" stroke-width="2" />
    <line x1="252" y1="152" x2="376" y2="152" stroke="#475569" stroke-width="2" />
    <rect x="260" y="106" width="22" height="46" rx="5" fill="#2dd4bf" />
    <rect x="292" y="76" width="22" height="76" rx="5" fill="#14b8a6" />
    <rect x="324" y="56" width="22" height="96" rx="5" fill="#34d399" />
    <rect x="356" y="88" width="18" height="64" rx="5" fill="#38bdf8" />
    <circle cx="335" cy="48" r="4" fill="#fbbf24" />
  </svg>
{:else}
  <!-- Cybersecurity: Deep Navy + Electric Amber/Cyan - Shield Vault, Lock & Cipher Ring -->
  <svg
    viewBox="0 0 420 210"
    class="select-none {heightClass} {className}"
    role="img"
    aria-label="Original illustration of Cybersecurity and Digital Safety showing a protective digital shield, verified lock, and encrypted key stream"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <defs>
      <linearGradient id="cyber-bg" x1="0" y1="0" x2="420" y2="210" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#0f172a" />
        <stop offset="100%" stop-color="#1e293b" />
      </linearGradient>
    </defs>
    <rect width="420" height="210" rx="18" fill="url(#cyber-bg)" />

    <!-- Radar rings -->
    <circle cx="136" cy="105" r="72" stroke="#38bdf8" stroke-width="1.2" opacity="0.22" />
    <circle cx="136" cy="105" r="52" stroke="#fbbf24" stroke-width="1.4" opacity="0.3" stroke-dasharray="5 5" />

    <!-- Central Shield -->
    <path
      d="M136 42 L184 62 V104 C184 138 162 162 136 172 C110 162 88 138 88 104 V62 L136 42 Z"
      fill="#1e293b"
      stroke="#f59e0b"
      stroke-width="3"
    />
    <!-- Lock inside shield -->
    <rect x="118" y="98" width="36" height="30" rx="7" fill="#f59e0b" />
    <path d="M126 98 V88 C126 81 146 81 146 88 V98" stroke="#fde68a" stroke-width="3.5" stroke-linecap="round" />
    <circle cx="136" cy="112" r="4" fill="#0f172a" />

    <!-- Right: Verification & Cipher Cards -->
    <rect x="234" y="38" width="156" height="58" rx="14" fill="#1e293b" stroke="#34d399" stroke-width="1.8" />
    <circle cx="256" cy="67" r="11" fill="#059669" />
    <path d="M251 67 L255 71 L262 63" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
    <rect x="276" y="56" width="96" height="9" rx="4.5" fill="#e2e8f0" />
    <rect x="276" y="72" width="68" height="7" rx="3.5" fill="#34d399" />

    <rect x="234" y="112" width="156" height="58" rx="14" fill="#1e293b" stroke="#38bdf8" stroke-width="1.8" />
    <circle cx="256" cy="141" r="11" fill="#0284c7" />
    <circle cx="256" cy="141" r="4" fill="#ffffff" />
    <rect x="276" y="130" width="96" height="9" rx="4.5" fill="#fde68a" />
    <rect x="276" y="146" width="76" height="7" rx="3.5" fill="#38bdf8" />
  </svg>
{/if}
