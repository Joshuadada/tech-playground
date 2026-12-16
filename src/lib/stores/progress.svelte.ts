import {
  ACHIEVEMENT_DEFINITIONS,
  INITIAL_USER_PROGRESS,
  type AchievementId,
  type PersistedUserData,
} from '../types/progress'
import type { ActiveDomainId } from '../types/domain'
import {
  DEFAULT_LEARNER_AVATAR,
  XP_RULES,
  computeLevelProgress,
  processLearningEvent,
  type LearnerAvatarConfig,
  type LearningEvent,
} from '../features/gamification/gamification-engine'
import { getGuideByDomain } from '../features/characters/character-registry'
import { experienceBus } from '../features/experience/event-bus'
import { safeStorage } from '../utils/storage'

const STORAGE_KEY = 'ai_playground_user_progress_v1'
const SCHEMA_VERSION = 4

const MODULE_ACHIEVEMENT_MAP: Record<string, AchievementId> = {
  // Programming Foundations
  'prog-1-algorithms': 'logic-architect',
  'prog-2-variables': 'logic-architect',
  'prog-4-loops': 'loop-master',
  'prog-5-functions': 'loop-master',
  // AI & Machine Learning
  'module-0-intro-ai': 'data-explorer',
  'module-2-data': 'pattern-finder',
  'module-1-neurons': 'network-explorer',
  'module-3-training': 'ai-trainer',
  'module-5-pipelines': 'prediction-detective',
  // Data Foundations
  'data-1-tables': 'data-detective',
  'data-2-charts': 'data-detective',
  'data-3-sql': 'sql-navigator',
  // Cybersecurity
  'cyber-1-passwords': 'cyber-guardian',
  'cyber-2-phishing': 'cyber-guardian',
  'cyber-3-encryption': 'cyber-guardian',
}

class ProgressStore {
  data = $state<PersistedUserData>(this.loadInitial())
  showDemoActivities = $state<boolean>(true)
  resetCounter = $state<number>(0)
  isOnboardingOpen = $state<boolean>(false)

  private loadInitial(): PersistedUserData {
    if (typeof window === 'undefined') {
      return {
        ...INITIAL_USER_PROGRESS,
        xpLedger: { totalXp: 0, awardedEventKeys: [] },
        avatar: { ...DEFAULT_LEARNER_AVATAR },
      }
    }
    return safeStorage.get<PersistedUserData>({
      key: STORAGE_KEY,
      version: SCHEMA_VERSION,
      fallback: {
        ...INITIAL_USER_PROGRESS,
        xpLedger: { totalXp: 0, awardedEventKeys: [] },
        avatar: { ...DEFAULT_LEARNER_AVATAR },
      },
      migrate: (oldData: unknown, oldVersion: number) => {
        if (oldVersion < 1 || !oldData || typeof oldData !== 'object') {
          return {
            ...INITIAL_USER_PROGRESS,
            xpLedger: { totalXp: 0, awardedEventKeys: [] },
            avatar: { ...DEFAULT_LEARNER_AVATAR },
          }
        }
        const partial = oldData as Partial<PersistedUserData>
        const completedModuleIds = Array.isArray(partial.completedModuleIds)
          ? partial.completedModuleIds
          : []
        const completedProjectIds = Array.isArray(partial.completedProjectIds)
          ? partial.completedProjectIds
          : []
        const earnedAchievementIds = Array.isArray(partial.earnedAchievementIds)
          ? partial.earnedAchievementIds
          : []

        // Backfill idempotent XP ledger from existing completions when upgrading < v4
        let xpLedger = partial.xpLedger ?? { totalXp: 0, awardedEventKeys: [] }
        if (!partial.xpLedger) {
          for (const id of completedModuleIds) {
            xpLedger = processLearningEvent(xpLedger, { type: 'lesson_completed', targetId: id }).nextLedger
          }
          for (const id of completedProjectIds) {
            xpLedger = processLearningEvent(xpLedger, { type: 'project_completed', targetId: id }).nextLedger
          }
          for (const id of earnedAchievementIds) {
            xpLedger = processLearningEvent(xpLedger, { type: 'achievement_earned', targetId: id }).nextLedger
          }
        }

        return {
          ...INITIAL_USER_PROGRESS,
          ...partial,
          completedModuleIds,
          completedProjectIds,
          completedDailyIds: Array.isArray(partial.completedDailyIds)
            ? partial.completedDailyIds
            : [],
          completedBossIds: Array.isArray(partial.completedBossIds) ? partial.completedBossIds : [],
          visitedDomainIds: Array.isArray(partial.visitedDomainIds) ? partial.visitedDomainIds : [],
          earnedAchievementIds,
          xpLedger,
          avatar: { ...DEFAULT_LEARNER_AVATAR, ...(partial.avatar ?? {}) },
          hasCompletedOnboarding: Boolean(partial.hasCompletedOnboarding),
          version: SCHEMA_VERSION,
        }
      },
    })
  }

