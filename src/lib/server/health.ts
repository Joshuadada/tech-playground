import { ACTIVE_DOMAINS, GUIDED_PROJECTS, PLAYGROUND_LABS } from '$lib/domains/registry'
import { getTotalCurriculumLessonCount } from '$lib/domains/curriculum'

export interface PlatformHealthReport {
  status: 'ok'
  application: string
  framework: string
  timestamp: string
  capabilities: {
    activeDomains: number
    totalLessons: number
    interactiveLabs: number
    guidedProjects: number
  }
}

export function getPlatformHealth(): PlatformHealthReport {
  return {
    status: 'ok',
    application: 'Tech Playground',
    framework: 'SvelteKit + Svelte 5',
    timestamp: new Date().toISOString(),
    capabilities: {
      activeDomains: ACTIVE_DOMAINS.length,
      totalLessons: getTotalCurriculumLessonCount(),
      interactiveLabs: PLAYGROUND_LABS.length,
      guidedProjects: GUIDED_PROJECTS.length,
    },
  }
}
