import { safeStorage } from '$lib/utils/storage'
import { narrationService } from '$lib/features/voice/narration.svelte'
import {
  SOUNDTRACK_THEMES,
  resolveThemeForPathname,
  type GameMusicTheme,
  type MusicIntensity,
} from './soundtrack-themes'

export type { GameMusicTheme, MusicIntensity }

export type SoundEffectType =
  | 'click'
  | 'transition'
  | 'correct'
  | 'incorrect'
  | 'hint'
  | 'run'
  | 'xp'
  | 'celebrate'
  | 'level_up'
  | 'pip_hello'
  | 'territory_unlock'
  | 'mission_complete'
  | 'build_complete'
  | 'bridge_complete'
  | 'character_react'

export interface AudioSettings {
  masterVolume: number
  masterMuted: boolean
  sfxVolume: number
  sfxMuted: boolean
  musicVolume: number
  musicMuted: boolean
  musicTheme: GameMusicTheme
  autoTheme: boolean
  intensity: MusicIntensity
  voiceVolume: number
  voiceMuted: boolean
}

const AUDIO_PREFS_KEY = 'tech_playground_game_audio_v3'

export const DEFAULT_AUDIO_SETTINGS: AudioSettings = {
  masterVolume: 0.75,
  masterMuted: false,
  sfxVolume: 0.7,
  sfxMuted: false,
  musicVolume: 0.3,
  musicMuted: false,
  musicTheme: 'nexus',
  autoTheme: true,
  intensity: 'active',
  voiceVolume: 0.9,
  voiceMuted: false,
}

/**
 * Central procedural Web Audio API soundtrack and sound-effect manager.
 * Supports The Nexus Theme, context-aware environment themes, smooth gain crossfading,
 * adaptive intensity layers, automatic narration ducking, and persisted preferences.
 */
class AudioManager {
  settings = $state<AudioSettings>({ ...DEFAULT_AUDIO_SETTINGS })
  activeTheme = $state<GameMusicTheme>('nexus')
  isAmbientPlaying = $state<boolean>(false)

  private ctx: AudioContext | null = null
  private musicBusGain: GainNode | null = null
  private loopTimer: ReturnType<typeof setInterval> | null = null
  private crossfadeTimer: ReturnType<typeof setTimeout> | null = null
  private stepIndex = 0
  private lastPlayedAt: Record<string, number> = {}
  private hasUserGesture = false

  hydrate(): void {
    if (typeof window === 'undefined') return
    const saved = safeStorage.get<Partial<AudioSettings>>({
      key: AUDIO_PREFS_KEY,
      version: 1,
      fallback: DEFAULT_AUDIO_SETTINGS,
    })
    const merged: AudioSettings = { ...DEFAULT_AUDIO_SETTINGS, ...saved }
    if (!SOUNDTRACK_THEMES[merged.musicTheme]) {
      merged.musicTheme = 'nexus'
    }
    this.settings = merged
    if (!merged.autoTheme) {
      this.activeTheme = merged.musicTheme
    }
    this.syncVoiceSettings()
  }

  unlockOnUserGesture(): void {
    this.hasUserGesture = true
    if (!this.settings.masterMuted && !this.settings.musicMuted && !this.isAmbientPlaying) {
      this.startAmbientLoop()
    }
  }

  getActiveThemeDefinition() {
    return SOUNDTRACK_THEMES[this.activeTheme] ?? SOUNDTRACK_THEMES.nexus
  }

  getEffectiveVoiceVolume(): number {
    if (this.settings.masterMuted || this.settings.voiceMuted) return 0
    return Math.max(0, Math.min(1, this.settings.masterVolume * this.settings.voiceVolume))
  }

  private persist(): void {
    safeStorage.set(AUDIO_PREFS_KEY, $state.snapshot(this.settings), 1)
  }

  private syncVoiceSettings(): void {
    const shouldMuteVoice = this.settings.masterMuted || this.settings.voiceMuted
    if (narrationService.prefs.muted !== shouldMuteVoice) {
      narrationService.prefs = { ...narrationService.prefs, muted: shouldMuteVoice }
      if (shouldMuteVoice) {
        narrationService.stop()
      }
    }
    narrationService.setVolume(this.getEffectiveVoiceVolume())
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
    if (!AudioCtx) return null
    try {
      if (!this.ctx) {
        this.ctx = new AudioCtx()
      }
      if (!this.musicBusGain) {
        this.musicBusGain = this.ctx.createGain()
        this.musicBusGain.gain.setValueAtTime(1, this.ctx.currentTime)
        this.musicBusGain.connect(this.ctx.destination)
      }
      if (this.ctx.state === 'suspended') {
        void this.ctx.resume()
      }
      return this.ctx
    } catch {
      return null
    }
  }

