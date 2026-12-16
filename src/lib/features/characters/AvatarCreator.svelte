<script lang="ts">
  import { Lock, CheckCircle2, Sparkles } from '@lucide/svelte'
  import { progressStore } from '$lib/stores/progress.svelte'
  import {
    COSMETIC_REWARDS,
    type LearnerAvatarConfig,
  } from '$lib/features/gamification/gamification-engine'
  import LearnerAvatarSvg from './LearnerAvatarSvg.svelte'
  import Badge from '$lib/components/ui/Badge.svelte'

  const avatar = $derived(progressStore.data.avatar)
  const unlockCtx = $derived({
    totalXp: progressStore.data.xpLedger.totalXp,
    completedLessons: progressStore.data.completedModuleIds.length,
    completedProjects: progressStore.data.completedProjectIds.length,
  })

  const hairStyles: { value: LearnerAvatarConfig['hairStyle']; label: string }[] = [
    { value: 'short', label: 'Fade / Short' },
    { value: 'locs', label: 'Locs' },
    { value: 'braids', label: 'Braids' },
    { value: 'afro', label: 'Curly Afro' },
  ]

  const skinTones = ['#5c3317', '#8d5524', '#c68642', '#e0ac69', '#f1c27d']
  const hairColors = ['#1e293b', '#3f2305', '#1d4ed8', '#6d28d9', '#0f766e']
  const backgrounds: { value: LearnerAvatarConfig['background']; label: string }[] = [
    { value: 'navy-grid', label: 'Deep Navy' },
    { value: 'cyan-glow', label: 'Cyber Cyan' },
    { value: 'violet-lab', label: 'AI Violet' },
    { value: 'teal-matrix', label: 'Data Teal' },
  ]

  const outfits = $derived(COSMETIC_REWARDS.filter((r) => r.slot === 'outfit'))
  const accessories = $derived(COSMETIC_REWARDS.filter((r) => r.slot === 'accessory'))
</script>

<section
  aria-labelledby="avatar-studio-heading"
  class="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs sm:p-6"
