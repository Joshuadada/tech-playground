import type { ActiveDomainId } from '$lib/types/domain'

export type LearningEventType =
  | 'lesson_completed'
  | 'project_completed'
  | 'daily_discovery_completed'
  | 'boss_challenge_completed'
  | 'achievement_earned'
  | 'domain_explored'

export interface LearningEvent {
  type: LearningEventType
  targetId: string
  timestamp?: string
}

export interface XpLedger {
  totalXp: number
  awardedEventKeys: string[]
}

export interface LevelDefinition {
  level: number
  title: string
  minXp: number
}

export interface LevelProgress {
  level: number
  title: string
  currentXp: number
  nextLevelXp: number | null
  progressPercent: number
  xpToNext: number
}

export interface LearnerAvatarConfig {
  displayName: string
  hairStyle: 'short' | 'locs' | 'braids' | 'afro'
  hairColor: string
  skinTone: string
  outfit: 'navy-hoodie' | 'cyan-coder' | 'violet-ai' | 'amber-defender'
  accessory: 'none' | 'cyber-visor' | 'neural-headphones' | 'star-pin'
  background: 'navy-grid' | 'cyan-glow' | 'violet-lab' | 'teal-matrix'
}

export interface CosmeticReward {
  id: string
  slot: 'outfit' | 'accessory'
  value: string
  label: string
  unlockReason: string
  isUnlocked: (ctx: { totalXp: number; completedLessons: number; completedProjects: number }) => boolean
}

export interface SkillNode {
  id: string
  domainId: ActiveDomainId
  title: string
  whyItMatters: string
  requiredLessonIds: string[]
  prerequisiteSkillIds: string[]
}

export interface EvaluatedSkillNode extends SkillNode {
  status: 'mastered' | 'available' | 'upcoming'
}

export interface DailyDiscoveryPuzzle {
  id: string
  domainId: ActiveDomainId
  title: string
  estimatedMinutes: number
  prompt: string
  options: string[]
  correctIndex: number
  hint: string
  explanation: string
  xpReward: number
}

export interface BossChallenge {
  id: string
  domainId: ActiveDomainId
  title: string
  narrative: string
  objective: string
  question: string
  options: string[]
  correctIndex: number
  hint: string
  successFeedback: string
  retryFeedback: string
  xpReward: number
}

export const DEFAULT_LEARNER_AVATAR: LearnerAvatarConfig = {
  displayName: 'Tech Explorer',
  hairStyle: 'short',
  hairColor: '#1e293b',
  skinTone: '#8d5524',
  outfit: 'navy-hoodie',
  accessory: 'none',
  background: 'navy-grid',
}

export const XP_RULES: Record<LearningEventType, number> = {
  lesson_completed: 100,
  project_completed: 150,
  daily_discovery_completed: 50,
  boss_challenge_completed: 200,
  achievement_earned: 50,
  domain_explored: 25,
}

export const LEVEL_DEFINITIONS: LevelDefinition[] = [
  { level: 1, title: 'Tech Explorer', minXp: 0 },
  { level: 2, title: 'Code Apprentice', minXp: 200 },
  { level: 3, title: 'Pattern Seeker', minXp: 500 },
  { level: 4, title: 'System Builder', minXp: 900 },
  { level: 5, title: 'Innovation Architect', minXp: 1400 },
  { level: 6, title: 'Tech Master', minXp: 2000 },
]

export function makeEventKey(event: LearningEvent): string {
  return `${event.type}:${event.targetId}`
}

/**
 * Strictly idempotent XP event processor: a given learning event key can only award XP once.
 */
export function processLearningEvent(
  ledger: XpLedger,
  event: LearningEvent
): { nextLedger: XpLedger; awardedXp: number; wasDuplicate: boolean } {
  const key = makeEventKey(event)
  if (ledger.awardedEventKeys.includes(key)) {
    return { nextLedger: ledger, awardedXp: 0, wasDuplicate: true }
  }
  const delta = XP_RULES[event.type] ?? 0
  return {
    nextLedger: {
      totalXp: ledger.totalXp + delta,
      awardedEventKeys: [...ledger.awardedEventKeys, key],
    },
    awardedXp: delta,
    wasDuplicate: false,
  }
}

