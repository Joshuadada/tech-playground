import { describe, it, expect } from 'vitest'
import {
  computeLevelProgress,
  COSMETIC_REWARDS,
  evaluateSkillTree,
  processLearningEvent,
  type XpLedger,
} from './gamification-engine'

describe('Gamification Engine (XP, Idempotency, Levels, Cosmetics & Skill Trees)', () => {
  it('awards XP accurately and strictly prevents duplicate rewards for the same event key', () => {
    const initial: XpLedger = { totalXp: 0, awardedEventKeys: [] }

    const first = processLearningEvent(initial, {
      type: 'lesson_completed',
      targetId: 'prog-1-algorithms',
    })
    expect(first.wasDuplicate).toBe(false)
    expect(first.awardedXp).toBe(100)
    expect(first.nextLedger.totalXp).toBe(100)

    // Replaying the exact same lesson completion must award 0 XP
    const duplicate = processLearningEvent(first.nextLedger, {
      type: 'lesson_completed',
      targetId: 'prog-1-algorithms',
    })
    expect(duplicate.wasDuplicate).toBe(true)
    expect(duplicate.awardedXp).toBe(0)
    expect(duplicate.nextLedger.totalXp).toBe(100)
  })

  it('computes accurate level thresholds and progress percentages', () => {
    const lvl1 = computeLevelProgress(0)
    expect(lvl1.level).toBe(1)
    expect(lvl1.title).toBe('Tech Explorer')
    expect(lvl1.xpToNext).toBe(200)

    const lvl2 = computeLevelProgress(350)
    expect(lvl2.level).toBe(2)
    expect(lvl2.title).toBe('Code Apprentice')
    expect(lvl2.progressPercent).toBe(50)

    const maxLvl = computeLevelProgress(2500)
    expect(maxLvl.level).toBe(6)
    expect(maxLvl.progressPercent).toBe(100)
    expect(maxLvl.nextLevelXp).toBeNull()
  })

  it('unlocks cosmetic avatar rewards based on genuine learning progress', () => {
    const starter = COSMETIC_REWARDS.filter((r) =>
      r.isUnlocked({ totalXp: 0, completedLessons: 0, completedProjects: 0 })
    )
    expect(starter.map((r) => r.id)).toContain('outfit-navy-hoodie')
    expect(starter.map((r) => r.id)).not.toContain('outfit-amber-defender')

    const afterProject = COSMETIC_REWARDS.filter((r) =>
      r.isUnlocked({ totalXp: 250, completedLessons: 1, completedProjects: 1 })
    )
    expect(afterProject.map((r) => r.id)).toContain('outfit-amber-defender')
    expect(afterProject.map((r) => r.id)).toContain('outfit-violet-ai')
  })

  it('evaluates skill-tree mastery and prerequisite unlocks accurately', () => {
    const emptyTree = evaluateSkillTree([], 'programming')
    expect(emptyTree.find((n) => n.id === 'skill-algorithms')?.status).toBe('available')
    expect(emptyTree.find((n) => n.id === 'skill-variables')?.status).toBe('upcoming')

    const afterLesson1 = evaluateSkillTree(['prog-1-algorithms'], 'programming')
    expect(afterLesson1.find((n) => n.id === 'skill-algorithms')?.status).toBe('mastered')
    expect(afterLesson1.find((n) => n.id === 'skill-variables')?.status).toBe('available')
  })
})
