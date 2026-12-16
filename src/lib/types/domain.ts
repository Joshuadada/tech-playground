import type { NavigationSectionId } from './navigation'

export type DomainId =
  | 'programming'
  | 'ai-ml'
  | 'data-science'
  | 'cybersecurity'
  | 'web-dev'
  | 'cloud-networking'
  | 'robotics-iot'

export type ActiveDomainId = 'programming' | 'ai-ml' | 'data-science' | 'cybersecurity'

export type DomainStatus = 'active' | 'coming-soon'

export type DifficultyLevel = 'beginner' | 'intermediate' | 'advanced'

export type DomainAccent = 'teal' | 'purple' | 'sky' | 'amber' | 'slate'

export interface LessonKeyTerm {
  term: string
  plainMeaning: string
}

export interface LessonQuickCheckQuestion {
  id: string
  question: string
  options: string[]
  correctIndex: number
  explanation: string
}

export interface DomainLessonDefinition {
  id: string
  domainId: ActiveDomainId
  number: number
  shortTitle: string
  title: string
  difficulty: DifficultyLevel
  estimatedMinutes: number
  summary: string
  objectives: string[]
  prerequisites: string[]
  technicalDeepDive: string
  mascotDialogue: string
  whatYouWillLearn: {
    headline: string
    analogy: string
    whyItMatters: string
    keyTerms: LessonKeyTerm[]
  }
  experimentGuide: {
    intro: string
    steps: string[]
  }
  quickCheck: LessonQuickCheckQuestion[]
  reflectPrompt: string
}

export interface PlaygroundLabDefinition {
  id: string
  domainId: ActiveDomainId
  title: string
  shortTitle: string
  description: string
  difficulty: DifficultyLevel
  targetSection: NavigationSectionId
  highlights: string[]
  accent: DomainAccent
}

export interface GuidedProjectDefinition {
  id: string
  domainId: ActiveDomainId
  title: string
  tagline: string
  difficulty: DifficultyLevel
  estimatedMinutes: number
  whatYouBuild: string
  whyItMatters: string
  conceptsInvolved: string[]
  steps: string[]
  expectedOutcome: string
  experimentBeyond: string[]
  launchSection: NavigationSectionId
  launchPrompt?: string
  accent: DomainAccent
}

export interface LearningDomainDefinition {
  id: DomainId
  name: string
  shortName: string
  tagline: string
  description: string
  status: DomainStatus
  accent: DomainAccent
  difficultyRange: string
  prerequisites: string
  estimatedHours: number
  lessonCount: number
  labCount: number
  projectCount: number
  outcomes: string[]
  featuredLabSection?: NavigationSectionId
  firstLessonId?: string
}
