import type { ActiveDomainId } from '$lib/types/domain'
import type { AchievementId } from '$lib/types/progress'
import type { MascotMood } from '$lib/components/illustrations/MascotPip.svelte'

export type ExperienceEvent =
  | {
      type: 'xp_earned'
      amount: number
      reason: string
      newTotalXp: number
      leveledUp: boolean
      newLevel: number
      levelTitle: string
      dedupeKey?: string
    }
  | {
      type: 'achievement_unlocked'
      achievementId: AchievementId
      title: string
      description: string
      xpBonus: number
    }
  | {
      type: 'domain_visited'
      domainId: ActiveDomainId
      worldName: string
    }
  | {
      type: 'challenge_completed'
      title: string
      xpEarned: number
    }
  | {
      type: 'pip_react'
      mood: MascotMood
      message?: string
    }
  | {
      type: 'ui_sound'
      effect: 'click' | 'correct' | 'incorrect' | 'hint' | 'run' | 'transition' | 'celebrate'
    }

type Listener = (event: ExperienceEvent) => void

class ExperienceEventBus {
  private listeners = new Set<Listener>()

  subscribe(listener: Listener): () => void {
    this.listeners.add(listener)
    return () => {
      this.listeners.delete(listener)
    }
  }

  emit(event: ExperienceEvent): void {
    for (const listener of this.listeners) {
      try {
        listener(event)
      } catch (err) {
        console.warn('[ExperienceEventBus] Listener error:', err)
      }
    }
  }
}

export const experienceBus = new ExperienceEventBus()
