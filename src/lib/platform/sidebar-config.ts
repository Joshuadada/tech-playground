import { PLAYGROUND_LABS } from '$lib/domains/registry'
import { getSectionUrl } from './routing'
import type { NavigationSectionId } from '$lib/types/navigation'

export type SidebarIconKey =
  | 'house'
  | 'compass'
  | 'map'
  | 'flask'
  | 'folder'
  | 'user'
  | 'trophy'
  | 'chart'

export interface SidebarNavLink {
  id: string
  label: string
  href: string
  icon: SidebarIconKey
  sectionId: NavigationSectionId
  matchPrefix?: boolean
  prominent?: boolean
  hash?: string
}

export interface SidebarLabLink {
  id: string
  label: string
  href: string
  sectionId: NavigationSectionId
}

export const DISCOVER_LINKS: SidebarNavLink[] = [
  {
    id: 'home',
    label: 'Home',
    href: getSectionUrl('dashboard'),
    icon: 'house',
    sectionId: 'dashboard',
  },
  {
    id: 'explore-worlds',
    label: 'Explore Worlds',
    href: getSectionUrl('explore'),
    icon: 'compass',
    sectionId: 'explore',
    prominent: true,
  },
]

export const LEARNING_TOP_LINKS: SidebarNavLink[] = [
  {
    id: 'my-adventures',
    label: 'My Adventures',
    href: '/learn',
    icon: 'map',
    sectionId: 'learning',
    matchPrefix: true,
  },
]

export const LEARNING_BOTTOM_LINKS: SidebarNavLink[] = [
  {
    id: 'my-projects',
    label: 'My Projects',
    href: getSectionUrl('projects'),
    icon: 'folder',
    sectionId: 'projects',
    matchPrefix: true,
  },
]

export const UNIVERSE_LINKS: SidebarNavLink[] = [
  {
    id: 'my-avatar',
    label: 'My Avatar',
    href: getSectionUrl('passport'),
    icon: 'user',
    sectionId: 'passport',
  },
  {
    id: 'achievements',
    label: 'Achievements',
    href: `${getSectionUrl('progress')}#achievements`,
    icon: 'trophy',
    sectionId: 'progress',
    hash: '#achievements',
  },
  {
    id: 'my-progress',
    label: 'My Progress',
    href: getSectionUrl('progress'),
    icon: 'chart',
    sectionId: 'progress',
  },
]

export const LABORATORY_LINKS: SidebarLabLink[] = [
  {
    id: 'all-playgrounds',
    label: 'All Playgrounds',
    href: getSectionUrl('playground'),
    sectionId: 'playground',
  },
  ...PLAYGROUND_LABS.map((lab) => ({
    id: lab.id,
    label: lab.shortTitle,
    href: getSectionUrl(lab.targetSection),
    sectionId: lab.targetSection,
  })),
]

/**
 * Pure helper to determine whether a sidebar link matches the current SvelteKit URL pathname + hash.
 */
export function isSidebarLinkActive(
  pathname: string,
  hash: string,
  link: SidebarNavLink
): boolean {
  const cleanPath = pathname.replace(/\/+$/, '') || '/'
  const [targetPath] = link.href.split('#')
  const cleanTarget = (targetPath || '/').replace(/\/+$/, '') || '/'

  if (link.hash) {
    return cleanPath === cleanTarget && hash === link.hash
  }

  // If this is the base progress link and the learner is explicitly viewing #achievements,
  // highlight Achievements rather than duplicating active state on both.
  if (link.id === 'my-progress' && hash === '#achievements') {
    return false
  }

  if (link.matchPrefix) {
    return cleanPath === cleanTarget || cleanPath.startsWith(`${cleanTarget}/`)
  }

  return cleanPath === cleanTarget
}
