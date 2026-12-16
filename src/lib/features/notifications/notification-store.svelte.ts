import type { AchievementId } from '$lib/types/progress'

export type ToastCategory = 'xp' | 'achievement' | 'discovery' | 'success' | 'info'

export interface ToastItemData {
  id: string
  category: ToastCategory
  title: string
  description?: string
  durationMs: number
  dedupeKey?: string
}

export interface AchievementCelebrationData {
  achievementId: AchievementId
  title: string
  description: string
  xpBonus: number
}

const MAX_VISIBLE_TOASTS = 3
const DEDUPE_WINDOW_MS = 3500

class NotificationStore {
  toasts = $state<ToastItemData[]>([])
  celebration = $state<AchievementCelebrationData | null>(null)

  private recentKeys = new Map<string, number>()
  private timers = new Map<string, ReturnType<typeof setTimeout>>()
  private nextId = 1

  push(input: {
    category: ToastCategory
    title: string
    description?: string
    durationMs?: number
    dedupeKey?: string
  }): string | null {
    const now = Date.now()
    const key = input.dedupeKey ?? `${input.category}:${input.title}`

    const lastSeen = this.recentKeys.get(key)
    if (lastSeen && now - lastSeen < DEDUPE_WINDOW_MS) {
      return null
    }
    this.recentKeys.set(key, now)

    const id = `toast-${this.nextId++}`
    const durationMs =
      input.durationMs ?? (input.category === 'achievement' ? 5500 : 3800)

    const toast: ToastItemData = {
      id,
      category: input.category,
      title: input.title,
      description: input.description,
      durationMs,
      dedupeKey: key,
    }

    const updated = [...this.toasts, toast]
    if (updated.length > MAX_VISIBLE_TOASTS) {
      const removed = updated.shift()
      if (removed) this.clearTimer(removed.id)
    }
    this.toasts = updated

    if (typeof window !== 'undefined' && durationMs > 0) {
      const timer = setTimeout(() => {
        this.dismiss(id)
      }, durationMs)
      this.timers.set(id, timer)
    }

    return id
  }

  dismiss(id: string): void {
    this.clearTimer(id)
    this.toasts = this.toasts.filter((t) => t.id !== id)
  }

  clearAll(): void {
    for (const id of this.timers.keys()) {
      this.clearTimer(id)
    }
    this.toasts = []
  }

  private celebrationTimer: ReturnType<typeof setTimeout> | null = null

  showCelebration(data: AchievementCelebrationData): void {
    this.celebration = data
    if (this.celebrationTimer) clearTimeout(this.celebrationTimer)
    if (typeof window !== 'undefined') {
      this.celebrationTimer = setTimeout(() => {
        this.celebration = null
        this.celebrationTimer = null
      }, 6500)
    }
  }

  dismissCelebration(): void {
    if (this.celebrationTimer) {
      clearTimeout(this.celebrationTimer)
      this.celebrationTimer = null
    }
    this.celebration = null
  }

  private clearTimer(id: string): void {
    const timer = this.timers.get(id)
    if (timer) {
      clearTimeout(timer)
      this.timers.delete(id)
    }
  }
}

export const notificationStore = new NotificationStore()
