<script lang="ts">
  interface Props {
    topic: 'cyber-1-passwords' | 'cyber-2-phishing' | 'cyber-3-encryption'
  }

  const { topic }: Props = $props()
</script>

<figure class="overflow-hidden rounded-2xl border border-amber-200/80 bg-white p-5 shadow-2xs">
  {#if topic === 'cyber-1-passwords'}
    <svg
      viewBox="0 0 720 185"
      class="h-auto w-full"
      role="img"
      aria-label="Comparison showing why a long 4-word passphrase has far higher entropy than a short password"
    >
      <rect width="720" height="185" rx="14" fill="#f8fafc" />
      <text x="24" y="28" fill="#0f172a" font-size="14" font-weight="700">
        Why Length Multiplies Password Security (Entropy)
      </text>

      <rect x="28" y="52" width="310" height="106" rx="12" fill="#fee2e2" stroke="#dc2626" stroke-width="2" />
      <text x="48" y="80" fill="#991b1b" font-size="12" font-weight="800">Short Predictable Password</text>
      <text x="48" y="106" fill="#0f172a" font-size="15" font-weight="700" font-family="monospace">P@ss123!</text>
      <text x="48" y="130" fill="#7f1d1d" font-size="11">8 chars • Common word + pattern</text>
      <text x="48" y="146" fill="#991b1b" font-size="11" font-weight="700">Easy for automated guessers</text>

      <rect x="382" y="52" width="310" height="106" rx="12" fill="#d1fae5" stroke="#059669" stroke-width="2" />
      <text x="402" y="80" fill="#065f46" font-size="12" font-weight="800">Long 4-Word Passphrase</text>
      <text x="402" y="106" fill="#0f172a" font-size="14" font-weight="700" font-family="monospace">river-mango-orbit-74</text>
      <text x="402" y="130" fill="#047857" font-size="11">20 chars • Huge search space</text>
      <text x="402" y="146" fill="#065f46" font-size="11" font-weight="700">Memorable for humans, tough for bots</text>
    </svg>
  {:else if topic === 'cyber-2-phishing'}
    <svg
      viewBox="0 0 720 185"
      class="h-auto w-full"
      role="img"
      aria-label="Three-step phishing check: Check Sender Domain, Spot Urgency Traps, Verify via Official App"
    >
      <rect width="720" height="185" rx="14" fill="#f8fafc" />
      <text x="24" y="28" fill="#0f172a" font-size="14" font-weight="700">
        3-Step Phishing Defence Checklist
      </text>

      <rect x="28" y="54" width="204" height="102" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="2" />
      <text x="44" y="82" fill="#92400e" font-size="12" font-weight="800">1. Check the Domain</text>
      <text x="44" y="106" fill="#334155" font-size="11">Look at the real domain</text>
      <text x="44" y="124" fill="#334155" font-size="11">before the first `/` slash.</text>

      <rect x="258" y="54" width="204" height="102" rx="12" fill="#fee2e2" stroke="#dc2626" stroke-width="2" />
      <text x="274" y="82" fill="#991b1b" font-size="12" font-weight="800">2. Resist Urgency</text>
      <text x="274" y="106" fill="#334155" font-size="11">"Act in 10 mins!" is a</text>
      <text x="274" y="124" fill="#334155" font-size="11">classic social engineering trap.</text>

      <rect x="488" y="54" width="204" height="102" rx="12" fill="#d1fae5" stroke="#059669" stroke-width="2" />
      <text x="504" y="82" fill="#065f46" font-size="12" font-weight="800">3. Verify Directly</text>
      <text x="504" y="106" fill="#334155" font-size="11">Close the message and open</text>
      <text x="504" y="124" fill="#334155" font-size="11">the official app yourself.</text>
    </svg>
  {:else}
    <svg
      viewBox="0 0 720 185"
      class="h-auto w-full"
      role="img"
      aria-label="Encryption diagram showing Plaintext locked with a Key into Ciphertext, then unlocked back to Plaintext"
    >
      <rect width="720" height="185" rx="14" fill="#f8fafc" />
      <text x="24" y="28" fill="#0f172a" font-size="14" font-weight="700">
        Symmetric Encryption: Plaintext + Key → Ciphertext → Original Message
      </text>

      <rect x="24" y="64" width="136" height="74" rx="12" fill="#e0f2fe" stroke="#0284c7" stroke-width="2" />
      <text x="92" y="92" text-anchor="middle" fill="#0369a1" font-size="11" font-weight="800">PLAINTEXT</text>
      <text x="92" y="114" text-anchor="middle" fill="#0f172a" font-size="13" font-family="monospace">"HELLO"</text>

      <path d="M164 101 L198 101" stroke="#d97706" stroke-width="2.5" />

      <rect x="202" y="56" width="130" height="90" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="2" />
      <text x="267" y="88" text-anchor="middle" fill="#92400e" font-size="11" font-weight="800">ENCRYPT</text>
      <text x="267" y="110" text-anchor="middle" fill="#78350f" font-size="11">Key: Shift +3</text>

      <path d="M336 101 L370 101" stroke="#7c3aed" stroke-width="2.5" />

      <rect x="374" y="64" width="144" height="74" rx="12" fill="#ede9fe" stroke="#7c3aed" stroke-width="2" />
      <text x="446" y="92" text-anchor="middle" fill="#6d28d9" font-size="11" font-weight="800">CIPHERTEXT</text>
      <text x="446" y="114" text-anchor="middle" fill="#0f172a" font-size="13" font-family="monospace">"KHOOR"</text>

      <path d="M522 101 L556 101" stroke="#059669" stroke-width="2.5" />

      <rect x="560" y="64" width="136" height="74" rx="12" fill="#d1fae5" stroke="#059669" stroke-width="2" />
      <text x="628" y="92" text-anchor="middle" fill="#047857" font-size="11" font-weight="800">DECRYPT (-3)</text>
      <text x="628" y="114" text-anchor="middle" fill="#065f46" font-size="13" font-family="monospace">"HELLO"</text>
    </svg>
  {/if}
</figure>