  private getEffectiveSfxGain(): number {
    if (this.settings.masterMuted || this.settings.sfxMuted) return 0
    return Math.max(0, Math.min(1, this.settings.masterVolume * this.settings.sfxVolume))
  }

  private getEffectiveMusicGain(): number {
    if (this.settings.masterMuted || this.settings.musicMuted) return 0
    // Smoothly duck background music whenever Pip or a guide is speaking
    const duckFactor = narrationService.status === 'speaking' ? 0.3 : 1.0
    return Math.max(
      0,
      Math.min(0.14, this.settings.masterVolume * this.settings.musicVolume * 0.14 * duckFactor)
    )
  }

  private playTone(
    ctx: AudioContext,
    freq: number,
    startOffset: number,
    duration: number,
    gainLevel: number,
    wave: OscillatorType = 'sine',
    slideToFreq?: number,
    cutoffHz?: number,
    destination?: AudioNode
  ): void {
    const now = ctx.currentTime + startOffset
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()

    osc.type = wave
    osc.frequency.setValueAtTime(freq, now)
    if (slideToFreq) {
      osc.frequency.exponentialRampToValueAtTime(slideToFreq, now + duration)
    }

    gain.gain.setValueAtTime(0.0001, now)
    gain.gain.linearRampToValueAtTime(gainLevel, now + 0.018)
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration)

    const target = destination ?? ctx.destination
    if (cutoffHz) {
      const filter = ctx.createBiquadFilter()
      filter.type = 'lowpass'
      filter.frequency.setValueAtTime(cutoffHz, now)
      osc.connect(filter)
      filter.connect(gain)
    } else {
      osc.connect(gain)
    }
    gain.connect(target)

