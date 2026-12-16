<script lang="ts">
  export type MascotMood =
    | 'welcoming'
    | 'happy'
    | 'thinking'
    | 'explaining'
    | 'curious'
    | 'surprised'
    | 'encouraging'
    | 'celebrating'
    | 'cautionary'
    | 'hint'

  interface Props {
    mood?: MascotMood
    size?: 'sm' | 'md' | 'lg' | 'xl'
    label?: string
    class?: string
  }

  const {
    mood = 'welcoming',
    size = 'md',
    label = 'Pip the Tech Playground guide',
    class: className = '',
  }: Props = $props()

  const sizeMap = {
    sm: 'h-16 w-16',
    md: 'h-24 w-24',
    lg: 'h-32 w-32',
    xl: 'h-40 w-40',
  }
</script>

<svg
  viewBox="0 0 160 160"
  class="shrink-0 select-none {sizeMap[size]} {className}"
  role="img"
  aria-label={label}
  fill="none"
  xmlns="http://www.w3.org/2000/svg"
>
  <!-- Soft Ground Shadow -->
  <ellipse cx="80" cy="148" rx="38" ry="6" fill="#cbd5e1" opacity="0.6" />

  <!-- Celebratory Sparkles -->
  {#if mood === 'celebrating'}
    <g>
      <path d="M22 36L26 28L30 36L38 40L30 44L26 52L22 44L14 40Z" fill="#f97316" />
      <path d="M132 28L135 22L138 28L144 31L138 34L135 40L132 34L126 31Z" fill="#10b981" />
      <circle cx="138" cy="58" r="4" fill="#8b5cf6" />
      <circle cx="20" cy="64" r="3.5" fill="#3b82f6" />
    </g>
  {/if}

  <!-- Thinking Bubble -->
  {#if mood === 'thinking'}
    <g>
      <circle cx="122" cy="40" r="3.5" fill="#e0e7ff" stroke="#4f46e5" stroke-width="2" />
      <circle cx="131" cy="30" r="5" fill="#e0e7ff" stroke="#4f46e5" stroke-width="2" />
      <rect
        x="128"
        y="8"
        width="26"
        height="20"
        rx="10"
        fill="#eff6ff"
        stroke="#3b82f6"
        stroke-width="2"
      />
      <text x="141" y="22" text-anchor="middle" fill="#1d4ed8" font-size="12" font-weight="800">
        ?
      </text>
    </g>
  {/if}

  <!-- Antenna -->
  <line
    x1="80"
    y1="30"
    x2={mood === 'thinking' ? '72' : mood === 'curious' ? '88' : '80'}
    y2="14"
    stroke="#1e293b"
    stroke-width="3.5"
    stroke-linecap="round"
  />
  <circle
    cx={mood === 'thinking' ? '72' : mood === 'curious' ? '88' : '80'}
    cy="12"
    r="6.5"
    fill={mood === 'celebrating' ? '#10b981' : mood === 'explaining' ? '#f97316' : '#3b82f6'}
    stroke="#1e293b"
    stroke-width="2.5"
  />

  <!-- Left Arm -->
  {#if mood === 'welcoming' || mood === 'celebrating'}
    <path d="M44 96C30 90 22 76 24 62" stroke="#1e293b" stroke-width="7" stroke-linecap="round" />
    <path d="M44 96C30 90 22 76 24 62" stroke="#93c5fd" stroke-width="3" stroke-linecap="round" />
    <circle cx="24" cy="58" r="7" fill="#eff6ff" stroke="#1e293b" stroke-width="2.5" />
  {:else}
    <path
      d="M44 96C34 102 32 114 36 122"
      stroke="#1e293b"
      stroke-width="7"
      stroke-linecap="round"
    />
    <path
      d="M44 96C34 102 32 114 36 122"
      stroke="#93c5fd"
      stroke-width="3"
      stroke-linecap="round"
    />
    <circle cx="37" cy="124" r="6.5" fill="#eff6ff" stroke="#1e293b" stroke-width="2.5" />
  {/if}

  <!-- Right Arm -->
  {#if mood === 'celebrating'}
    <path
      d="M116 96C130 90 138 76 136 62"
      stroke="#1e293b"
      stroke-width="7"
      stroke-linecap="round"
    />
    <path
      d="M116 96C130 90 138 76 136 62"
      stroke="#93c5fd"
      stroke-width="3"
      stroke-linecap="round"
    />
    <circle cx="136" cy="58" r="7" fill="#eff6ff" stroke="#1e293b" stroke-width="2.5" />
  {:else if mood === 'explaining' || mood === 'encouraging'}
    <path
      d="M116 96C128 92 136 86 142 78"
      stroke="#1e293b"
      stroke-width="7"
      stroke-linecap="round"
    />
    <path
      d="M116 96C128 92 136 86 142 78"
      stroke="#93c5fd"
      stroke-width="3"
      stroke-linecap="round"
    />
    <circle cx="144" cy="75" r="7" fill="#fef3c7" stroke="#1e293b" stroke-width="2.5" />
  {:else if mood === 'thinking'}
    <path
      d="M116 98C124 92 120 82 108 82"
      stroke="#1e293b"
      stroke-width="7"
      stroke-linecap="round"
    />
    <circle cx="106" cy="82" r="6.5" fill="#eff6ff" stroke="#1e293b" stroke-width="2.5" />
  {:else}
    <path
      d="M116 96C126 102 128 114 124 122"
      stroke="#1e293b"
      stroke-width="7"
      stroke-linecap="round"
    />
    <path
      d="M116 96C126 102 128 114 124 122"
      stroke="#93c5fd"
      stroke-width="3"
      stroke-linecap="round"
    />
    <circle cx="123" cy="124" r="6.5" fill="#eff6ff" stroke="#1e293b" stroke-width="2.5" />
  {/if}

  <!-- Feet -->
  <rect
    x="55"
    y="132"
    width="18"
    height="12"
    rx="6"
    fill="#475569"
    stroke="#1e293b"
    stroke-width="2.5"
  />
  <rect
    x="87"
    y="132"
    width="18"
    height="12"
    rx="6"
    fill="#475569"
    stroke="#1e293b"
    stroke-width="2.5"
  />

  <!-- Rounded Body -->
  <rect
    x="45"
    y="86"
    width="70"
    height="50"
    rx="20"
    fill="#3b82f6"
    stroke="#1e293b"
    stroke-width="3"
  />
  <!-- Belly Panel with Mini Neural Badge -->
  <rect
    x="56"
    y="96"
    width="48"
    height="30"
    rx="10"
    fill="#ffffff"
    stroke="#1e293b"
    stroke-width="2"
  />
  <line x1="67" y1="106" x2="80" y2="112" stroke="#94a3b8" stroke-width="2" />
  <line x1="67" y1="118" x2="80" y2="112" stroke="#94a3b8" stroke-width="2" />
  <line x1="80" y1="112" x2="93" y2="112" stroke="#10b981" stroke-width="2" />
  <circle cx="67" cy="106" r="3.5" fill="#3b82f6" />
  <circle cx="67" cy="118" r="3.5" fill="#3b82f6" />
  <circle cx="80" cy="112" r="4" fill="#8b5cf6" />
  <circle cx="93" cy="112" r="4" fill="#10b981" />

  <!-- Neck -->
  <rect
    x="70"
    y="78"
    width="20"
    height="10"
    rx="3"
    fill="#64748b"
    stroke="#1e293b"
    stroke-width="2.5"
  />

  <!-- Ear Pods -->
  <rect
    x="30"
    y="47"
    width="10"
    height="22"
    rx="5"
    fill="#8b5cf6"
    stroke="#1e293b"
    stroke-width="2.5"
  />
  <rect
    x="120"
    y="47"
    width="10"
    height="22"
    rx="5"
    fill="#8b5cf6"
    stroke="#1e293b"
    stroke-width="2.5"
  />

  <!-- Head Shell -->
  <rect
    x="38"
    y="28"
    width="84"
    height="54"
    rx="22"
    fill="#ffffff"
    stroke="#1e293b"
    stroke-width="3"
  />

  <!-- Visor Screen -->
  <rect
    x="48"
    y="37"
    width="64"
    height="36"
    rx="14"
    fill="#0f172a"
    stroke="#1e293b"
    stroke-width="2"
  />

  <!-- Expressive Eyes & Mouth -->
  {#if mood === 'celebrating'}
    <!-- Happy Arc Eyes -->
    <path d="M58 53C60 47 68 47 70 53" stroke="#34d399" stroke-width="3.2" stroke-linecap="round" />
    <path
      d="M90 53C92 47 100 47 102 53"
      stroke="#34d399"
      stroke-width="3.2"
      stroke-linecap="round"
    />
    <path d="M70 61C74 67 86 67 90 61" stroke="#34d399" stroke-width="3" stroke-linecap="round" />
  {:else if mood === 'thinking'}
    <!-- Asymmetric Thinking Eyes -->
    <circle cx="64" cy="52" r="5" fill="#60a5fa" />
    <circle cx="96" cy="50" r="6" fill="#60a5fa" />
    <circle cx="65" cy="50" r="1.8" fill="#ffffff" />
    <circle cx="97" cy="48" r="2" fill="#ffffff" />
    <line
      x1="73"
      y1="63"
      x2="87"
      y2="61"
      stroke="#93c5fd"
      stroke-width="2.8"
      stroke-linecap="round"
    />
  {:else if mood === 'curious'}
    <!-- Big Curious Eyes + Magnifying Glass -->
    <circle cx="64" cy="53" r="6.5" fill="#38bdf8" />
    <circle cx="96" cy="53" r="6.5" fill="#38bdf8" />
    <circle cx="66" cy="51" r="2.2" fill="#ffffff" />
    <circle cx="98" cy="51" r="2.2" fill="#ffffff" />
    <circle cx="80" cy="64" r="3" fill="#38bdf8" />
    <!-- Magnifying Glass -->
    <circle cx="132" cy="112" r="12" fill="#e0f2fe" stroke="#1e293b" stroke-width="3" />
    <line
      x1="141"
      y1="121"
      x2="150"
      y2="130"
      stroke="#1e293b"
      stroke-width="4"
      stroke-linecap="round"
    />
  {:else if mood === 'encouraging'}
    <!-- Friendly Wink -->
    <circle cx="64" cy="52" r="5.5" fill="#34d399" />
    <circle cx="65.5" cy="50" r="2" fill="#ffffff" />
    <path d="M90 52C92 48 100 48 102 52" stroke="#34d399" stroke-width="3" stroke-linecap="round" />
    <path d="M70 61C75 66 85 66 90 61" stroke="#34d399" stroke-width="2.8" stroke-linecap="round" />
  {:else}
    <!-- Welcoming & Explaining Eyes -->
    <circle cx="64" cy="52" r="5.5" fill="#60a5fa" />
    <circle cx="96" cy="52" r="5.5" fill="#60a5fa" />
    <circle cx="65.5" cy="50" r="2" fill="#ffffff" />
    <circle cx="97.5" cy="50" r="2" fill="#ffffff" />
    <path d="M71 61C75 66 85 66 89 61" stroke="#60a5fa" stroke-width="2.8" stroke-linecap="round" />
  {/if}

  <!-- Rosy Cheek Glows -->
  <ellipse cx="55" cy="60" rx="3.5" ry="2" fill="#f472b6" opacity="0.5" />
  <ellipse cx="105" cy="60" rx="3.5" ry="2" fill="#f472b6" opacity="0.5" />
</svg>