export function computeLevelProgress(totalXp: number): LevelProgress {
  const safeXp = Math.max(0, totalXp)
  let current = LEVEL_DEFINITIONS[0]!
  let next: LevelDefinition | null = null

  for (let i = 0; i < LEVEL_DEFINITIONS.length; i++) {
    const def = LEVEL_DEFINITIONS[i]!
    if (safeXp >= def.minXp) {
      current = def
      next = LEVEL_DEFINITIONS[i + 1] ?? null
    }
  }

  if (!next) {
    return {
      level: current.level,
      title: current.title,
      currentXp: safeXp,
      nextLevelXp: null,
      progressPercent: 100,
      xpToNext: 0,
    }
  }

  const span = next.minXp - current.minXp
  const earnedInLevel = safeXp - current.minXp
  return {
    level: current.level,
    title: current.title,
    currentXp: safeXp,
    nextLevelXp: next.minXp,
    progressPercent: Math.min(100, Math.round((earnedInLevel / span) * 100)),
    xpToNext: Math.max(0, next.minXp - safeXp),
  }
}

export const COSMETIC_REWARDS: CosmeticReward[] = [
  {
    id: 'outfit-navy-hoodie',
    slot: 'outfit',
    value: 'navy-hoodie',
    label: 'Explorer Navy Hoodie',
    unlockReason: 'Starter gear - available immediately',
    isUnlocked: () => true,
  },
  {
    id: 'outfit-cyan-coder',
    slot: 'outfit',
    value: 'cyan-coder',
    label: 'Byte’s Cyan Circuit Jacket',
    unlockReason: 'Complete any 1 lesson (100+ XP)',
    isUnlocked: ({ completedLessons, totalXp }) => completedLessons >= 1 || totalXp >= 100,
  },
  {
    id: 'outfit-violet-ai',
    slot: 'outfit',
    value: 'violet-ai',
    label: 'Aida’s Neural Violet Coat',
    unlockReason: 'Reach Level 2 (200+ XP)',
    isUnlocked: ({ totalXp }) => totalXp >= 200,
  },
  {
    id: 'outfit-amber-defender',
    slot: 'outfit',
    value: 'amber-defender',
    label: 'Shield’s Cyber Defence Gear',
    unlockReason: 'Complete any Guided Project',
    isUnlocked: ({ completedProjects }) => completedProjects >= 1,
  },
  {
    id: 'acc-none',
    slot: 'accessory',
    value: 'none',
    label: 'None',
    unlockReason: 'Starter option',
    isUnlocked: () => true,
  },
  {
    id: 'acc-cyber-visor',
    slot: 'accessory',
    value: 'cyber-visor',
    label: 'Holo Smart Glasses',
    unlockReason: 'Starter Explorer Gear',
    isUnlocked: () => true,
  },
  {
    id: 'acc-neural-headphones',
    slot: 'accessory',
    value: 'neural-headphones',
    label: 'Studio Tech Headphones',
    unlockReason: 'Complete 2+ lessons',
    isUnlocked: ({ completedLessons }) => completedLessons >= 2,
  },
  {
    id: 'acc-star-pin',
    slot: 'accessory',
    value: 'star-pin',
    label: 'Golden Innovator Pin',
    unlockReason: 'Reach Level 3 (500+ XP)',
    isUnlocked: ({ totalXp }) => totalXp >= 500,
  },
]

