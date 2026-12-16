import { experienceBus } from './event-bus'
import { audioManager } from '$lib/features/audio/audio-manager.svelte'
import { notificationStore } from '$lib/features/notifications/notification-store.svelte'

/**
 * Connects the central ExperienceEventBus to Toast notifications, Achievement Celebrations,
 * and procedural Game Audio so every learning milestone feels cohesive and responsive.
 */
export function initExperienceCoordinator(): () => void {
  return experienceBus.subscribe((event) => {
    switch (event.type) {
      case 'xp_earned':
        audioManager.playSfx(event.leveledUp ? 'level_up' : 'xp')
        notificationStore.push({
          category: 'xp',
          title: event.leveledUp
            ? `Level ${event.newLevel} Unlocked: ${event.levelTitle}!`
            : `+${event.amount} XP Earned`,
          description: event.reason,
          dedupeKey: event.dedupeKey ?? `xp:${event.reason}:${event.newTotalXp}`,
        })
        break

      case 'achievement_unlocked':
        audioManager.playSfx('celebrate')
        notificationStore.showCelebration({
          achievementId: event.achievementId,
          title: event.title,
          description: event.description,
          xpBonus: event.xpBonus,
        })
        notificationStore.push({
          category: 'achievement',
          title: `Achievement Unlocked: ${event.title}`,
          description: `+${event.xpBonus} XP - ${event.description}`,
          dedupeKey: `ach:${event.achievementId}`,
        })
        break

      case 'domain_visited':
        audioManager.playSfx('territory_unlock')
        notificationStore.push({
          category: 'discovery',
          title: `Discovered ${event.worldName}`,
          description: 'World stamp added to your Tech Playground Passport.',
          dedupeKey: `world:${event.domainId}`,
        })
        break

      case 'challenge_completed':
        audioManager.playSfx('correct')
        break

      case 'ui_sound':
        audioManager.playSfx(event.effect)
        break
    }
  })
}
