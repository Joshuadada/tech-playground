// @ts-nocheck
import { error } from '@sveltejs/kit'
import type { PageLoad } from './$types'
import { getProjectBySlug } from '$lib/platform/routing'
import { getDomainById } from '$lib/domains/registry'

export const load = ({ params }: Parameters<PageLoad>[0]) => {
  const project = getProjectBySlug(params.projectSlug)
  if (!project) {
    error(404, `Project "${params.projectSlug}" was not found.`)
  }

  return {
    project,
    domain: getDomainById(project.domainId),
  }
}
