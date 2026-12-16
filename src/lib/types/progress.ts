import type { ActiveDomainId } from './domain'
import {
  DEFAULT_LEARNER_AVATAR,
  type LearnerAvatarConfig,
  type XpLedger,
} from '../features/gamification/gamification-engine'

export type AchievementId =
  | 'logic-architect'
  | 'loop-master'
  | 'code-builder'
  | 'data-explorer'
  | 'pattern-finder'
  | 'network-explorer'
  | 'model-builder'
  | 'ai-trainer'
  | 'prediction-detective'
  | 'data-detective'
  | 'sql-navigator'
  | 'cyber-guardian'
  | 'project-maker'

export interface AchievementDefinition {
  id: AchievementId
  domainId: ActiveDomainId | 'ecosystem'
  title: string
  description: string
  unlockHint: string
  semanticColor: 'teal' | 'blue' | 'purple' | 'orange' | 'green' | 'indigo' | 'amber'
}

export const ACHIEVEMENT_DEFINITIONS: AchievementDefinition[] = [
  {
    id: 'logic-architect',
    domainId: 'programming',
    title: 'Logic Architect',
    description:
      'Mastered algorithms, variables, and step-by-step instruction execution in Programming Foundations.',
    unlockHint: 'Complete Programming Lesson 1 or 2 (Algorithms & Variables)',
    semanticColor: 'teal',
  },
  {
    id: 'loop-master',
    domainId: 'programming',
    title: 'Flow & Loop Explorer',
    description:
      'Used conditionals, loops, and functions to control how programs make decisions and repeat work.',
    unlockHint: 'Complete Programming Lesson 4 (Loops) or Lesson 5 (Functions)',
    semanticColor: 'teal',
  },
  {
    id: 'code-builder',
    domainId: 'programming',
    title: 'Program Runner',
    description: 'Built and stepped through a live program in the Interactive Programming Playground.',
    unlockHint: 'Run a program in the Programming Playground',
    semanticColor: 'green',
  },
  {
    id: 'data-explorer',
    domainId: 'ai-ml',
    title: 'AI Explorer',
    description: 'Learned what AI and machine learning are and how computers learn from examples.',
    unlockHint: 'Complete AI Lesson 1: Intro to AI & Machine Learning',
    semanticColor: 'blue',
  },
  {
    id: 'pattern-finder',
    domainId: 'ai-ml',
    title: 'Pattern Finder',
    description:
      'Explored classification datasets, features, labels, and train/validation/test splits.',
    unlockHint: 'Complete AI Lesson 2: Data, Patterns & Splitting',
    semanticColor: 'blue',
  },
  {
    id: 'network-explorer',
    domainId: 'ai-ml',
    title: 'Neural Network Explorer',
    description:
      'Stepped through how artificial neurons combine inputs, weights, bias, and activations.',
    unlockHint: 'Complete AI Lesson 3: How Artificial Neurons Think',
    semanticColor: 'purple',
  },
  {
    id: 'ai-trainer',
    domainId: 'ai-ml',
    title: 'AI Trainer',
    description: 'Trained a real neural network using backpropagation and gradient descent.',
    unlockHint: 'Complete AI Lesson 5 (How Networks Learn) or run a training pipeline',
    semanticColor: 'orange',
  },
  {
    id: 'model-builder',
    domainId: 'ai-ml',
    title: 'Model Builder',
    description: 'Constructed and executed a complete visual AI pipeline using Blockly blocks.',
    unlockHint: 'Run a valid pipeline in the Visual AI Builder',
    semanticColor: 'indigo',
  },
  {
    id: 'prediction-detective',
    domainId: 'ai-ml',
    title: 'Prediction Detective',
    description:
      'Inspected real model predictions, errors, and decision boundaries on unseen test data.',
    unlockHint: 'Inspect predictions in the Visual Builder or complete AI Lesson 6',
    semanticColor: 'green',
  },
  {
    id: 'data-detective',
    domainId: 'data-science',
    title: 'Data Detective',
    description: 'Explored structured tables, summary statistics, and interactive data visualisations.',
    unlockHint: 'Complete a Data Foundations lesson or explore charts in the Data Playground',
    semanticColor: 'blue',
  },
  {
    id: 'sql-navigator',
    domainId: 'data-science',
    title: 'Query Navigator',
    description: 'Filtered, sorted, and queried records using interactive SQL in the Data Playground.',
    unlockHint: 'Execute a SQL query in the Data Playground',
    semanticColor: 'indigo',
  },
  {
    id: 'cyber-guardian',
    domainId: 'cybersecurity',
    title: 'Digital Safety Guardian',
    description:
      'Practised defensive cybersecurity skills: password entropy, phishing detection, and encryption.',
    unlockHint: 'Complete a Cybersecurity lesson or exercise in the Cybersecurity Lab',
    semanticColor: 'amber',
  },
  {
    id: 'project-maker',
    domainId: 'ecosystem',
    title: 'Hands-On Builder',
    description: 'Completed a guided practical project and applied concepts beyond the lesson.',
    unlockHint: 'Mark any guided project as completed in the Projects hub',
    semanticColor: 'green',
  },
]

export interface PersistedUserData {
  version: number
  userId: string
  streakDays: number
  completedModuleIds: string[]
  completedChallengeIds: string[]
  completedProjectIds: string[]
  completedDailyIds: string[]
  completedBossIds: string[]
  visitedDomainIds: ActiveDomainId[]
  earnedAchievementIds: AchievementId[]
  xpLedger: XpLedger
  avatar: LearnerAvatarConfig
  hasCompletedOnboarding: boolean
  inProgressModuleId: string | null
  lastActiveDate: string
  preferences: {
    soundEffectsEnabled: boolean
    reducedMotion: boolean
    theme: 'light' | 'system'
  }
}

export const INITIAL_USER_PROGRESS: PersistedUserData = {
  version: 4,
  userId: 'local-learner',
  streakDays: 0,
  completedModuleIds: [],
  completedChallengeIds: [],
  completedProjectIds: [],
  completedDailyIds: [],
  completedBossIds: [],
  visitedDomainIds: [],
  earnedAchievementIds: [],
  xpLedger: {
    totalXp: 0,
    awardedEventKeys: [],
  },
  avatar: { ...DEFAULT_LEARNER_AVATAR },
  hasCompletedOnboarding: false,
  inProgressModuleId: null,
  lastActiveDate: new Date().toISOString(),
  preferences: {
    soundEffectsEnabled: false,
    reducedMotion: false,
    theme: 'light',
  },
}
