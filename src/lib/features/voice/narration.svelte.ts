import { safeStorage } from '$lib/utils/storage'

export type VoiceCharacterId = 'byte' | 'aida' | 'pixel' | 'shield' | 'pip'

export interface CharacterVoiceProfile {
  characterId: VoiceCharacterId
  label: string
  basePitch: number
  baseRate: number
  preferredVoiceHints: string[]
}

export interface AudioPreferences {
  muted: boolean
  rate: number
  showCaptions: boolean
}

const PREFS_STORAGE_KEY = 'tech_playground_audio_prefs_v1'

const DEFAULT_AUDIO_PREFS: AudioPreferences = {
  muted: false,
  rate: 1.0,
  showCaptions: true,
}

export const CHARACTER_VOICE_PROFILES: Record<VoiceCharacterId, CharacterVoiceProfile> = {
  byte: {
    characterId: 'byte',
    label: 'BYTE (Clear & Energetic)',
    basePitch: 0.96,
    baseRate: 1.0,
    preferredVoiceHints: ['daniel', 'david', 'google uk english male', 'male'],
  },
  aida: {
    characterId: 'aida',
    label: 'AIDA (Warm & Thoughtful)',
    basePitch: 1.1,
    baseRate: 0.98,
    preferredVoiceHints: ['samantha', 'zira', 'google uk english female', 'female'],
  },
  pixel: {
    characterId: 'pixel',
    label: 'PIXEL (Bright & Curious)',
    basePitch: 1.16,
    baseRate: 1.04,
    preferredVoiceHints: ['victoria', 'aria', 'google us english', 'female'],
  },
  shield: {
    characterId: 'shield',
    label: 'SHIELD (Calm & Steady)',
    basePitch: 0.88,
    baseRate: 0.94,
    preferredVoiceHints: ['alex', 'george', 'mark', 'male'],
  },
  pip: {
    characterId: 'pip',
    label: 'Pip (Playful Companion)',
    basePitch: 1.24,
    baseRate: 1.06,
    preferredVoiceHints: ['google us english', 'samantha', 'zira'],
  },
}

export function getVoiceProfileForDomain(domainId: string): CharacterVoiceProfile {
  if (domainId === 'programming') return CHARACTER_VOICE_PROFILES.byte
  if (domainId === 'ai-ml') return CHARACTER_VOICE_PROFILES.aida
  if (domainId === 'data-science') return CHARACTER_VOICE_PROFILES.pixel
  if (domainId === 'cybersecurity') return CHARACTER_VOICE_PROFILES.shield
  return CHARACTER_VOICE_PROFILES.pip
}

class NarrationService {
  status = $state<'idle' | 'speaking' | 'paused'>('idle')
  activeText = $state<string>('')
  activeCharacterId = $state<VoiceCharacterId>('pip')
  isSupported = $state<boolean>(false)
  prefs = $state<AudioPreferences>({ ...DEFAULT_AUDIO_PREFS })

  constructor() {
    if (typeof window !== 'undefined') {
      this.isSupported = 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined'
      this.prefs = safeStorage.get<AudioPreferences>({
        key: PREFS_STORAGE_KEY,
        version: 1,
        fallback: DEFAULT_AUDIO_PREFS,
      })
    }
  }

  private persistPrefs(): void {
    safeStorage.set(PREFS_STORAGE_KEY, $state.snapshot(this.prefs), 1)
  }

  private pickVoice(profile: CharacterVoiceProfile): SpeechSynthesisVoice | null {
    if (!this.isSupported || typeof window === 'undefined') return null
    const voices = window.speechSynthesis.getVoices()
    if (!voices || voices.length === 0) return null

    const englishVoices = voices.filter((v) => v.lang.toLowerCase().startsWith('en'))
    const pool = englishVoices.length > 0 ? englishVoices : voices

    for (const hint of profile.preferredVoiceHints) {
      const match = pool.find((v) => v.name.toLowerCase().includes(hint))
      if (match) return match
    }
    return pool[0] ?? null
  }

  speak(text: string, characterId: VoiceCharacterId = 'pip'): void {
    this.activeText = text
    this.activeCharacterId = characterId

    if (this.prefs.muted) {
      this.status = 'idle'
      return
    }

    if (!this.isSupported || typeof window === 'undefined') {
      // Graceful fallback: captions remain visible even when speech synthesis is unavailable
      this.status = 'idle'
      return
    }

    try {
      window.speechSynthesis.cancel()
      const profile = CHARACTER_VOICE_PROFILES[characterId] ?? CHARACTER_VOICE_PROFILES.pip
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.pitch = profile.basePitch
      utterance.rate = Math.max(0.6, Math.min(1.6, profile.baseRate * this.prefs.rate))

      const voice = this.pickVoice(profile)
      if (voice) utterance.voice = voice

      utterance.onstart = () => {
        this.status = 'speaking'
      }
      utterance.onpause = () => {
        this.status = 'paused'
      }
      utterance.onresume = () => {
        this.status = 'speaking'
      }
      utterance.onend = () => {
        this.status = 'idle'
      }
      utterance.onerror = () => {
        this.status = 'idle'
      }

      this.status = 'speaking'
      window.speechSynthesis.speak(utterance)
    } catch {
      this.status = 'idle'
    }
  }

  pause(): void {
    if (this.isSupported && typeof window !== 'undefined' && this.status === 'speaking') {
      window.speechSynthesis.pause()
      this.status = 'paused'
    }
  }

  resume(): void {
    if (this.isSupported && typeof window !== 'undefined' && this.status === 'paused') {
      window.speechSynthesis.resume()
      this.status = 'speaking'
    }
  }

  stop(): void {
    if (this.isSupported && typeof window !== 'undefined') {
      window.speechSynthesis.cancel()
    }
    this.status = 'idle'
  }

  toggleMute(): void {
    this.prefs = { ...this.prefs, muted: !this.prefs.muted }
    if (this.prefs.muted) {
      this.stop()
    }
    this.persistPrefs()
  }

  setRate(rate: number): void {
    this.prefs = { ...this.prefs, rate }
    this.persistPrefs()
  }

  toggleCaptions(): void {
    this.prefs = { ...this.prefs, showCaptions: !this.prefs.showCaptions }
    this.persistPrefs()
  }
}

export const narrationService = new NarrationService()
