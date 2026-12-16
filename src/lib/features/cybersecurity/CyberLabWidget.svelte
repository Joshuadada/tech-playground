<script lang="ts">
  import {
    KeyRound,
    MailWarning,
    Lock,
    CheckCircle2,
    XCircle,
    ShieldCheck,
  } from '@lucide/svelte'
  import {
    PHISHING_SCENARIOS,
    analyzePasswordEntropy,
    caesarCipher,
  } from '../../engines/cybersecurity/safety-tools'
  import { progressStore } from '../../stores/progress.svelte'
  import Badge from '../../components/ui/Badge.svelte'
  import Button from '../../components/ui/Button.svelte'

  type CyberToolId = 'password' | 'phishing' | 'cipher'

  interface Props {
    initialTool?: CyberToolId
  }

  const { initialTool = 'password' }: Props = $props()

  let activeTool = $derived<CyberToolId>(initialTool)

  // 1. Password Entropy State
  let samplePassword = $state('river-mango-orbit-74')
  const analysis = $derived(analyzePasswordEntropy(samplePassword))

  // 2. Phishing Detective State
  let scenarioIdx = $state(0)
  let phishingAnswers = $state<Record<string, boolean>>({})
  const currentScenario = $derived(PHISHING_SCENARIOS[scenarioIdx] ?? PHISHING_SCENARIOS[0]!)
  const userChoice = $derived(phishingAnswers[currentScenario.id])
  const answeredCorrectly = $derived(
    userChoice !== undefined && userChoice === currentScenario.isPhishing
  )

  function submitPhishingGuess(guessIsPhishing: boolean): void {
    phishingAnswers = { ...phishingAnswers, [currentScenario.id]: guessIsPhishing }
    progressStore.earnAchievement('cyber-guardian')
  }

  // 3. Caesar Cipher State
  let cipherInput = $state('HELLO TECH PLAYGROUND')
  let shiftKey = $state(5)
  let cipherMode = $state<'encrypt' | 'decrypt'>('encrypt')
  const cipherOutput = $derived(caesarCipher(cipherInput, shiftKey, cipherMode))
</script>