  hydrate(): void {
    if (typeof window === 'undefined') return
    this.data = this.loadInitial()
  }

  private persist(): void {
    safeStorage.set(STORAGE_KEY, $state.snapshot(this.data), SCHEMA_VERSION)
  }

  private applyXpEvent(event: LearningEvent, reason?: string): boolean {
    const prevLevel = computeLevelProgress(this.data.xpLedger.totalXp).level
    const res = processLearningEvent(this.data.xpLedger, event)
    if (!res.wasDuplicate) {
      this.data.xpLedger = res.nextLedger
      if (typeof window !== 'undefined' && reason && res.awardedXp > 0) {
        const nextLevelInfo = computeLevelProgress(res.nextLedger.totalXp)
        experienceBus.emit({
          type: 'xp_earned',
          amount: res.awardedXp,
          reason,
          newTotalXp: res.nextLedger.totalXp,
          leveledUp: nextLevelInfo.level > prevLevel,
          newLevel: nextLevelInfo.level,
          levelTitle: nextLevelInfo.title,
          dedupeKey: `${event.type}:${event.targetId}`,
        })
      }
      return true
    }
    return false
  }

  private emitAchievementUnlocked(achievementId: AchievementId): void {
    if (typeof window === 'undefined') return
    const def = ACHIEVEMENT_DEFINITIONS.find((a) => a.id === achievementId)
    if (!def) return
    experienceBus.emit({
      type: 'achievement_unlocked',
      achievementId,
      title: def.title,
      description: def.description,
      xpBonus: XP_RULES.achievement_earned,
    })
  }

  completeModule(moduleId: string): void {
    let changed = false
    if (!this.data.completedModuleIds.includes(moduleId)) {
      this.data.completedModuleIds = [...this.data.completedModuleIds, moduleId]
      changed = true
    }

    if (
      this.applyXpEvent(
        { type: 'lesson_completed', targetId: moduleId },
        'Mission completed!'
      )
    ) {
      changed = true
    }

    const mappedAchievement = MODULE_ACHIEVEMENT_MAP[moduleId]
    if (mappedAchievement && !this.data.earnedAchievementIds.includes(mappedAchievement)) {
      this.data.earnedAchievementIds = [...this.data.earnedAchievementIds, mappedAchievement]
      this.applyXpEvent({ type: 'achievement_earned', targetId: mappedAchievement })
      this.emitAchievementUnlocked(mappedAchievement)
      changed = true
    }

    if (changed) {
      this.data.lastActiveDate = new Date().toISOString()
      this.persist()
    }
  }

