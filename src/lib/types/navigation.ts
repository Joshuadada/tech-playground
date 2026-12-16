import type { ActiveDomainId } from './domain'

export type NavigationSectionId =
  | 'dashboard'
  | 'explore'
  | 'learning'
  | 'playground'
  | 'projects'
  | 'progress'
  | 'passport'
  | 'programming-lab'
  | 'data-lab'
  | 'cyber-lab'
  | 'builder'
  | 'neural-network'
  | 'training-lab'
  | 'challenges'

export type GuidedModuleId =
  | 'module-0-intro-ai'
  | 'module-1-neurons'
  | 'module-2-data'
  | 'module-3-training'
  | 'module-4-layers'
  | 'module-5-pipelines'

export type NavIconName =
  | 'LayoutDashboard'
  | 'Compass'
  | 'BookOpen'
  | 'FlaskConical'
  | 'FolderKanban'
  | 'UserCheck'
  | 'Blocks'
  | 'Network'
  | 'Trophy'
  | 'Code2'
  | 'Database'
  | 'ShieldCheck'

export interface NavigationItem {
  id: NavigationSectionId
  label: string
  shortDescription: string
  iconName: NavIconName
  badge?: string
  domainId?: ActiveDomainId
}