<div class="space-y-5">
  <!-- Tool Selector Tabs -->
  <div class="flex flex-wrap items-center gap-2">
    <button
      type="button"
      onclick={() => (activeTool = 'password')}
      class="inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all {activeTool ===
      'password'
        ? 'border-amber-600 bg-amber-600 text-white shadow-2xs'
        : 'border-slate-200 bg-white text-slate-700 hover:border-amber-300'}"
    >
      <KeyRound class="h-4 w-4" />
      <span>1. Password Entropy Analyser</span>
    </button>

    <button
      type="button"
      onclick={() => (activeTool = 'phishing')}
      class="inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all {activeTool ===
      'phishing'
        ? 'border-amber-600 bg-amber-600 text-white shadow-2xs'
        : 'border-slate-200 bg-white text-slate-700 hover:border-amber-300'}"
    >
      <MailWarning class="h-4 w-4" />
      <span>2. Phishing Detective</span>
    </button>

    <button
      type="button"
      onclick={() => (activeTool = 'cipher')}
      class="inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all {activeTool ===
      'cipher'
        ? 'border-amber-600 bg-amber-600 text-white shadow-2xs'
        : 'border-slate-200 bg-white text-slate-700 hover:border-amber-300'}"
    >
      <Lock class="h-4 w-4" />
      <span>3. Caesar Encryption Lab</span>
    </button>
  </div>

  <!-- TOOL 1: PASSWORD ENTROPY -->
  {#if activeTool === 'password'}
    <section class="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 class="text-base font-bold text-slate-900">Sample Password Entropy Analyser</h3>
          <p class="text-xs text-slate-600">
            100% local in your browser. <strong>Test sample passwords only</strong> - never type your
            real account password.
          </p>
        </div>
        <Badge
          variant={analysis.strength === 'Very Strong' || analysis.strength === 'Strong'
            ? 'success'
            : analysis.strength === 'Moderate'
              ? 'warning'
              : 'neutral'}
        >
          {analysis.strength} • {analysis.entropyBits} bits
        </Badge>
      </div>

      <div class="space-y-2">
        <label for="sample-password-input" class="block text-xs font-semibold text-slate-700">
          Sample Password / Passphrase
        </label>
        <input
          id="sample-password-input"
          type="text"
          bind:value={samplePassword}
          oninput={() => progressStore.earnAchievement('cyber-guardian')}
          placeholder="Try typing a sample password..."
          class="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-2.5 font-mono text-sm text-slate-900 focus:border-amber-500 focus:bg-white focus:outline-none"
        />
        <div class="flex flex-wrap gap-2 pt-1">
          {#each ['lagos123', 'P@ss123!', 'river-mango-orbit-74', 'Copper-Baobab-Lantern-92!'] as ex (ex)}
            <button
              type="button"
              onclick={() => {
                samplePassword = ex
                progressStore.earnAchievement('cyber-guardian')
              }}
              class="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-[11px] text-slate-700 hover:bg-amber-50"
            >
              Try: {ex}
            </button>
          {/each}
        </div>
      </div>

      <div class="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div class="rounded-xl border border-slate-100 bg-slate-50 p-3">
          <p class="text-[10px] font-semibold text-slate-500 uppercase">Length</p>
          <p class="mt-0.5 font-mono text-lg font-extrabold text-slate-900">{analysis.length}</p>
        </div>
        <div class="rounded-xl border border-slate-100 bg-slate-50 p-3">
          <p class="text-[10px] font-semibold text-slate-500 uppercase">Char Pool</p>
          <p class="mt-0.5 font-mono text-lg font-extrabold text-slate-900">{analysis.poolSize}</p>
        </div>
        <div class="rounded-xl border border-slate-100 bg-slate-50 p-3">
          <p class="text-[10px] font-semibold text-slate-500 uppercase">Entropy</p>
          <p class="mt-0.5 font-mono text-lg font-extrabold text-amber-700">
            {analysis.entropyBits} bits
          </p>
        </div>
        <div class="rounded-xl border border-slate-100 bg-slate-50 p-3">
          <p class="text-[10px] font-semibold text-slate-500 uppercase">Rating</p>
          <p class="mt-0.5 text-sm font-extrabold text-slate-900">{analysis.strength}</p>
        </div>
      </div>

      <ul class="space-y-1.5 rounded-xl bg-amber-50/60 p-4 text-xs text-slate-800">
        {#each analysis.feedback as tip (tip)}
          <li class="flex items-start gap-2">
            <ShieldCheck class="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
            <span>{tip}</span>
          </li>
        {/each}
      </ul>
    </section>

    <!-- TOOL 2: PHISHING DETECTIVE -->
  {:else if activeTool === 'phishing'}
    <section class="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 class="text-base font-bold text-slate-900">Phishing Detective</h3>
          <p class="text-xs text-slate-600">
            Inspect the mock message below. Decide whether it is a legitimate notice or a phishing
            attempt.
          </p>
        </div>
        <div class="flex items-center gap-1.5">
          {#each PHISHING_SCENARIOS as sc, idx (sc.id)}
            <button
              type="button"
              onclick={() => (scenarioIdx = idx)}
              class="h-7 w-7 rounded-full text-xs font-bold transition-colors {idx === scenarioIdx
                ? 'bg-slate-900 text-white'
                : phishingAnswers[sc.id] !== undefined
                  ? 'bg-emerald-100 text-emerald-800'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}"
            >
              {idx + 1}
            </button>
          {/each}
        </div>
      </div>

      <!-- Mock Message Card -->
      <div class="space-y-2.5 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-xs">
        <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2">
          <span class="font-semibold text-slate-900">From: <code class="font-mono">{currentScenario.sender}</code></span>
          <Badge variant="neutral">{currentScenario.channel}</Badge>
        </div>
        <p class="text-sm font-bold text-slate-900">{currentScenario.subject}</p>
        <p class="leading-relaxed text-slate-700">{currentScenario.body}</p>
        <div class="rounded-lg border border-slate-200 bg-white px-3 py-2 font-mono text-[11px] text-slate-600">
          <strong>Link / Action Preview:</strong> {currentScenario.linkPreview}
        </div>
      </div>

      <div class="flex flex-wrap items-center gap-3">
        <Button variant="danger" size="sm" onclick={() => submitPhishingGuess(true)}>
          <span>Flag as Phishing</span>
        </Button>
        <Button variant="outline" size="sm" onclick={() => submitPhishingGuess(false)}>
          <span>Mark as Legitimate</span>
        </Button>
      </div>

      {#if userChoice !== undefined}
        <div
          role="status"
          aria-live="polite"
          class="space-y-2 rounded-xl border p-4 text-xs {answeredCorrectly
            ? 'border-emerald-200 bg-emerald-50 text-emerald-950'
            : 'border-amber-200 bg-amber-50 text-amber-950'}"
        >
          <div class="flex items-center gap-2 font-bold">
            {#if answeredCorrectly}
              <CheckCircle2 class="h-4 w-4 text-emerald-600" />
              <span>Spot on!</span>
            {:else}
              <XCircle class="h-4 w-4 text-amber-700" />
              <span>Look closely at the clues:</span>
            {/if}
          </div>
          <p>{currentScenario.explanation}</p>
          <ul class="list-disc space-y-1 pl-5">
            {#each currentScenario.clues as clue (clue)}
              <li>{clue}</li>
            {/each}
          </ul>
        </div>
      {/if}
    </section>

    <!-- TOOL 3: CAESAR ENCRYPTION LAB -->
  {:else}
    <section class="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 class="text-base font-bold text-slate-900">Interactive Caesar Cipher Lab</h3>
          <p class="text-xs text-slate-600">
            Explore how an encryption key shifts letters into unreadable ciphertext - and restores
            them when decrypted with the matching key.
          </p>
        </div>
        <div class="flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 p-1">
          <button
            type="button"
            onclick={() => (cipherMode = 'encrypt')}
            class="rounded-lg px-3 py-1 text-xs font-semibold {cipherMode === 'encrypt'
              ? 'bg-slate-900 text-white'
              : 'text-slate-600'}"
          >
            Encrypt (+{shiftKey})
          </button>
          <button
            type="button"
            onclick={() => (cipherMode = 'decrypt')}
            class="rounded-lg px-3 py-1 text-xs font-semibold {cipherMode === 'decrypt'
              ? 'bg-slate-900 text-white'
              : 'text-slate-600'}"
          >
            Decrypt (−{shiftKey})
          </button>
        </div>
      </div>

      <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div class="space-y-2">
          <label for="cipher-input" class="block text-xs font-semibold text-slate-700">
            Input Message ({cipherMode === 'encrypt' ? 'Plaintext' : 'Ciphertext'})
          </label>
          <textarea
            id="cipher-input"
            bind:value={cipherInput}
            oninput={() => progressStore.earnAchievement('cyber-guardian')}
            rows="3"
            class="w-full rounded-xl border border-slate-300 bg-slate-50 p-3 font-mono text-sm text-slate-900 focus:border-amber-500 focus:bg-white focus:outline-none"
          ></textarea>
        </div>

        <div class="space-y-2">
          <span class="block text-xs font-semibold text-slate-700">
            Output ({cipherMode === 'encrypt' ? 'Ciphertext' : 'Recovered Plaintext'})
          </span>
          <div
            class="min-h-22 rounded-xl border border-amber-200 bg-amber-50/50 p-3 font-mono text-sm font-bold text-slate-900"
          >
            {cipherOutput}
          </div>
          <Button
            variant="ghost"
            size="sm"
            onclick={() => {
              cipherInput = cipherOutput
              cipherMode = cipherMode === 'encrypt' ? 'decrypt' : 'encrypt'
            }}
          >
            <span>Swap output into input &amp; toggle mode</span>
          </Button>
        </div>
      </div>

      <div class="rounded-xl border border-slate-100 bg-slate-50 px-4 py-3">
        <div class="flex items-center justify-between text-xs">
          <label for="caesar-shift-slider" class="font-semibold text-slate-700">
            Secret Shift Key (1–25)
          </label>
          <span class="font-mono font-bold text-amber-700">Key = {shiftKey}</span>
        </div>
        <input
          id="caesar-shift-slider"
          type="range"
          min="1"
          max="25"
          step="1"
          bind:value={shiftKey}
          class="mt-2 w-full accent-amber-600"
        />
      </div>
    </section>
  {/if}
</div>