export const SKILL_TREES: SkillNode[] = [
  // Programming
  {
    id: 'skill-algorithms',
    domainId: 'programming',
    title: 'Algorithmic Thinking',
    whyItMatters: 'Break real problems into ordered, testable instructions.',
    requiredLessonIds: ['prog-1-algorithms'],
    prerequisiteSkillIds: [],
  },
  {
    id: 'skill-variables',
    domainId: 'programming',
    title: 'Variables & Data Types',
    whyItMatters: 'Store and transform numbers, text, and booleans in memory.',
    requiredLessonIds: ['prog-2-variables'],
    prerequisiteSkillIds: ['skill-algorithms'],
  },
  {
    id: 'skill-control-flow',
    domainId: 'programming',
    title: 'Decisions & Loops',
    whyItMatters: 'Branch program paths and automate repeated work safely.',
    requiredLessonIds: ['prog-3-conditions', 'prog-4-loops'],
    prerequisiteSkillIds: ['skill-variables'],
  },
  {
    id: 'skill-functions',
    domainId: 'programming',
    title: 'Functions & Real JS',
    whyItMatters: 'Package reusable logic and read real JavaScript fluently.',
    requiredLessonIds: ['prog-5-functions', 'prog-6-problem-solving'],
    prerequisiteSkillIds: ['skill-control-flow'],
  },
  // AI & ML
  {
    id: 'skill-ai-foundations',
    domainId: 'ai-ml',
    title: 'AI & Dataset Splitting',
    whyItMatters: 'Understand supervised learning and unbiased test evaluation.',
    requiredLessonIds: ['module-0-intro-ai', 'module-2-data'],
    prerequisiteSkillIds: [],
  },
  {
    id: 'skill-neurons',
    domainId: 'ai-ml',
    title: 'Neurons & Hidden Layers',
    whyItMatters: 'Combine weights, biases, and activations to bend boundaries.',
    requiredLessonIds: ['module-1-neurons', 'module-4-layers'],
    prerequisiteSkillIds: ['skill-ai-foundations'],
  },
  {
    id: 'skill-training',
    domainId: 'ai-ml',
    title: 'Gradient Descent & Pipelines',
    whyItMatters: 'Train and evaluate complete neural network pipelines.',
    requiredLessonIds: ['module-3-training', 'module-5-pipelines'],
    prerequisiteSkillIds: ['skill-neurons'],
  },
  // Data Science
  {
    id: 'skill-tables-charts',
    domainId: 'data-science',
    title: 'Tables, Stats & Charts',
    whyItMatters: 'Clean records and reveal trends visually with zero-baseline bars.',
    requiredLessonIds: ['data-1-tables', 'data-2-charts'],
    prerequisiteSkillIds: [],
  },
  {
    id: 'skill-sql',
    domainId: 'data-science',
    title: 'Relational SQL Queries',
    whyItMatters: 'Extract exact answers using SELECT, WHERE, ORDER BY, and LIMIT.',
    requiredLessonIds: ['data-3-sql'],
    prerequisiteSkillIds: ['skill-tables-charts'],
  },
  // Cybersecurity
  {
    id: 'skill-defence',
    domainId: 'cybersecurity',
    title: 'Passphrases & Phishing Defence',
    whyItMatters: 'Protect accounts with high-entropy passphrases and domain checks.',
    requiredLessonIds: ['cyber-1-passwords', 'cyber-2-phishing'],
    prerequisiteSkillIds: [],
  },
  {
    id: 'skill-encryption',
    domainId: 'cybersecurity',
    title: 'Encryption & Keys',
    whyItMatters: 'Understand how keys scramble plaintext into protected ciphertext.',
    requiredLessonIds: ['cyber-3-encryption'],
    prerequisiteSkillIds: ['skill-defence'],
  },
]

export function evaluateSkillTree(
  completedLessonIds: string[],
  domainId?: ActiveDomainId
): EvaluatedSkillNode[] {
  const nodes = domainId ? SKILL_TREES.filter((s) => s.domainId === domainId) : SKILL_TREES
  const masteredSet = new Set<string>()

  for (const node of SKILL_TREES) {
    if (node.requiredLessonIds.every((id) => completedLessonIds.includes(id))) {
      masteredSet.add(node.id)
    }
  }

  return nodes.map((node) => {
    if (masteredSet.has(node.id)) {
      return { ...node, status: 'mastered' }
    }
    const prereqsMet = node.prerequisiteSkillIds.every((pre) => masteredSet.has(pre))
    return { ...node, status: prereqsMet ? 'available' : 'upcoming' }
  })
}

