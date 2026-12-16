import { describe, it, expect, beforeEach } from 'vitest'
import { experienceBus } from './event-bus'
import { notificationStore } from '$lib/features/notifications/notification-store.svelte'
import { audioManager, DEFAULT_AUDIO_SETTINGS } from '$lib/features/audio/audio-manager.svelte'
import {
  SOUNDTRACK_THEMES,
  resolveThemeForPathname,
} from '$lib/features/audio/soundtrack-themes'

describe('Shared Experience Event Bus, Notifications & Audio Manager', () => {
  beforeEach(() => {
    notificationStore.clearAll()
    notificationStore.dismissCelebration()
    audioManager.updateSettings({ ...DEFAULT_AUDIO_SETTINGS })
  })

  it('delivers typed events on experienceBus and stops after unsubscribe', () => {
    const received: string[] = []
    const unsub = experienceBus.subscribe((evt) => received.push(evt.type))

    experienceBus.emit({ type: 'ui_sound', effect: 'click' })
    expect(received).toEqual(['ui_sound'])

    unsub()
    experienceBus.emit({ type: 'ui_sound', effect: 'correct' })
    expect(received).toEqual(['ui_sound'])
  })

  it('deduplicates rapid identical toasts and caps visible stack to 3', () => {
    const first = notificationStore.push({
      category: 'xp',
      title: '+50 XP Earned',
      dedupeKey: 'dup-test',
      durationMs: 0,
    })
    const duplicate = notificationStore.push({
      category: 'xp',
      title: '+50 XP Earned',
      dedupeKey: 'dup-test',
      durationMs: 0,
    })

    expect(first).not.toBeNull()
    expect(duplicate).toBeNull()
    expect(notificationStore.toasts).toHaveLength(1)

    notificationStore.push({ category: 'info', title: 'Toast 2', dedupeKey: 't2', durationMs: 0 })
    notificationStore.push({ category: 'info', title: 'Toast 3', dedupeKey: 't3', durationMs: 0 })
    notificationStore.push({ category: 'info', title: 'Toast 4', dedupeKey: 't4', durationMs: 0 })

    expect(notificationStore.toasts).toHaveLength(3)
    expect(notificationStore.toasts.map((t) => t.title)).toEqual(['Toast 2', 'Toast 3', 'Toast 4'])
  })

  it('manages independent audio channel toggles, Nexus Theme, intensity, and defaults safely', () => {
    expect(audioManager.settings.sfxMuted).toBe(false)
    expect(audioManager.settings.musicMuted).toBe(false)
    expect(audioManager.settings.musicTheme).toBe('nexus')
    expect(SOUNDTRACK_THEMES.nexus.title).toBe('The Nexus Theme')

    // Context-aware route mapping keeps identical theme within the same world
    expect(resolveThemeForPathname('/')).toBe('nexus')
    expect(resolveThemeForPathname('/explore')).toBe('nexus')
    expect(resolveThemeForPathname('/learn/programming')).toBe('programming')
    expect(resolveThemeForPathname('/learn/programming/programming-foundations/loops')).toBe(
      'programming'
    )
    expect(resolveThemeForPathname('/playground/programming')).toBe('programming')
    expect(resolveThemeForPathname('/learn/artificial-intelligence')).toBe('ai-lab')
    expect(resolveThemeForPathname('/playground/ai/visual-ai-builder')).toBe('ai-lab')
    expect(resolveThemeForPathname('/learn/data-science')).toBe('data-observatory')
    expect(resolveThemeForPathname('/learn/cybersecurity')).toBe('cyber-command')
    expect(resolveThemeForPathname('/projects/solve-xor-puzzle')).toBe('creator-hq')

    audioManager.setMusicTheme('ai-lab')
    expect(audioManager.activeTheme).toBe('ai-lab')
    expect(audioManager.settings.autoTheme).toBe(false)

    audioManager.setIntensity('intense')
    expect(audioManager.settings.intensity).toBe('intense')

    audioManager.restoreDefaults('/')
    expect(audioManager.settings.autoTheme).toBe(true)
    expect(audioManager.activeTheme).toBe('nexus')

    // Calling playSfx in jsdom/SSR environment must never throw
    expect(() => audioManager.playSfx('territory_unlock')).not.toThrow()
    expect(() => audioManager.playSfx('mission_complete')).not.toThrow()
  })
})
