export type GameMusicTheme =
  | 'nexus'
  | 'arcade-quest'
  | 'adventure-map'
  | 'programming'
  | 'ai-lab'
  | 'data-observatory'
  | 'cyber-command'
  | 'creator-hq'
  | 'challenge'

export type MusicIntensity = 'calm' | 'active' | 'intense'

export interface SoundtrackThemeDefinition {
  id: GameMusicTheme
  title: string
  subtitle: string
  stepMs: number
  cutoffHz: number
  melodyWave: OscillatorType
  padChord: number[]
  bassNotes: Array<number | null>
  melodyNotes: Array<number | null>
  sparkleNotes: Array<number | null>
}

/**
 * 100% original procedural Web Audio compositions for Tech Playground.
 * Central musical identity: The Nexus Theme.
 */
export const SOUNDTRACK_THEMES: Record<GameMusicTheme, SoundtrackThemeDefinition> = {
  nexus: {
    id: 'nexus',
    title: 'The Nexus Theme',
    subtitle: 'Uplifting sci-fi anime adventure',
    stepMs: 310,
    cutoffHz: 980,
    melodyWave: 'triangle',
    padChord: [130.81, 196.0, 246.94], // Cmaj7 warm pad
    bassNotes: [
      130.81, null, 130.81, null, 146.83, null, 164.81, null, 174.61, null, 174.61, null, 196.0,
      null, 164.81, null,
    ],
    melodyNotes: [
      523.25, 659.25, 783.99, null, 659.25, null, 587.33, 523.25, 698.46, null, 659.25, 587.33,
      523.25, null, 392.0, null,
    ],
    sparkleNotes: [
      null, null, 1046.5, null, null, null, 987.77, null, null, null, 1046.5, null, null, 783.99,
      null, null,
    ],
  },
  'arcade-quest': {
    id: 'arcade-quest',
    title: 'Pixel Quest (Retro Arcade)',
    subtitle: 'Original bouncy platformer adventure groove',
    stepMs: 225,
    cutoffHz: 1450,
    melodyWave: 'square',
    padChord: [130.81, 164.81, 196.0],
    // Walking bouncy retro triangle bassline (original progression: C -> Am -> F -> G)
    bassNotes: [
      130.81, null, 196.0, null, 110.0, null, 164.81, null, 174.61, null, 220.0, null, 196.0,
      null, 246.94, null,
    ],
    // Upbeat original staccato platformer melody
    melodyNotes: [
      523.25, 659.25, null, 783.99, 659.25, null, 587.33, 659.25, 698.46, 880.0, null, 783.99,
      659.25, 587.33, 523.25, null,
    ],
    sparkleNotes: [
      1046.5, null, 1318.51, null, null, 1046.5, null, null, 1396.91, null, 1567.98, null, 1318.51,
      null, 1046.5, null,
    ],
  },
  'adventure-map': {
    id: 'adventure-map',
    title: 'Adventure Pathways',
    subtitle: 'Calm world-map exploration',
    stepMs: 350,
    cutoffHz: 860,
    melodyWave: 'sine',
    padChord: [146.83, 220.0, 261.63], // Dm7 warm open pad
    bassNotes: [
      146.83, null, null, null, 164.81, null, null, null, 174.61, null, null, null, 196.0, null,
      null, null,
    ],
    melodyNotes: [
      587.33, null, 659.25, null, 783.99, null, 659.25, null, 698.46, null, 659.25, null, 587.33,
      null, 523.25, null,
    ],
    sparkleNotes: [
      null, null, null, 1174.66, null, null, null, null, null, null, null, 1046.5, null, null, null,
      null,
    ],
  },
  programming: {
    id: 'programming',
    title: 'Programming Workshop',
    subtitle: 'Playful rhythmic logic groove',
    stepMs: 280,
    cutoffHz: 1020,
    melodyWave: 'triangle',
    padChord: [164.81, 246.94, 329.63],
    bassNotes: [
      164.81, null, 164.81, null, 196.0, null, 164.81, null, 146.83, null, 146.83, null, 196.0,
      null, 146.83, null,
    ],
    melodyNotes: [
      659.25, 783.99, null, 659.25, 587.33, null, 523.25, 587.33, 659.25, null, 783.99, 880.0,
      783.99, null, 659.25, null,
    ],
    sparkleNotes: [
      null, 1318.51, null, null, null, 1174.66, null, null, null, 1318.51, null, null, 1046.5, null,
      null, null,
    ],
  },
  'ai-lab': {
    id: 'ai-lab',
    title: 'AI Neural Laboratory',
    subtitle: 'Curious futuristic synth ambience',
    stepMs: 340,
    cutoffHz: 840,
    melodyWave: 'sine',
    padChord: [110.0, 164.81, 220.0],
    bassNotes: [
      110.0, null, null, 110.0, 123.47, null, null, 123.47, 146.83, null, null, 146.83, 130.81,
      null, 123.47, null,
    ],
    melodyNotes: [
      440.0, null, 554.37, 659.25, null, 739.99, 659.25, null, 587.33, 659.25, null, 880.0, 739.99,
      null, 659.25, null,
    ],
    sparkleNotes: [
      null, null, null, 1108.73, null, null, 1318.51, null, null, null, null, 1174.66, null, null,
      987.77, null,
    ],
  },
  'data-observatory': {
    id: 'data-observatory',
    title: 'Data Discovery Observatory',
    subtitle: 'Bright crystalline analytics pulse',
    stepMs: 320,
    cutoffHz: 940,
    melodyWave: 'sine',
    padChord: [174.61, 220.0, 261.63],
    bassNotes: [
      174.61, null, null, 174.61, 196.0, null, null, 196.0, 164.81, null, null, 164.81, 146.83,
      null, 196.0, null,
    ],
    melodyNotes: [
      698.46, 880.0, null, 783.99, 659.25, null, 587.33, 659.25, 698.46, null, 659.25, 523.25,
      587.33, null, 659.25, null,
    ],
    sparkleNotes: [
      null, null, 1396.91, null, null, null, 1174.66, null, null, null, 1318.51, null, null, null,
      1046.5, null,
    ],
  },
  'cyber-command': {
    id: 'cyber-command',
    title: 'Cyber Defence Command',
    subtitle: 'Midnight-navy strategic electronic pulse',
    stepMs: 285,
    cutoffHz: 760,
    melodyWave: 'triangle',
    padChord: [146.83, 174.61, 220.0],
    bassNotes: [
      146.83, null, 146.83, null, 130.81, null, 130.81, null, 116.54, null, 116.54, null, 130.81,
      null, 146.83, null,
    ],
    melodyNotes: [
      587.33, null, 523.25, 440.0, null, 523.25, null, 349.23, 440.0, null, 523.25, null, 659.25,
      587.33, null, 440.0,
    ],
    sparkleNotes: [
      null, null, null, 880.0, null, null, null, 698.46, null, null, null, 1046.5, null, null,
      880.0, null,
    ],
  },
  'creator-hq': {
    id: 'creator-hq',
    title: 'Creator’s Headquarters',
    subtitle: 'Warm studio atmosphere for building & reflection',
    stepMs: 360,
    cutoffHz: 820,
    melodyWave: 'sine',
    padChord: [130.81, 164.81, 196.0],
    bassNotes: [
      130.81, null, null, null, 164.81, null, null, null, 174.61, null, null, null, 146.83, null,
      null, null,
    ],
    melodyNotes: [
      523.25, null, 659.25, null, 587.33, null, 523.25, null, 698.46, null, 659.25, null, 587.33,
      null, 523.25, null,
    ],
    sparkleNotes: [
      null, null, null, null, 1046.5, null, null, null, null, null, null, null, 987.77, null, null,
      null,
    ],
  },
  challenge: {
    id: 'challenge',
    title: 'Challenge Arena',
    subtitle: 'Energetic focus rhythm for missions & boss battles',
    stepMs: 240,
    cutoffHz: 1120,
    melodyWave: 'triangle',
    padChord: [146.83, 220.0, 293.66],
    bassNotes: [
      146.83, 146.83, null, 146.83, 164.81, null, 174.61, null, 196.0, 196.0, null, 174.61, 164.81,
      null, 146.83, null,
    ],
    melodyNotes: [
      587.33, 659.25, 783.99, null, 880.0, 783.99, 659.25, null, 783.99, 880.0, 1046.5, null,
      880.0, 783.99, 659.25, null,
    ],
    sparkleNotes: [
      1174.66, null, 1318.51, null, 1567.98, null, 1318.51, null, 1567.98, null, 1760.0, null,
      1567.98, null, 1318.51, null,
    ],
  },
}

/**
 * Maps any SvelteKit route pathname to its intended environment soundtrack.
 * Navigating between routes within the same environment returns the identical theme ID
 * so the AudioManager never restarts the track unnecessarily.
 */
export function resolveThemeForPathname(pathname: string): GameMusicTheme {
  const clean = pathname.replace(/\/+$/, '') || '/'

  if (clean === '/' || clean === '/explore') return 'nexus'
  if (clean === '/learn') return 'adventure-map'
  if (clean.startsWith('/learn/programming') || clean === '/playground/programming') {
    return 'programming'
  }
  if (clean.startsWith('/learn/artificial-intelligence') || clean.startsWith('/playground/ai')) {
    return 'ai-lab'
  }
  if (clean.startsWith('/learn/data-science') || clean === '/playground/data') {
    return 'data-observatory'
  }
  if (clean.startsWith('/learn/cybersecurity') || clean === '/playground/cybersecurity') {
    return 'cyber-command'
  }
  if (clean === '/playground') return 'adventure-map'
  if (clean.startsWith('/projects') || clean.startsWith('/dashboard')) return 'creator-hq'

  return 'nexus'
}