>
  <div class="flex flex-wrap items-center justify-between gap-2">
    <div>
      <Badge variant="info">
        <Sparkles class="h-3 w-3" />
        Learner Identity Studio
      </Badge>
      <h2 id="avatar-studio-heading" class="mt-2 text-lg font-bold text-slate-900">
        Customise Your Tech Explorer Avatar
      </h2>
      <p class="text-xs text-slate-600">
        Your avatar saves privately on this device. Unlock new outfits and gear by completing real
        missions and projects!
      </p>
    </div>
  </div>

  <div class="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12">
    <!-- Live Preview -->
    <div class="flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 p-6 lg:col-span-4">
      <LearnerAvatarSvg {avatar} size="lg" class="shadow-md" />
      <div class="mt-4 w-full space-y-1.5">
        <label for="avatar-display-name" class="block text-xs font-semibold text-slate-700">
          Explorer Display Name
        </label>
        <input
          id="avatar-display-name"
          type="text"
          maxlength="24"
          value={avatar.displayName}
          oninput={(e) => progressStore.updateAvatar({ displayName: e.currentTarget.value || 'Tech Explorer' })}
          class="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-center text-sm font-bold text-slate-900 focus:border-blue-500 focus:outline-none"
        />
      </div>
    </div>

    <!-- Customisation Controls -->
    <div class="space-y-4 lg:col-span-8">
      <!-- Hairstyle & Background -->
      <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <p class="text-xs font-bold text-slate-700">Hairstyle</p>
          <div class="mt-2 flex flex-wrap gap-1.5">
            {#each hairStyles as h (h.value)}
              <button
                type="button"
                onclick={() => progressStore.updateAvatar({ hairStyle: h.value })}
                class="rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors {avatar.hairStyle ===
                h.value
                  ? 'border-blue-600 bg-blue-600 text-white'
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'}"
              >
                {h.label}
              </button>
            {/each}
          </div>
        </div>

        <div>
          <p class="text-xs font-bold text-slate-700">Backdrop</p>
          <div class="mt-2 flex flex-wrap gap-1.5">
            {#each backgrounds as bg (bg.value)}
              <button
                type="button"
                onclick={() => progressStore.updateAvatar({ background: bg.value })}
                class="rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors {avatar.background ===
                bg.value
                  ? 'border-blue-600 bg-blue-600 text-white'
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'}"
              >
                {bg.label}
              </button>
            {/each}
          </div>
        </div>
      </div>

      <!-- Skin Tone & Hair Colour Swatches -->
      <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <p class="text-xs font-bold text-slate-700">Skin Tone</p>
          <div class="mt-2 flex items-center gap-2">
            {#each skinTones as tone (tone)}
              <button
                type="button"
                aria-label={`Select skin tone ${tone}`}
                onclick={() => progressStore.updateAvatar({ skinTone: tone })}
                class="h-8 w-8 rounded-full border-2 transition-transform hover:scale-105 {avatar.skinTone ===
                tone
                  ? 'border-blue-600 ring-2 ring-blue-300'
                  : 'border-white shadow-xs'}"
                style="background-color: {tone}"
              ></button>
            {/each}
          </div>
        </div>

        <div>
          <p class="text-xs font-bold text-slate-700">Hair Colour</p>
          <div class="mt-2 flex items-center gap-2">
            {#each hairColors as col (col)}
              <button
                type="button"
                aria-label={`Select hair colour ${col}`}
                onclick={() => progressStore.updateAvatar({ hairColor: col })}
                class="h-8 w-8 rounded-full border-2 transition-transform hover:scale-105 {avatar.hairColor ===
                col
                  ? 'border-blue-600 ring-2 ring-blue-300'
                  : 'border-white shadow-xs'}"
                style="background-color: {col}"
              ></button>
            {/each}
          </div>
        </div>
      </div>

      <!-- Unlockable Outfits -->
      <div>
        <p class="text-xs font-bold text-slate-700">Tech Outfits (Earned via Learning)</p>
        <div class="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
          {#each outfits as item (item.id)}
            {@const unlocked = item.isUnlocked(unlockCtx)}
            {@const selected = avatar.outfit === item.value}
            <button
              type="button"
              disabled={!unlocked}
              onclick={() =>
                unlocked &&
                progressStore.updateAvatar({
                  outfit: item.value as LearnerAvatarConfig['outfit'],
                })}
              class="flex items-center justify-between rounded-xl border px-3 py-2 text-left text-xs transition-colors {selected
                ? 'border-blue-600 bg-blue-50 font-bold text-blue-900'
                : unlocked
                  ? 'border-slate-200 bg-white text-slate-800 hover:bg-slate-50'
                  : 'cursor-not-allowed border-slate-100 bg-slate-50/70 text-slate-400'}"
            >
              <div>
                <p class="font-semibold">{item.label}</p>
                <p class="text-[10px] text-slate-500">{item.unlockReason}</p>
              </div>
              {#if selected}
                <CheckCircle2 class="h-4 w-4 shrink-0 text-blue-600" />
              {:else if !unlocked}
                <Lock class="h-3.5 w-3.5 shrink-0 text-slate-400" />
              {/if}
            </button>
          {/each}
        </div>
      </div>

      <!-- Unlockable Accessories -->
      <div>
        <p class="text-xs font-bold text-slate-700">Accessories &amp; Gear</p>
        <div class="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
          {#each accessories as item (item.id)}
            {@const unlocked = item.isUnlocked(unlockCtx)}
            {@const selected = avatar.accessory === item.value}
            <button
              type="button"
              disabled={!unlocked}
              onclick={() =>
                unlocked &&
                progressStore.updateAvatar({
                  accessory: item.value as LearnerAvatarConfig['accessory'],
                })}
              class="flex items-center justify-between rounded-xl border px-3 py-2 text-left text-xs transition-colors {selected
                ? 'border-blue-600 bg-blue-50 font-bold text-blue-900'
                : unlocked
                  ? 'border-slate-200 bg-white text-slate-800 hover:bg-slate-50'
                  : 'cursor-not-allowed border-slate-100 bg-slate-50/70 text-slate-400'}"
            >
              <div>
                <p class="font-semibold">{item.label}</p>
                <p class="text-[10px] text-slate-500">{item.unlockReason}</p>
              </div>
              {#if selected}
                <CheckCircle2 class="h-4 w-4 shrink-0 text-blue-600" />
              {:else if !unlocked}
                <Lock class="h-3.5 w-3.5 shrink-0 text-slate-400" />
              {/if}
            </button>
          {/each}
        </div>
      </div>
    </div>
  </div>
</section>
