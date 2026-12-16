<script lang="ts">
  import MascotPip, { type MascotMood } from './MascotPip.svelte'

  interface Props {
    mood?: MascotMood
    speakerTag?: string
    headline: string
    dialogue: string
    accent?: 'blue' | 'purple' | 'orange' | 'green'
  }

  const {
    mood = 'explaining',
    speakerTag = 'Pip says',
    headline,
    dialogue,
    accent = 'blue',
  }: Props = $props()

  const accentStyles = {
    blue: 'border-blue-200 bg-blue-50/60',
    purple: 'border-purple-200 bg-purple-50/60',
    orange: 'border-orange-200 bg-orange-50/60',
    green: 'border-emerald-200 bg-emerald-50/60',
  }

  const tagStyles = {
    blue: 'bg-blue-100 text-blue-800',
    purple: 'bg-purple-100 text-purple-800',
    orange: 'bg-orange-100 text-orange-800',
    green: 'bg-emerald-100 text-emerald-800',
  }
</script>

<div
  class="flex flex-col items-center gap-4 rounded-2xl border p-4 sm:flex-row sm:items-center sm:gap-6 sm:p-5 {accentStyles[
    accent
  ]}"
>
  <div class="shrink-0">
    <MascotPip {mood} size="md" />
  </div>

  <!-- Cartoon Speech Bubble -->
  <div class="relative flex-1 rounded-2xl border border-slate-200/90 bg-white px-5 py-4 shadow-2xs">
    <span
      class="inline-block rounded-full px-2.5 py-0.5 text-[11px] font-bold tracking-wide uppercase {tagStyles[
        accent
      ]}"
    >
      {speakerTag}
    </span>
    <p class="mt-1.5 text-sm font-bold text-slate-900 sm:text-base">{headline}</p>
    <p class="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">{dialogue}</p>
  </div>
</div>
