export type FoundationalTheme =
  | 'neural-networks'
  | 'neural-network-layers'
  | 'data-datasets'
  | 'optimisation-training'
  | 'scheduling'

export type LessonDifficulty = 'introductory' | 'intermediate' | 'advanced'

export interface LearningModule {
  id: string
  theme: FoundationalTheme
  themeLabel: string
  title: string
  summary: string
  difficulty: LessonDifficulty
  estimatedMinutes: number
  totalLessons: number
  completedLessons: number
  iconType: 'network' | 'layers' | 'database' | 'cpu' | 'clock'
  targetSection: 'learning' | 'neural-network' | 'training-lab' | 'builder' | 'challenges'
}

export interface ActivityRecord {
  id: string
  title: string
  theme: string
  timestamp: string
  durationText: string
  status: 'completed' | 'in-progress' | 'started'
}
