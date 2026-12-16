<script lang="ts">
  import { CheckCircle2, Sparkles } from '@lucide/svelte'
  import type { ActiveDomainId } from '$lib/types/domain'
  import Badge from '$lib/components/ui/Badge.svelte'
  import RobotGridMiniActivity from './RobotGridMiniActivity.svelte'

  interface Props {
    domainId: ActiveDomainId
  }

  const { domainId }: Props = $props()

  // AI mini-activity state
  let aiChoice = $state<'inside' | 'outside' | null>(null)

  // Data mini-activity state
  let dataChoice = $state<string | null>(null)
  const miniCities = [
    { name: 'Lagos', hours: 1920, pct: 56 },
    { name: 'Nairobi', hours: 2490, pct: 72 },
    { name: 'Cairo', hours: 3450, pct: 100 },
    { name: 'Accra', hours: 2380, pct: 69 },
  ]

  // Cyber mini-activity state
  let cyberChoice = $state<'A' | 'B' | null>(null)
</script>

{#if domainId === 'programming'}
  <RobotGridMiniActivity />
{:else if domainId === 'ai-ml'}
  <div class="rounded-2xl border border-purple-200/90 bg-white p-5 shadow-2xs sm:p-6">
    <Badge variant="info">
      <Sparkles class="h-3 w-3" />
      First Discovery Activity
    </Badge>
    <h3 class="mt-2 text-base font-bold text-slate-900">
      Can you spot the pattern like a neural network?
    </h3>
    <p class="mt-1 text-xs text-slate-600">
      Blue dots sit inside the inner ring; orange dots sit outside. Where does the mystery star dot
      at the centre belong?
    </p>

    <div class="mt-4 grid grid-cols-1 items-center gap-5 sm:grid-cols-12">
      <div class="sm:col-span-5">
        <svg
          viewBox="0 0 200 150"
          class="h-36 w-full rounded-xl border border-slate-200 bg-slate-950"
          role="img"
          aria-label="Concentric pattern diagram with blue dots inside a circle, orange dots outside, and a mystery yellow dot in the center"
        >
          <circle cx="100" cy="75" r="42" fill="#7c3aed" opacity="0.2" stroke="#a78bfa" stroke-dasharray="4 4" />
          <circle cx="82" cy="64" r="5" fill="#38bdf8" />
          <circle cx="118" cy="84" r="5" fill="#38bdf8" />
          <circle cx="94" cy="94" r="5" fill="#38bdf8" />
          <circle cx="42" cy="36" r="5" fill="#fb923c" />
          <circle cx="162" cy="40" r="5" fill="#fb923c" />
          <circle cx="158" cy="118" r="5" fill="#fb923c" />
          <circle cx="44" cy="116" r="5" fill="#fb923c" />
          <circle cx="100" cy="75" r="7" fill="#fbbf24" stroke="#ffffff" stroke-width="2" />
        </svg>
      </div>

      <div class="space-y-3 sm:col-span-7">
        <div class="flex flex-wrap gap-2">
          <button
            type="button"
            onclick={() => (aiChoice = 'inside')}
            class="rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors {aiChoice ===
            'inside'
              ? 'border-emerald-600 bg-emerald-600 text-white'
              : 'border-slate-200 bg-slate-50 text-slate-800 hover:bg-purple-50'}"
          >
            Blue Group (Inner Ring)
          </button>
          <button
            type="button"
            onclick={() => (aiChoice = 'outside')}
            class="rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors {aiChoice ===
            'outside'
              ? 'border-amber-600 bg-amber-600 text-white'
              : 'border-slate-200 bg-slate-50 text-slate-800 hover:bg-purple-50'}"
          >
            Orange Group (Outer Ring)
          </button>
        </div>

        {#if aiChoice === 'inside'}
          <p class="flex items-start gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-900">
            <CheckCircle2 class="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
            <span>
              Spot on! Because the pattern forms a ring, a straight line cannot separate it - you will
              train a multi-layer neural network in this track to bend a curved boundary around it!
            </span>
          </p>
        {:else if aiChoice === 'outside'}
          <p class="rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-950">
            Look closely at the nearest neighbours around the yellow dot in the centre - all of them
            are blue! Try selecting the Inner Ring.
          </p>
        {/if}
      </div>
    </div>
  </div>
{:else if domainId === 'data-science'}
  <div class="rounded-2xl border border-teal-200/90 bg-white p-5 shadow-2xs sm:p-6">
    <Badge variant="info">
      <Sparkles class="h-3 w-3" />
      First Discovery Activity
    </Badge>
    <h3 class="mt-2 text-base font-bold text-slate-900">
      What is this dataset telling you?
    </h3>
    <p class="mt-1 text-xs text-slate-600">
      Click the bar for the city with the highest annual sunlight hours - notice how visual charts
      make insights instant.
    </p>

    <div class="mt-4 space-y-2.5">
      {#each miniCities as c (c.name)}
        <button
          type="button"
          onclick={() => (dataChoice = c.name)}
          class="grid w-full grid-cols-12 items-center gap-2 rounded-xl border p-2 text-left text-xs transition-colors {dataChoice ===
          c.name
            ? 'border-teal-500 bg-teal-50/70'
            : 'border-slate-100 hover:bg-slate-50'}"
        >
          <span class="col-span-3 font-bold text-slate-800 sm:col-span-2">{c.name}</span>
          <div class="col-span-7 h-5 overflow-hidden rounded-lg bg-slate-100 sm:col-span-8">
            <div class="h-full rounded-lg bg-teal-600" style="width: {c.pct}%"></div>
          </div>
          <span class="col-span-2 text-right font-mono font-bold text-slate-700">{c.hours}h</span>
        </button>
      {/each}
    </div>

    {#if dataChoice === 'Cairo'}
      <p class="mt-3 flex items-start gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-900">
        <CheckCircle2 class="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
        <span>
          Exactly right! Cairo leads at 3,450 solar hours/year. In this track you will sort tables,
          build live charts, and query datasets with real SQL!
        </span>
      </p>
    {:else if dataChoice}
      <p class="mt-3 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-950">
        {dataChoice} is sunny, but look for the longest teal bar in the chart above and click it!
      </p>
    {/if}
  </div>
{:else}
  <div class="rounded-2xl border border-amber-200/90 bg-white p-5 shadow-2xs sm:p-6">
    <Badge variant="warning">
      <Sparkles class="h-3 w-3" />
      First Discovery Activity
    </Badge>
    <h3 class="mt-2 text-base font-bold text-slate-900">
      Which message is a phishing trap?
    </h3>
    <p class="mt-1 text-xs text-slate-600">
      Inspect the sender and request in both mock messages and click the suspicious one.
    </p>

    <div class="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
      <button
        type="button"
        onclick={() => (cyberChoice = 'A')}
        class="rounded-xl border p-4 text-left text-xs transition-all {cyberChoice === 'A'
          ? 'border-emerald-500 bg-emerald-50/70'
          : 'border-slate-200 bg-slate-50 hover:border-amber-300'}"
      >
        <p class="font-mono text-[11px] font-bold text-slate-500">Message A • ALERT-BANK-99</p>
        <p class="mt-1 font-bold text-slate-900">"URGENT! Enter your 4-digit PIN in 5 minutes!"</p>
        <p class="mt-1 font-mono text-[11px] text-red-700">http://bank-verify.fast-pin.xyz</p>
      </button>

      <button
        type="button"
        onclick={() => (cyberChoice = 'B')}
        class="rounded-xl border p-4 text-left text-xs transition-all {cyberChoice === 'B'
          ? 'border-amber-500 bg-amber-50/70'
          : 'border-slate-200 bg-slate-50 hover:border-amber-300'}"
      >
        <p class="font-mono text-[11px] font-bold text-slate-500">Message B • library@school.edu.ng</p>
        <p class="mt-1 font-bold text-slate-900">"Reminder: Your book is due on Friday."</p>
        <p class="mt-1 text-[11px] text-slate-600">Renew at the library desk or official portal.</p>
      </button>
    </div>

    {#if cyberChoice === 'A'}
      <p class="mt-3 flex items-start gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-900">
        <CheckCircle2 class="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
        <span>
          Great catch! Message A uses panic ("5 minutes"), asks for a secret PIN, and links to a
          fake `.xyz` domain.
        </span>
      </p>
    {:else if cyberChoice === 'B'}
      <p class="mt-3 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-950">
        Message B is calm, uses an official `.edu.ng` address, and asks for no passwords. Look
        closely at Message A!
      </p>
    {/if}
  </div>
{/if}
