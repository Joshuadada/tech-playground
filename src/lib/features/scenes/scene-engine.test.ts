import { describe, it, expect } from 'vitest'
import { PROGRAMMING_LESSONS } from '$lib/domains/curriculum'
import {
  buildLessonScenes,
  clampSceneIndex,
  getSceneProgressPercent,
} from './scene-engine'
import { getVoiceProfileForDomain } from '$lib/features/voice/narration.svelte'

describe('Scene-Based Lesson Engine & Character Voice Profiles', () => {
  it('builds 5 focused scenes for a lesson and restricts XP awards strictly to mastery check', () => {
    const lesson = PROGRAMMING_LESSONS[0]!
    const scenes = buildLessonScenes(lesson)

    expect(scenes).toHaveLength(5)
    expect(scenes.map((s) => s.type)).toEqual(['hook', 'discover', 'experiment', 'check', 'summary'])

    // Watching narration or clicking Next on Hook/Discover/Summary must NOT award XP
    expect(scenes[0]!.awardsXpOnComplete).toBe(false)
    expect(scenes[1]!.awardsXpOnComplete).toBe(false)
    expect(scenes[2]!.awardsXpOnComplete).toBe(false)
    expect(scenes[3]!.awardsXpOnComplete).toBe(true)
    expect(scenes[4]!.awardsXpOnComplete).toBe(false)
  })

  it('clamps scene indices safely and computes accurate progress percentage', () => {
    expect(clampSceneIndex(-2, 5)).toBe(0)
    expect(clampSceneIndex(99, 5)).toBe(4)
    expect(getSceneProgressPercent(0, 5)).toBe(20)
    expect(getSceneProgressPercent(4, 5)).toBe(100)
  })

  it('assigns distinct voice profiles to each active technology domain', () => {
    expect(getVoiceProfileForDomain('programming').characterId).toBe('byte')
    expect(getVoiceProfileForDomain('ai-ml').characterId).toBe('aida')
    expect(getVoiceProfileForDomain('data-science').characterId).toBe('pixel')
    expect(getVoiceProfileForDomain('cybersecurity').characterId).toBe('shield')
  })
})
