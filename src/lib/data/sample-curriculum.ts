import type { LearningModule } from '../types/learning'
import { GUIDED_MODULES } from './guided-curriculum'

const ICON_BY_THEME: Record<LearningModule['theme'], LearningModule['iconType']> = {
  'neural-networks': 'network',
  'neural-network-layers': 'layers',
  'data-datasets': 'database',
  'optimisation-training': 'cpu',
  scheduling: 'clock',
}

/**
 * Foundational curriculum modules aligned 1:1 with Track 1 Guided Learning.
 */
export const FOUNDATIONAL_MODULES: LearningModule[] = GUIDED_MODULES.map((mod) => ({
  id: mod.id,
  theme: mod.theme,
  themeLabel: mod.themeLabel,
  title: mod.title,
  summary: mod.summary,
  difficulty: mod.difficulty,
  estimatedMinutes: mod.estimatedMinutes,
  totalLessons: mod.beforeYouRun.steps.length,
  completedLessons: 0,
  iconType: ICON_BY_THEME[mod.theme],
  targetSection: 'learning',
}))
