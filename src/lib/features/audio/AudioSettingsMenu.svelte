<script lang="ts">
  import { page } from '$app/state'
  import { Volume2, VolumeX, Music, Sparkles, Mic, RotateCcw } from '@lucide/svelte'
  import {
    audioManager,
    type GameMusicTheme,
    type MusicIntensity,
  } from './audio-manager.svelte'

  let isOpen = $state(false)
  const settings = $derived(audioManager.settings)
  const activeThemeDef = $derived(audioManager.getActiveThemeDefinition())

  const musicThemes: Array<{ id: GameMusicTheme; label: string }> = [
    { id: 'nexus', label: 'Nexus' },
    { id: 'arcade-quest', label: 'Pixel Quest' },
    { id: 'programming', label: 'Code' },
    { id: 'ai-lab', label: 'AI Lab' },
    { id: 'data-observatory', label: 'Data' },
    { id: 'cyber-command', label: 'Cyber' },
  ]

  const intensities: Array<{ id: MusicIntensity; label: string }> = [
    { id: 'calm', label: 'Calm' },
    { id: 'active', label: 'Active' },
    { id: 'intense', label: 'Intense' },
  ]

  function handleWindowClick(event: MouseEvent): void {
    const target = event.target as HTMLElement | null
    if (isOpen && target && !target.closest('[data-audio-menu]')) {
      isOpen = false
    }
  }

  function handleKeyDown(event: KeyboardEvent): void {
    if (isOpen && event.key === 'Escape') {
      isOpen = false
    }
  }
</script>

<svelte:window onclick={handleWindowClick} onkeydown={handleKeyDown} />

