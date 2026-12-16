import type { ActiveDomainId } from '../types/domain'
import type { GuidedModuleId, NavigationItem, NavigationSectionId } from '../types/navigation'
import {
  getLessonUrl,
  getSectionUrl,
  resolveRouteFromPathname,
} from '../platform/routing'
import { safeStorage } from '../utils/storage'

const SIDEBAR_COLLAPSED_KEY = 'tech_playground_sidebar_collapsed'

export const NAVIGATION_ITEMS: NavigationItem[] = [
  {
    id: 'dashboard',
    label: 'Home',
    shortDescription: 'Your Tech Playground launchpad',
    iconName: 'LayoutDashboard',
  },
  {
    id: 'explore',
    label: 'Explore',
    shortDescription: 'Browse technology domains & pathways',
    iconName: 'Compass',
  },
  {
    id: 'learning',
    label: 'Learn',
    shortDescription: 'Guided interactive lessons across domains',
    iconName: 'BookOpen',
    badge: 'Guided',
  },
  {
    id: 'playground',
    label: 'Playground',
    shortDescription: 'Interactive visual laboratories',
    iconName: 'FlaskConical',
  },
  {
    id: 'projects',
    label: 'Projects',
    shortDescription: 'Guided practical building projects',
    iconName: 'FolderKanban',
  },
  {
    id: 'progress',
    label: 'My Progress',
    shortDescription: 'Completed lessons, projects & milestones',
    iconName: 'UserCheck',
  },
  {
    id: 'passport',
    label: 'Passport & Avatar',
    shortDescription: 'Custom avatar, world stamps, skill trees & boss challenges',
    iconName: 'Trophy',
  },
  {
    id: 'programming-lab',
    label: 'Programming Playground',
    shortDescription: 'Visual step-by-step algorithm & code lab',
    iconName: 'Code2',
    domainId: 'programming',
  },
  {
    id: 'builder',
    label: 'Visual AI Builder',
    shortDescription: 'Build and train visual neural pipelines',
    iconName: 'Blocks',
    domainId: 'ai-ml',
  },
  {
    id: 'neural-network',
    label: 'Neural Network Explorer',
    shortDescription: 'Interactive layer and activation visualizer',
    iconName: 'Network',
    domainId: 'ai-ml',
  },
  {
    id: 'training-lab',
    label: 'Data & Training Lab',
    shortDescription: 'Datasets, backpropagation & live decision boundaries',
    iconName: 'FlaskConical',
    domainId: 'ai-ml',
  },
  {
    id: 'data-lab',
    label: 'Data & SQL Playground',
    shortDescription: 'Interactive datasets, charts & SQL queries',
    iconName: 'Database',
    domainId: 'data-science',
  },
  {
    id: 'cyber-lab',
    label: 'Cybersecurity Lab',
    shortDescription: 'Password entropy, phishing detective & ciphers',
    iconName: 'ShieldCheck',
    domainId: 'cybersecurity',
  },
  {
    id: 'challenges',
    label: 'Challenges',
    shortDescription: 'Hands-on problem sets & evaluation',
    iconName: 'Trophy',
    domainId: 'ai-ml',
  },
]

export const PLAYGROUND_TOOL_IDS: NavigationSectionId[] = [
  'playground',
  'programming-lab',
  'builder',
  'training-lab',
  'neural-network',
  'data-lab',
  'cyber-lab',
]

export const SANDBOX_TOOL_IDS: NavigationSectionId[] = [
  'neural-network',
  'training-lab',
  'challenges',
]

const AI_MODULE_IDS: GuidedModuleId[] = [
  'module-0-intro-ai',
  'module-1-neurons',
  'module-2-data',
  'module-3-training',
  'module-4-layers',
  'module-5-pipelines',
]

type RouteNavigator = (url: string) => void | Promise<void>

class NavigationStore {
  currentSection = $state<NavigationSectionId>('dashboard')
  activeDomainId = $state<ActiveDomainId>('programming')
  activeModuleId = $state<GuidedModuleId>('module-0-intro-ai')
  activeLessonId = $state<string>('prog-1-algorithms')
  isSidebarOpenMobile = $state<boolean>(false)
  isSidebarCollapsed = $state<boolean>(false)
  isGuidedLearningOpen = $state<boolean>(false)
  isPlaygroundOpen = $state<boolean>(true)
  isSandboxToolsOpen = $state<boolean>(false)
  builderStarterPrompt = $state<string | null>(null)
  labStarterPrompt = $state<string | null>(null)

  private router: RouteNavigator | null = null

  /**
   * Connected by SvelteKit's root +layout.svelte to delegate programmatic navigation to `goto()`.
   */
  setRouter(navigator: RouteNavigator | null): void {
    this.router = navigator
  }

