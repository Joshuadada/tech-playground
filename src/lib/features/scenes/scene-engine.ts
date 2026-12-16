import type { DomainLessonDefinition } from '$lib/types/domain'
import type { CharacterAnimationState } from '$lib/features/characters/AnimatedCharacterStage.svelte'
import { safeStorage } from '$lib/utils/storage'

export type SceneType = 'hook' | 'discover' | 'experiment' | 'check' | 'summary'

export interface LessonScene {
  id: string
  index: number
  type: SceneType
  label: string
  objective: string
  headline: string
  narrationScript: string
  characterState: CharacterAnimationState
  primaryActionLabel: string
  awardsXpOnComplete: boolean
}

const SCENE_RESUME_KEY = 'tech_playground_scene_positions_v1'

/**
 * Converts a typed DomainLessonDefinition into 5 focused, visual-first learning scenes:
 * ONE SCREEN. ONE PRIMARY IDEA. ONE PRIMARY ACTION.
 */
export function buildLessonScenes(lesson: DomainLessonDefinition): LessonScene[] {
  return [
    {
      id: `${lesson.id}:hook`,
      index: 0,
      type: 'hook',
      label: '1. Hook',
      objective: lesson.objectives[0] ?? lesson.summary,
      headline: lesson.whatYouWillLearn.headline,
      narrationScript: lesson.mascotDialogue,
      characterState: lesson.number === 1 ? 'encouraging' : 'explaining',
      primaryActionLabel: 'See How It Works',
      awardsXpOnComplete: false,
    },
    {
      id: `${lesson.id}:discover`,
      index: 1,
      type: 'discover',
      label: '2. Visual Discovery',
      objective: 'Understand the concept visually through diagrams and an everyday analogy.',
      headline: `Visualising ${lesson.shortTitle}`,
      narrationScript: `${lesson.whatYouWillLearn.analogy} ${lesson.whatYouWillLearn.whyItMatters}`,
      characterState: 'pointing',
      primaryActionLabel: 'Continue to Experiment',
      awardsXpOnComplete: false,
    },
    {
      id: `${lesson.id}:experiment`,
      index: 2,
      type: 'experiment',
      label: '3. Experiment Live',
      objective: 'Manipulate the interactive simulation and observe cause and effect.',
      headline: `Hands-On Lab: ${lesson.shortTitle}`,
      narrationScript: `${lesson.experimentGuide.intro} ${lesson.experimentGuide.steps[0] ?? ''}`,
      characterState: 'pointing',
      primaryActionLabel: 'Continue to Quick Check',
      awardsXpOnComplete: false,
    },
    {
      id: `${lesson.id}:check`,
      index: 3,
      type: 'check',
      label: '4. Quick Check',
      objective: 'Verify your understanding with immediate, encouraging feedback.',
      headline: 'Check Your Understanding',
      narrationScript:
        'Ready to test what you just discovered? Answer the quick check below - every answer gives you clear feedback!',
      characterState: 'thinking',
      primaryActionLabel: 'Finish & Reflect',
      awardsXpOnComplete: true,
    },
    {
      id: `${lesson.id}:summary`,
      index: 4,
      type: 'summary',
      label: '5. Summary',
      objective: 'Reflect on what you learned and choose your next mission.',
      headline: `Mission ${lesson.number} Wrap-Up`,
      narrationScript: `Awesome work exploring ${lesson.shortTitle}! Take a moment to reflect in your own words, then jump into the next mission.`,
      characterState: 'celebrating',
      primaryActionLabel: 'Next Mission',
      awardsXpOnComplete: false,
    },
  ]
}

export function clampSceneIndex(index: number, totalScenes: number): number {
  if (totalScenes <= 0) return 0
  return Math.max(0, Math.min(totalScenes - 1, Math.floor(index)))
}

export function getSceneProgressPercent(currentIndex: number, totalScenes: number): number {
  if (totalScenes <= 0) return 0
  return Math.round(((clampSceneIndex(currentIndex, totalScenes) + 1) / totalScenes) * 100)
}

export function loadSavedSceneIndex(lessonId: string): number {
  const map = safeStorage.get<Record<string, number>>({
    key: SCENE_RESUME_KEY,
    version: 1,
    fallback: {},
  })
  return typeof map[lessonId] === 'number' ? map[lessonId]! : 0
}

export function saveSceneIndex(lessonId: string, sceneIndex: number): void {
  const map = safeStorage.get<Record<string, number>>({
    key: SCENE_RESUME_KEY,
    version: 1,
    fallback: {},
  })
  safeStorage.set(SCENE_RESUME_KEY, { ...map, [lessonId]: sceneIndex }, 1)
}