<div class="relative" data-audio-menu>
  <button
    type="button"
    onclick={() => (isOpen = !isOpen)}
    aria-expanded={isOpen}
    aria-haspopup="dialog"
    aria-label="Audio & Voice Settings"
    class="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
  >
    {#if settings.masterMuted}
      <VolumeX class="h-3.5 w-3.5 text-amber-600" />
      <span class="hidden sm:inline">Muted</span>
    {:else}
      <Volume2 class="h-3.5 w-3.5 text-blue-600" />
      <span class="hidden sm:inline">Audio</span>
    {/if}
  </button>

  {#if isOpen}
    <div
      role="dialog"
      aria-label="Audio preferences"
      class="absolute right-0 z-50 mt-2 w-80 max-w-[calc(100vw-2rem)] rounded-2xl border border-slate-200 bg-white p-4 shadow-xl"
    >
      <div class="flex items-center justify-between border-b border-slate-100 pb-2.5">
        <div>
          <span class="block text-xs font-extrabold tracking-wide text-slate-900 uppercase">
            Sound & Game Music
          </span>
          <span class="block text-[10px] font-medium text-blue-600">
            {activeThemeDef.title}
          </span>
        </div>
        <button
          type="button"
          onclick={() => audioManager.toggleMasterMute()}
          class="rounded-lg px-2 py-1 text-[11px] font-semibold {settings.masterMuted
            ? 'bg-amber-100 text-amber-900'
            : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}"
        >
          {settings.masterMuted ? 'Unmute All' : 'Mute All'}
        </button>
      </div>

      <div class="mt-3 space-y-3 text-xs">
        <!-- Master Volume -->
        <label class="block space-y-1">
          <div class="flex items-center justify-between text-slate-700">
            <span class="font-semibold">Master Volume</span>
            <span class="text-[11px] text-slate-500">{Math.round(settings.masterVolume * 100)}%</span>
          </div>
          <input
            type="range"
            min="0"
            max="1"
            step="0.05"
            value={settings.masterVolume}
            oninput={(e) =>
              audioManager.updateSettings({
                masterVolume: Number((e.currentTarget as HTMLInputElement).value),
              })}
            class="w-full accent-blue-600"
          />
        </label>

        <!-- Sound Effects -->
        <div class="space-y-1">
          <div class="flex items-center justify-between">
            <span class="inline-flex items-center gap-1.5 font-semibold text-slate-700">
              <Sparkles class="h-3.5 w-3.5 text-cyan-600" />
              Sound Effects
            </span>
            <button
              type="button"
              onclick={() => audioManager.toggleSfxMute()}
              class="text-[11px] font-semibold {settings.sfxMuted
                ? 'text-slate-400'
                : 'text-blue-600'}"
            >
              {settings.sfxMuted ? 'Off' : 'On'}
            </button>
          </div>
          <input
            type="range"
            min="0"
            max="1"
            step="0.05"
            disabled={settings.sfxMuted || settings.masterMuted}
            value={settings.sfxVolume}
            oninput={(e) =>
              audioManager.updateSettings({
                sfxVolume: Number((e.currentTarget as HTMLInputElement).value),
              })}
            class="w-full accent-cyan-600 disabled:opacity-40"
          />
        </div>

        <!-- Character Narration Volume -->
        <div class="space-y-1">
          <div class="flex items-center justify-between">
            <span class="inline-flex items-center gap-1.5 font-semibold text-slate-700">
              <Mic class="h-3.5 w-3.5 text-purple-600" />
              Character Narration
            </span>
            <button
              type="button"
              onclick={() => audioManager.toggleVoiceMute()}
              class="text-[11px] font-semibold {settings.voiceMuted
                ? 'text-slate-400'
                : 'text-purple-600'}"
            >
              {settings.voiceMuted ? 'Muted' : 'On'}
            </button>
          </div>
          <input
            type="range"
            min="0"
            max="1"
            step="0.05"
            disabled={settings.voiceMuted || settings.masterMuted}
            value={settings.voiceVolume}
            oninput={(e) =>
              audioManager.updateSettings({
                voiceVolume: Number((e.currentTarget as HTMLInputElement).value),
              })}
            class="w-full accent-purple-600 disabled:opacity-40"
          />
        </div>

        <!-- Adaptive Game Music + World Theme Selector -->
        <div class="space-y-1.5">
          <div class="flex items-center justify-between">
            <span class="inline-flex items-center gap-1.5 font-semibold text-slate-700">
              <Music class="h-3.5 w-3.5 text-emerald-600" />
              Game Music
            </span>
            <div class="flex items-center gap-2">
              <button
                type="button"
                onclick={() => audioManager.setAutoTheme(!settings.autoTheme, page.url.pathname)}
                class="rounded px-1.5 py-0.5 text-[10px] font-bold {settings.autoTheme
                  ? 'bg-emerald-100 text-emerald-800'
                  : 'bg-slate-100 text-slate-500'}"
                title="Automatically match music to your current technology world"
              >
                {settings.autoTheme ? 'Auto World' : 'Manual'}
              </button>
              <button
                type="button"
                onclick={() => audioManager.toggleMusicMute()}
                class="text-[11px] font-semibold {settings.musicMuted
                  ? 'text-slate-400'
                  : 'text-emerald-600'}"
              >
                {settings.musicMuted ? 'Off' : 'On'}
              </button>
            </div>
          </div>

          <input
            type="range"
            min="0"
            max="1"
            step="0.05"
            disabled={settings.musicMuted || settings.masterMuted}
            value={settings.musicVolume}
            oninput={(e) =>
              audioManager.updateSettings({
                musicVolume: Number((e.currentTarget as HTMLInputElement).value),
              })}
            class="w-full accent-emerald-600 disabled:opacity-40"
          />

          <div class="grid grid-cols-3 gap-1 pt-0.5" role="group" aria-label="Game music theme">
            {#each musicThemes as theme (theme.id)}
              <button
                type="button"
                onclick={() => audioManager.setMusicTheme(theme.id)}
                class="rounded-lg px-2 py-1 text-[11px] font-semibold transition-colors {audioManager.activeTheme ===
                theme.id
                  ? 'bg-emerald-600 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}"
              >
                {theme.label}
              </button>
            {/each}
          </div>

          <!-- Adaptive Intensity Layers -->
          <div class="flex items-center justify-between pt-1">
            <span class="text-[11px] font-semibold text-slate-500">Intensity</span>
            <div class="flex gap-1" role="group" aria-label="Music intensity">
              {#each intensities as level (level.id)}
                <button
                  type="button"
                  onclick={() => audioManager.setIntensity(level.id)}
                  class="rounded-md px-2 py-0.5 text-[10px] font-bold transition-colors {settings.intensity ===
                  level.id
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}"
                >
                  {level.label}
                </button>
              {/each}
            </div>
          </div>
        </div>
      </div>

      <div class="mt-3 flex items-center justify-between border-t border-slate-100 pt-2.5">
        <div class="flex items-center gap-1.5">
          <button
            type="button"
            onclick={() => audioManager.playSfx('xp')}
            class="rounded-lg bg-blue-50 px-2.5 py-1 text-[11px] font-semibold text-blue-700 transition-colors hover:bg-blue-100"
          >
            Test Coin
          </button>
          <button
            type="button"
            onclick={() => audioManager.playSfx('celebrate')}
            class="rounded-lg bg-amber-50 px-2.5 py-1 text-[11px] font-semibold text-amber-800 transition-colors hover:bg-amber-100"
          >
            Fanfare
          </button>
        </div>

        <button
          type="button"
          onclick={() => audioManager.restoreDefaults(page.url.pathname)}
          class="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-medium text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-800"
        >
          <RotateCcw class="h-3 w-3" />
          <span>Restore Defaults</span>
        </button>
      </div>
    </div>
  {/if}
</div>