  completeProject(projectId: string): void {
    let changed = false
    if (!this.data.completedProjectIds.includes(projectId)) {
      this.data.completedProjectIds = [...this.data.completedProjectIds, projectId]
      changed = true
    }
    if (
      this.applyXpEvent(
        { type: 'project_completed', targetId: projectId },
        'Guided project completed!'
      )
    ) {
      changed = true
    }
    if (!this.data.earnedAchievementIds.includes('project-maker')) {
      this.data.earnedAchievementIds = [...this.data.earnedAchievementIds, 'project-maker']
      this.applyXpEvent({ type: 'achievement_earned', targetId: 'project-maker' })
      this.emitAchievementUnlocked('project-maker')
      changed = true
    }
    if (changed) {
      this.data.lastActiveDate = new Date().toISOString()
      this.persist()
    }
  }

  completeDailyDiscovery(dailyId: string): void {
    let changed = false
    if (!this.data.completedDailyIds.includes(dailyId)) {
      this.data.completedDailyIds = [...this.data.completedDailyIds, dailyId]
      changed = true
    }
    if (
      this.applyXpEvent(
        { type: 'daily_discovery_completed', targetId: dailyId },
        'Daily discovery solved!'
      )
    ) {
      changed = true
    }
    if (changed) {
      this.data.lastActiveDate = new Date().toISOString()
      this.persist()
    }
  }

  completeBossChallenge(bossId: string): void {
    let changed = false
    if (!this.data.completedBossIds.includes(bossId)) {
      this.data.completedBossIds = [...this.data.completedBossIds, bossId]
      changed = true
    }
    if (
      this.applyXpEvent(
        { type: 'boss_challenge_completed', targetId: bossId },
        'Boss challenge conquered!'
      )
    ) {
      changed = true
    }
    if (changed) {
      this.data.lastActiveDate = new Date().toISOString()
      this.persist()
    }
  }

  markDomainVisited(domainId: ActiveDomainId): void {
    let changed = false
    const isFirstVisit = !this.data.visitedDomainIds.includes(domainId)
    if (isFirstVisit) {
      this.data.visitedDomainIds = [...this.data.visitedDomainIds, domainId]
      changed = true
    }
    if (this.applyXpEvent({ type: 'domain_explored', targetId: domainId })) {
      changed = true
    }
    if (isFirstVisit && typeof window !== 'undefined') {
      const guide = getGuideByDomain(domainId)
      experienceBus.emit({
        type: 'domain_visited',
        domainId,
        worldName: guide.worldName,
      })
    }
    if (changed) {
      this.data.lastActiveDate = new Date().toISOString()
      this.persist()
    }
  }

  updateAvatar(partial: Partial<LearnerAvatarConfig>): void {
    this.data.avatar = { ...this.data.avatar, ...partial }
    this.data.lastActiveDate = new Date().toISOString()
    this.persist()
  }

  setInProgressModule(moduleId: string): void {
    if (this.data.inProgressModuleId !== moduleId) {
      this.data.inProgressModuleId = moduleId
      this.data.lastActiveDate = new Date().toISOString()
      this.persist()
    }
  }

  earnAchievement(achievementId: AchievementId): void {
    if (!this.data.earnedAchievementIds.includes(achievementId)) {
      this.data.earnedAchievementIds = [...this.data.earnedAchievementIds, achievementId]
      this.applyXpEvent({ type: 'achievement_earned', targetId: achievementId })
      this.emitAchievementUnlocked(achievementId)
      this.data.lastActiveDate = new Date().toISOString()
      this.persist()
    }
  }

  openOnboarding(): void {
    this.isOnboardingOpen = true
  }

  completeOnboarding(): void {
    this.isOnboardingOpen = false
    if (!this.data.hasCompletedOnboarding) {
      this.data.hasCompletedOnboarding = true
      this.persist()
    }
  }

  resetProgress(): void {
    this.data = {
      ...INITIAL_USER_PROGRESS,
      xpLedger: { totalXp: 0, awardedEventKeys: [] },
      avatar: { ...DEFAULT_LEARNER_AVATAR },
      lastActiveDate: new Date().toISOString(),
    }
    this.resetCounter += 1
    this.persist()
  }

  toggleDemoActivities(): void {
    this.showDemoActivities = !this.showDemoActivities
  }
}

export const progressStore = new ProgressStore()
