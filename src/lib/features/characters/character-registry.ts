import type { ActiveDomainId } from '$lib/types/domain'

export interface DomainGuideCharacter {
  id: string
  codename: string
  fullName: string
  domainId: ActiveDomainId | 'web-dev' | 'robotics-iot'
  worldName: string
  role: string
  archetype: string
  personality: string
  accentHex: string
  accentBgClass: string
  accentTextClass: string
  accentBorderClass: string
  portraitPath: string | null
  status: 'active' | 'coming-soon'
  welcomeLine: string
  trackIntroDialogue: string[]
  hintLine: string
  celebrationLine: string
}

export const DOMAIN_GUIDES: DomainGuideCharacter[] = [
  {
    id: 'guide-byte',
    codename: 'BYTE',
    fullName: 'Kofi "Byte" Mensah',
    domainId: 'programming',
    worldName: 'Programming Workshop',
    role: 'Programming & Software Guide',
    archetype: 'Analytical Problem-Solver',
    personality:
      'Playful, methodical, and loves breaking scary-looking code into clean visual steps.',
    accentHex: '#0ea5e9',
    accentBgClass: 'bg-sky-500/15',
    accentTextClass: 'text-sky-700',
    accentBorderClass: 'border-sky-300',
    portraitPath: '/images/characters/character-byte-portrait.jpg',
    status: 'active',
    welcomeLine:
      'Welcome to the Programming Workshop! Every giant app starts as a few clear instructions - let’s trace them together.',
    trackIntroDialogue: [
      "Hey! I'm Kofi, but everyone here calls me BYTE - your guide to the Programming Workshop.",
      'Programming is all about turning ideas into clear, step-by-step instructions that a computer can follow at lightning speed.',
      "In this track, you'll trace live variables, test if-else decisions, master loops and functions, and build real working JavaScript programs - no prior coding experience needed!",
    ],
    hintLine:
      'Trace one variable at a time! Watch what changes in memory on each single line.',
    celebrationLine:
      'Clean logic! Your algorithm executed without a single bug - ready for the next mission?',
  },
  {
    id: 'guide-aida',
    codename: 'AIDA',
    fullName: 'Zainab "Aida" Bello',
    domainId: 'ai-ml',
    worldName: 'AI Experimentation Lab',
    role: 'AI & Machine Learning Guide',
    archetype: 'Curious Inventor',
    personality:
      'Imaginative and deeply scientific - demystifies neural networks by letting learners test real weights and boundaries.',
    accentHex: '#7c3aed',
    accentBgClass: 'bg-purple-500/15',
    accentTextClass: 'text-purple-700',
    accentBorderClass: 'border-purple-300',
    portraitPath: '/images/characters/character-aida-portrait.jpg',
    status: 'active',
    welcomeLine:
      'Step into the AI Lab! Here we don’t treat AI like magic - we open the hood and watch real neurons learn.',
    trackIntroDialogue: [
      "Welcome to the AI Experimentation Lab! I'm Zainab, also known as AIDA - your AI and Machine Learning guide.",
      'This track demystifies artificial intelligence: instead of treating AI like magic, we open the hood to see how data, weights, and neural networks actually learn patterns.',
      "You'll explore real datasets, inspect artificial neurons, watch gradient descent train models live, and build your own visual AI pipelines!",
    ],
    hintLine:
      'If a straight boundary gets stuck, try adding a hidden layer with a non-linear activation like ReLU.',
    celebrationLine:
      'Brilliant experiment! Your network bent the decision boundary right around the pattern.',
  },
  {
    id: 'guide-pixel',
    codename: 'PIXEL',
    fullName: 'Amara "Pixel" Okafor',
    domainId: 'data-science',
    worldName: 'Data Discovery Observatory',
    role: 'Data Science & SQL Guide',
    archetype: 'Visual Pattern Detective',
    personality:
      'Sharp-eyed and energetic - spots hidden stories in tables, bar charts, and SQL queries.',
    accentHex: '#0d9488',
    accentBgClass: 'bg-teal-500/15',
    accentTextClass: 'text-teal-700',
    accentBorderClass: 'border-teal-300',
    portraitPath: '/images/characters/character-pixel-portrait.jpg',
    status: 'active',
    welcomeLine:
      'Welcome to the Data Observatory! Every row holds a clue - let’s chart the numbers and query the truth with SQL.',
    trackIntroDialogue: [
      "Hi explorer! I'm Amara, better known as PIXEL - your guide here in the Data Discovery Observatory.",
      'Data Science is about turning raw rows and numbers into clear visual stories and evidence-backed answers.',
      "In this track, you'll explore interactive tables, build live charts, spot hidden trends, and write real SQL queries right in your browser!",
    ],
    hintLine:
      'Check your WHERE clause and column spelling - SQL reads exactly what you write!',
    celebrationLine:
      'Sharp discovery! You turned raw table rows into a clear, evidence-backed insight.',
  },
  {
    id: 'guide-shield',
    codename: 'SHIELD',
    fullName: 'Tobi "Shield" Adeyemi',
    domainId: 'cybersecurity',
    worldName: 'Cyber Defence Command',
    role: 'Cybersecurity & Digital Safety Guide',
    archetype: 'Strategic Defender',
    personality:
      'Calm, protective, and observant - teaches practical digital defence without fear or hype.',
    accentHex: '#f59e0b',
    accentBgClass: 'bg-amber-500/15',
    accentTextClass: 'text-amber-800',
    accentBorderClass: 'border-amber-300',
    portraitPath: '/images/characters/character-shield-portrait.jpg',
    status: 'active',
    welcomeLine:
      'Welcome to Cyber Defence Command. Slowing down to inspect domains, passphrases, and keys is a superpower.',
    trackIntroDialogue: [
      "Welcome to Cyber Defence Command. I'm Tobi, codename SHIELD - your Cybersecurity and Digital Safety guide.",
      'Cybersecurity is all about understanding how online threats work so you can protect accounts, devices, and communities safely and responsibly.',
      "In this track, you'll test password strength, catch phishing traps, experiment with encryption ciphers, and run a practical digital safety audit.",
    ],
    hintLine:
      'Always check the real domain name before the first slash - and watch for artificial panic!',
    celebrationLine:
      'Solid defence! You spotted the trap and protected the system like a pro.',
  },
  {
    id: 'guide-nova',
    codename: 'NOVA',
    fullName: 'Lina "Nova" Diallo',
    domainId: 'web-dev',
    worldName: 'Web Creation Studio',
    role: 'Web Development Guide',
    archetype: 'Creative Designer',
    personality: 'Planned guide for semantic HTML, responsive CSS Grid/Flexbox, and interactive web apps.',
    accentHex: '#f97316',
    accentBgClass: 'bg-slate-100',
    accentTextClass: 'text-slate-600',
    accentBorderClass: 'border-slate-200',
    portraitPath: null,
    status: 'coming-soon',
    welcomeLine: 'Web Creation Studio is coming in a future release.',
    trackIntroDialogue: [
      "Hi, I'm Lina, codename NOVA! Web Creation Studio is coming soon so you can design and code live websites.",
    ],
    hintLine: '',
    celebrationLine: '',
  },
  {
    id: 'guide-spark',
    codename: 'SPARK',
    fullName: 'Chinedu "Spark" Eze',
    domainId: 'robotics-iot',
    worldName: 'Robotics & Hardware Bay',
    role: 'Robotics & Electronics Guide',
    archetype: 'Hands-On Maker',
    personality: 'Planned guide for sensors, circuits, and physical computing loops.',
    accentHex: '#ea580c',
    accentBgClass: 'bg-slate-100',
    accentTextClass: 'text-slate-600',
    accentBorderClass: 'border-slate-200',
    portraitPath: null,
    status: 'coming-soon',
    welcomeLine: 'Robotics & Hardware Bay is coming in a future release.',
    trackIntroDialogue: [
      "Hey maker! I'm Chinedu, codename SPARK. Robotics & Hardware Bay is coming soon for circuits, sensors, and control loops.",
    ],
    hintLine: '',
    celebrationLine: '',
  },
]

export const ACTIVE_DOMAIN_GUIDES = DOMAIN_GUIDES.filter((g) => g.status === 'active')

export function getGuideByDomain(domainId: ActiveDomainId): DomainGuideCharacter {
  return ACTIVE_DOMAIN_GUIDES.find((g) => g.domainId === domainId) ?? ACTIVE_DOMAIN_GUIDES[0]!
}