  /**
   * Synchronizes reactive UI state whenever SvelteKit's URL pathname changes.
   */
  syncFromPathname(pathname: string): void {
    const resolved = resolveRouteFromPathname(pathname)
    this.currentSection = resolved.section
    if (resolved.domainId) {
      this.activeDomainId = resolved.domainId
    }
    if (resolved.lessonId) {
      this.activeLessonId = resolved.lessonId
    }
    if (resolved.moduleId) {
      this.activeModuleId = resolved.moduleId
    }
    if (resolved.section === 'learning') {
      this.isGuidedLearningOpen = true
    } else if (PLAYGROUND_TOOL_IDS.includes(resolved.section)) {
      this.isPlaygroundOpen = true
    }
    this.isSidebarOpenMobile = false
  }

  private pushUrl(url: string): void {
    if (this.router) {
      void this.router(url)
    } else if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  navigate(section: NavigationSectionId): void {
    this.currentSection = section
    this.isSidebarOpenMobile = false

    const navItem = NAVIGATION_ITEMS.find((n) => n.id === section)
    if (navItem?.domainId) {
      this.activeDomainId = navItem.domainId
    }

    if (section === 'learning') {
      this.isGuidedLearningOpen = true
    } else if (PLAYGROUND_TOOL_IDS.includes(section)) {
      this.isPlaygroundOpen = true
    }
    if (SANDBOX_TOOL_IDS.includes(section)) {
      this.isSandboxToolsOpen = true
    }

    this.pushUrl(getSectionUrl(section, this.activeDomainId, this.activeLessonId))
  }

  navigateToModule(moduleId: GuidedModuleId): void {
    this.activeDomainId = 'ai-ml'
    this.activeModuleId = moduleId
    this.activeLessonId = moduleId
    this.currentSection = 'learning'
    this.isGuidedLearningOpen = true
    this.isSidebarOpenMobile = false
    this.pushUrl(getLessonUrl('ai-ml', moduleId))
  }

  navigateToDomainLesson(domainId: ActiveDomainId, lessonId: string): void {
    this.activeDomainId = domainId
    this.activeLessonId = lessonId
    if (domainId === 'ai-ml' && AI_MODULE_IDS.includes(lessonId as GuidedModuleId)) {
      this.activeModuleId = lessonId as GuidedModuleId
    }
    this.currentSection = 'learning'
    this.isGuidedLearningOpen = true
    this.isSidebarOpenMobile = false
    this.pushUrl(getLessonUrl(domainId, lessonId))
  }

  selectDomain(domainId: ActiveDomainId): void {
    this.activeDomainId = domainId
    if (domainId === 'programming') {
      this.activeLessonId = 'prog-1-algorithms'
    } else if (domainId === 'ai-ml') {
      this.activeLessonId = this.activeModuleId
    } else if (domainId === 'data-science') {
      this.activeLessonId = 'data-1-tables'
    } else if (domainId === 'cybersecurity') {
      this.activeLessonId = 'cyber-1-passwords'
    }
  }

  launchBuilderWithPrompt(prompt: string): void {
    this.builderStarterPrompt = prompt
    this.navigate('builder')
  }

  clearBuilderStarterPrompt(): void {
    this.builderStarterPrompt = null
  }

  launchLabWithPrompt(section: NavigationSectionId, prompt: string): void {
    if (section === 'builder') {
      this.launchBuilderWithPrompt(prompt)
      return
    }
    this.labStarterPrompt = prompt
    this.navigate(section)
  }

  clearLabStarterPrompt(): void {
    this.labStarterPrompt = null
  }

  toggleGuidedLearning(): void {
    this.isGuidedLearningOpen = !this.isGuidedLearningOpen
  }

  togglePlayground(): void {
    this.isPlaygroundOpen = !this.isPlaygroundOpen
  }

  toggleSandboxTools(): void {
    this.isSandboxToolsOpen = !this.isSandboxToolsOpen
  }

  toggleMobileSidebar(): void {
    this.isSidebarOpenMobile = !this.isSidebarOpenMobile
  }

  closeMobileSidebar(): void {
    this.isSidebarOpenMobile = false
  }

  hydrateSidebarPreference(): void {
    const saved = safeStorage.get<boolean>({
      key: SIDEBAR_COLLAPSED_KEY,
      version: 1,
      fallback: false,
    })
    this.isSidebarCollapsed = Boolean(saved)
  }

  setSidebarCollapsed(collapsed: boolean): void {
    this.isSidebarCollapsed = collapsed
    safeStorage.set(SIDEBAR_COLLAPSED_KEY, collapsed, 1)
  }

  toggleSidebarCollapsed(): void {
    this.setSidebarCollapsed(!this.isSidebarCollapsed)
  }

  getActiveItem(): NavigationItem {
    const item = NAVIGATION_ITEMS.find((nav) => nav.id === this.currentSection)
    return item ?? NAVIGATION_ITEMS[0]!
  }
}

export const navigationStore = new NavigationStore()
