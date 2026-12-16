<script lang="ts">
  import type { ActiveDomainId } from '$lib/types/domain'
  import { getGuideByDomain } from '$lib/features/characters/character-registry'
  import {
    getVoiceProfileForDomain,
    narrationService,
  } from '$lib/features/voice/narration.svelte'
  import NarrationControls from '$lib/features/voice/NarrationControls.svelte'

  export type CharacterAnimationState =
    | 'idle'
    | 'speaking'
    | 'listening'
    | 'thinking'
    | 'explaining'
    | 'pointing'
    | 'encouraging'
    | 'surprised'
    | 'celebrating'
    | 'cautioning'

  interface Props {
    domainId: ActiveDomainId
    animationState?: CharacterAnimationState
    headline: string
    script: string
    sceneBadge?: string
  }

  const {
    domainId,
    animationState = 'explaining',
    headline,
    script,
    sceneBadge = 'Scene Guide',
  }: Props = $props()

  const guide = $derived(getGuideByDomain(domainId))
  const voiceProfile = $derived(getVoiceProfileForDomain(domainId))
  const isSpeakingNow = $derived(
    narrationService.status === 'speaking' && narrationService.activeText === script
  )
  const effectiveState = $derived<CharacterAnimationState>(
    isSpeakingNow ? 'speaking' : animationState
  )

  const stateLabels: Record<CharacterAnimationState, string> = {
    idle: 'Ready',
    speaking: 'Speaking',
    listening: 'Listening',
    thinking: 'Thinking',
    explaining: 'Explaining',
    pointing: 'Look closely',
    encouraging: 'Cheering you on',
    surprised: 'Discovery!',
    celebrating: 'Celebration!',
    cautioning: 'Heads up',
  }

  const frameClass = $derived.by(() => {
    if (effectiveState === 'celebrating') return 'animate-char-celebrate ring-emerald-400'
    if (effectiveState === 'speaking') return 'ring-blue-500 shadow-md'
    if (effectiveState === 'cautioning') return 'ring-amber-400'
    if (effectiveState === 'encouraging') return 'ring-teal-400'
    return 'ring-slate-200'
  })
</script>

<div
  class="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-2xs sm:p-5"
  data-character-state={effectiveState}
>
  <div class="flex flex-col gap-4 sm:flex-row sm:items-start">
    <!-- Animated Modern Anime Character Portrait -->
    <div class="flex shrink-0 flex-col items-center gap-1.5">
      <div class="relative">
        {#if guide.portraitPath}
          <img
            src={guide.portraitPath}
            alt={`${guide.codename} (${guide.fullName}) — ${stateLabels[effectiveState]}`}
            class="h-20 w-20 rounded-2xl object-cover ring-3 transition-all duration-300 sm:h-24 sm:w-24 {frameClass}"
          />
        {/if}

        <!-- Live Speaking Waveform Indicator (honest voice indicator, never fake lip-sync) -->
        {#if isSpeakingNow}
          <div
            class="absolute -right-1.5 -bottom-1.5 flex h-6 items-end gap-0.5 rounded-full bg-blue-600 px-2 py-1 shadow-sm"
            aria-label="Audio playing"
          >
            <span class="animate-voice-bar-1 h-3 w-0.5 origin-bottom rounded-full bg-white"></span>
            <span class="animate-voice-bar-2 h-3.5 w-0.5 origin-bottom rounded-full bg-white"></span>
            <span class="animate-voice-bar-3 h-2.5 w-0.5 origin-bottom rounded-full bg-white"></span>
          </div>
        {/if}
      </div>

      <span
        class="rounded-full px-2 py-0.5 text-[10px] font-bold tracking-wide uppercase {guide.accentBgClass} {guide.accentTextClass}"
      >
        {guide.codename} • {stateLabels[effectiveState]}
      </span>
    </div>

    <!-- Concise Visual-First Message + Voice Controls -->
    <div class="min-w-0 flex-1 space-y-3">
      <div>
        <span class="text-[11px] font-bold tracking-wide text-blue-600 uppercase">
          {sceneBadge}
        </span>
        <h2 class="mt-0.5 text-base font-extrabold text-slate-900 sm:text-lg">
          {headline}
        </h2>
      </div>

      <NarrationControls
        {script}
        characterId={voiceProfile.characterId}
        speakerName={guide.codename}
      />
    </div>
  </div>
</div>