    osc.start(now)
    osc.stop(now + duration + 0.025)
  }

  playSfx(effect: SoundEffectType): void {
    const gain = this.getEffectiveSfxGain()
    if (gain <= 0.001) return

    const nowMs = Date.now()
    if (nowMs - (this.lastPlayedAt[effect] ?? 0) < 90) return
    this.lastPlayedAt[effect] = nowMs

    const ctx = this.ensureContext()
    if (!ctx) return

    const level = gain * 0.22

    switch (effect) {
      case 'click':
        // Playful retro jump-pop pitch sweep
        this.playTone(ctx, 380, 0, 0.065, level * 0.45, 'square', 680, 1800)
        break
      case 'transition':
        // Bouncy retro pipe/portal swoosh
        this.playTone(ctx, 440, 0, 0.08, level * 0.5, 'triangle', 659.25, 1600)
        break
      case 'hint':
        // Friendly retro question-block chime
        this.playTone(ctx, 523.25, 0, 0.08, level * 0.6, 'square', undefined, 1600)
        this.playTone(ctx, 783.99, 0.07, 0.14, level * 0.65, 'triangle')
        break
      case 'run':
        // Crisp arcade start-engine blip
        this.playTone(ctx, 392, 0, 0.06, level * 0.52, 'square', undefined, 1500)
        this.playTone(ctx, 523.25, 0.055, 0.09, level * 0.58, 'square', undefined, 1600)
        break
      case 'correct':
        // Joyful retro power-up 3-note arpeggio
        this.playTone(ctx, 523.25, 0, 0.07, level * 0.65, 'square', undefined, 1700)
        this.playTone(ctx, 659.25, 0.065, 0.07, level * 0.68, 'square', undefined, 1700)
        this.playTone(ctx, 783.99, 0.13, 0.15, level * 0.72, 'triangle')
        break
      case 'incorrect':
        // Soft retro bump (warm and encouraging, never harsh)
        this.playTone(ctx, 280, 0, 0.11, level * 0.5, 'triangle', 210, 900)
        break
      case 'xp':
        // Crisp coin-style double-ping chime (original B5 -> E6 arcade sparkle)
        this.playTone(ctx, 987.77, 0, 0.075, level * 0.62, 'square', undefined, 2200)
        this.playTone(ctx, 1318.51, 0.07, 0.22, level * 0.68, 'square', undefined, 2200)
        break
      case 'pip_hello':
      case 'character_react':
        this.playTone(ctx, 659.25, 0, 0.065, level * 0.55, 'triangle', 880)
        this.playTone(ctx, 1046.5, 0.065, 0.12, level * 0.6, 'sine')
        break
      case 'territory_unlock':
      case 'bridge_complete':
        this.playTone(ctx, 523.25, 0, 0.08, level * 0.62, 'square', undefined, 1700)
        this.playTone(ctx, 659.25, 0.075, 0.08, level * 0.66, 'square', undefined, 1700)
        this.playTone(ctx, 783.99, 0.15, 0.08, level * 0.7, 'square', undefined, 1800)
        this.playTone(ctx, 1046.5, 0.225, 0.22, level * 0.76, 'triangle')
        break
      case 'build_complete':
      case 'mission_complete':
        this.playTone(ctx, 523.25, 0, 0.08, level * 0.65, 'square', undefined, 1800)
        this.playTone(ctx, 659.25, 0.075, 0.08, level * 0.68, 'square', undefined, 1800)
        this.playTone(ctx, 783.99, 0.15, 0.08, level * 0.72, 'square', undefined, 1800)
        this.playTone(ctx, 1046.5, 0.23, 0.26, level * 0.8, 'triangle')
        break
      case 'celebrate':
      case 'level_up':
        // Triumphant retro-arcade stage-clear fanfare (original ascending motif)
        this.playTone(ctx, 523.25, 0, 0.08, level * 0.68, 'square', undefined, 1900)
        this.playTone(ctx, 659.25, 0.08, 0.08, level * 0.7, 'square', undefined, 1900)
        this.playTone(ctx, 783.99, 0.16, 0.08, level * 0.74, 'square', undefined, 1900)
        this.playTone(ctx, 1046.5, 0.24, 0.12, level * 0.78, 'square', undefined, 2000)
        this.playTone(ctx, 783.99, 0.36, 0.08, level * 0.72, 'square', undefined, 1900)
        this.playTone(ctx, 1046.5, 0.44, 0.32, level * 0.85, 'triangle')
        break
    }
  }

  private playMusicStep(): void {
    const level = this.getEffectiveMusicGain()
    if (level <= 0.0005) {
      this.stopAmbient()
      return
    }
    const ctx = this.ensureContext()
    if (!ctx || ctx.state !== 'running' || !this.musicBusGain) return

    const pattern = this.getActiveThemeDefinition()
    const idx = this.stepIndex % pattern.bassNotes.length
    this.stepIndex += 1

    // Gentle orchestral-like warm pad accent on bar downbeats (step 0 and step 8)
    if (idx === 0 || idx === 8) {
      for (const note of pattern.padChord) {
        this.playTone(ctx, note, 0, 1.4, level * 0.24, 'sine', undefined, 520, this.musicBusGain)
      }
    }

    const bass = pattern.bassNotes[idx]
    if (bass) {
      this.playTone(ctx, bass, 0, 0.28, level * 0.82, 'sine', undefined, 340, this.musicBusGain)
    }

    // Active & Intense layers include melodic lead
    if (this.settings.intensity !== 'calm') {
      const melody = pattern.melodyNotes[idx]
      if (melody) {
        this.playTone(
          ctx,
          melody,
          0.01,
          0.24,
          level * 0.58,
          pattern.melodyWave,
          undefined,
          pattern.cutoffHz,
          this.musicBusGain
        )
      }
    }

    // Intense layer (or challenge theme) adds crystalline sparkle overtones
    if (this.settings.intensity === 'intense' || this.activeTheme === 'challenge') {
      const sparkle = pattern.sparkleNotes[idx]
      if (sparkle) {
        this.playTone(
          ctx,
          sparkle,
          0.02,
          0.18,
          level * 0.34,
          'sine',
          undefined,
          1400,
          this.musicBusGain
        )
      }
    }
  }

  private startAmbientLoop(): void {
    if (typeof window === 'undefined') return
    const targetGain = this.getEffectiveMusicGain()
    if (targetGain <= 0.0005) {
      this.stopAmbient()
      return
    }

    const ctx = this.ensureContext()
    if (!ctx || !this.musicBusGain) return

    this.clearLoopOnly()
    const pattern = this.getActiveThemeDefinition()
    this.musicBusGain.gain.setValueAtTime(0.01, ctx.currentTime)
    this.musicBusGain.gain.linearRampToValueAtTime(1, ctx.currentTime + 0.45)

    this.isAmbientPlaying = true
    this.playMusicStep()
    this.loopTimer = setInterval(() => {
      this.playMusicStep()
    }, pattern.stepMs)
  }

  private crossfadeToTheme(nextTheme: GameMusicTheme): void {
    if (nextTheme === this.activeTheme) return

    if (!this.isAmbientPlaying || !this.ctx || !this.musicBusGain) {
      this.activeTheme = nextTheme
      return
    }

    if (this.crossfadeTimer) {
      clearTimeout(this.crossfadeTimer)
    }

    const now = this.ctx.currentTime
    this.musicBusGain.gain.cancelScheduledValues(now)
    this.musicBusGain.gain.setValueAtTime(Math.max(0.01, this.musicBusGain.gain.value), now)
    this.musicBusGain.gain.linearRampToValueAtTime(0.01, now + 0.3)

    this.crossfadeTimer = setTimeout(() => {
      this.crossfadeTimer = null
      this.activeTheme = nextTheme
      this.stepIndex = 0
      if (!this.settings.masterMuted && !this.settings.musicMuted) {
        this.startAmbientLoop()
      }
    }, 310)
  }

  /**
   * Synchronises background music with the current SvelteKit route when autoTheme is enabled.
   * Never restarts the track if the new route stays in the same musical environment.
   */
  syncThemeForPathname(pathname: string): void {
    if (!this.settings.autoTheme) return
    const targetTheme = resolveThemeForPathname(pathname)
    if (targetTheme !== this.activeTheme) {
      this.crossfadeToTheme(targetTheme)
    }
  }

  private clearLoopOnly(): void {
    if (this.loopTimer) {
      clearInterval(this.loopTimer)
      this.loopTimer = null
    }
  }

  private updateAmbientState(): void {
    if (this.settings.masterMuted || this.settings.musicMuted) {
      this.stopAmbient()
      return
    }
    if (this.hasUserGesture && !this.isAmbientPlaying) {
      this.startAmbientLoop()
    }
  }

  stopAmbient(): void {
    this.clearLoopOnly()
    if (this.crossfadeTimer) {
      clearTimeout(this.crossfadeTimer)
      this.crossfadeTimer = null
    }
    this.isAmbientPlaying = false
  }

  updateSettings(partial: Partial<AudioSettings>): void {
    this.settings = { ...this.settings, ...partial }
    this.syncVoiceSettings()
    this.updateAmbientState()
    this.persist()
  }

  setMusicTheme(theme: GameMusicTheme): void {
    this.hasUserGesture = true
    this.settings = {
      ...this.settings,
      musicTheme: theme,
      autoTheme: false,
      musicMuted: false,
      masterMuted: false,
    }
    this.syncVoiceSettings()
    this.crossfadeToTheme(theme)
    if (!this.isAmbientPlaying) {
      this.startAmbientLoop()
    }
    this.persist()
  }

  setAutoTheme(enabled: boolean, currentPathname?: string): void {
    this.settings = { ...this.settings, autoTheme: enabled }
    if (enabled && currentPathname) {
      this.syncThemeForPathname(currentPathname)
    }
    this.persist()
  }

  setIntensity(intensity: MusicIntensity): void {
    this.updateSettings({ intensity })
  }

  restoreDefaults(currentPathname?: string): void {
    this.settings = { ...DEFAULT_AUDIO_SETTINGS }
    this.syncVoiceSettings()
    if (currentPathname) {
      this.syncThemeForPathname(currentPathname)
    } else {
      this.crossfadeToTheme('nexus')
    }
    this.updateAmbientState()
    this.persist()
  }

  toggleMasterMute(): void {
    this.hasUserGesture = true
    this.updateSettings({ masterMuted: !this.settings.masterMuted })
  }

  toggleSfxMute(): void {
    this.hasUserGesture = true
    this.updateSettings({ sfxMuted: !this.settings.sfxMuted })
  }

  toggleMusicMute(): void {
    this.hasUserGesture = true
    this.updateSettings({ musicMuted: !this.settings.musicMuted })
  }

  toggleVoiceMute(): void {
    this.hasUserGesture = true
    this.updateSettings({ voiceMuted: !this.settings.voiceMuted })
  }
}

export const audioManager = new AudioManager()