export const DAILY_DISCOVERIES: DailyDiscoveryPuzzle[] = [
  {
    id: 'daily-loop-trace',
    domainId: 'programming',
    title: 'Byte’s 3-Minute Loop Mystery',
    estimatedMinutes: 3,
    prompt:
      'Suppose `total = 10`. A loop runs 3 times and adds `5` to `total` on each step. What value sits inside `total` when the loop finishes?',
    options: ['15', '25', '30'],
    correctIndex: 1,
    hint: 'Start at 10, then count +5 three times: 15 → 20 → ?',
    explanation: 'Spot on! 10 + 5 + 5 + 5 = 25. Loops accumulate changes cleanly on every pass.',
    xpReward: 50,
  },
  {
    id: 'daily-ai-split',
    domainId: 'ai-ml',
    title: 'Aida’s Fair Exam Puzzle',
    estimatedMinutes: 3,
    prompt:
      'An AI model scores 99% on its Training Set but only 52% on the untouched Test Set. What most likely happened?',
    options: [
      'The model memorised training examples instead of generalising (overfitting).',
      'The computer ran out of pixels.',
      'The Test Set is always impossible to solve.',
    ],
    correctIndex: 0,
    hint: 'Think about memorising exam answers word-for-word without understanding the rules.',
    explanation:
      'Great reasoning! Memorising training data without learning the underlying pattern is called overfitting.',
    xpReward: 50,
  },
  {
    id: 'daily-sql-filter',
    domainId: 'data-science',
    title: 'Pixel’s Quick SQL Challenge',
    estimatedMinutes: 3,
    prompt:
      'Which SQL query finds ONLY the top 2 highest-scoring students from `study_logs`?',
    options: [
      'SELECT * FROM study_logs ORDER BY quiz_score DESC LIMIT 2',
      'SELECT * FROM study_logs ORDER BY quiz_score ASC LIMIT 2',
      'SELECT * FROM study_logs WHERE quiz_score = 2',
    ],
    correctIndex: 0,
    hint: 'DESC puts the largest numbers first; LIMIT 2 keeps the top two rows.',
    explanation: 'Sharp eye! `ORDER BY ... DESC LIMIT 2` sorts highest-first and caps at 2 rows.',
    xpReward: 50,
  },
  {
    id: 'daily-cyber-domain',
    domainId: 'cybersecurity',
    title: 'Shield’s Link Inspector',
    estimatedMinutes: 3,
    prompt:
      'You see a link: `https://mybank-login.verify-account-now.net/reset`. Which actual website owns this link?',
    options: ['mybank-login.com', 'verify-account-now.net', 'reset.net'],
    correctIndex: 1,
    hint: 'Read the domain immediately before the first single `/` slash.',
    explanation:
      'Exact catch! Attackers put trusted brand names in subdomains before the real domain (`verify-account-now.net`).',
    xpReward: 50,
  },
]

export const BOSS_CHALLENGES: BossChallenge[] = [
  {
    id: 'boss-programming-stage1',
    domainId: 'programming',
    title: 'Stage Boss: The Broken Savings Bot',
    narrative:
      'Byte’s automated savings robot is stuck! It checks `if (saved > goal)` instead of `>=`, and resets `saved = 0` INSIDE the weekly loop.',
    objective: 'Identify the two bugs stopping the savings bot from ever reaching its ₦6000 target.',
    question:
      'If `saved = 0` is placed INSIDE the `for` loop body that runs 4 times adding ₦1500, what happens at the end?',
    options: [
      'It resets to 0 every week, so `saved` ends at ₦1500 instead of accumulating ₦6000.',
      'It multiplies savings by 4 automatically to reach ₦24000.',
      'JavaScript ignores `saved = 0` inside loops.',
    ],
    correctIndex: 0,
    hint: 'Trace Week 1, then Week 2: what does the very first line inside the loop do to `saved`?',
    successFeedback:
      'Boss defeated! Initializing an accumulator (`saved = 0`) MUST happen BEFORE the loop starts, and `>=` ensures exact goal hits count.',
    retryFeedback:
      'That attempt revealed something useful! Trace what happens at the start of Week 2 if `saved = 0` runs again inside the loop.',
    xpReward: 200,
  },
  {
    id: 'boss-ai-stage1',
    domainId: 'ai-ml',
    title: 'Stage Boss: The Stuck XOR Classifier',
    narrative:
      'Aida’s training run on the diagonal XOR dataset is frozen at 50% accuracy even after 200 epochs!',
    objective: 'Diagnose why the neural network cannot separate opposite diagonal XOR corners.',
    question:
      'Which architecture change unlocks a curved decision boundary capable of solving XOR?',
    options: [
      'Add a Hidden Layer (e.g., 4 neurons) with a non-linear activation like ReLU or Sigmoid.',
      'Remove all hidden layers and set Learning Rate to 0.0001.',
      'Keep every layer Linear so the boundary stays perfectly straight.',
    ],
    correctIndex: 0,
    hint: 'Can one straight ruler line ever separate opposite diagonal corners of a square?',
    successFeedback:
      'Boss defeated! Combining a Hidden Layer with a non-linear activation lets the network bend its decision boundary cleanly around XOR.',
    retryFeedback:
      'Not quite! Remember from Lesson 4: stacking linear layers still collapses into one straight line. What introduces bends?',
    xpReward: 200,
  },
]
