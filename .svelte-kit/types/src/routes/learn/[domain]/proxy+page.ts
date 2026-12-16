// @ts-nocheck
import { error } from '@sveltejs/kit'
import type { PageLoad } from './$types'
import { getDomainMetaBySlug, getLessonUrl } from '$lib/platform/routing'
import { getDomainById } from '$lib/domains/registry'
import { getTrackIntroContent } from '$lib/domains/track-intros'
import { GUIDED_MODULES } from '$lib/data/guided-curriculum'
import { getDomainLessons } from '$lib/domains/curriculum'

export const load = ({ params }: Parameters<PageLoad>[0]) => {
  const meta = getDomainMetaBySlug(params.domain)
  if (!meta) {
    error(404, `Learning domain "${params.domain}" was not found.`)
  }

  const domain = getDomainById(meta.domainId)
  const intro = getTrackIntroContent(meta.domainId)
  const lessons =
    meta.domainId === 'ai-ml'
      ? GUIDED_MODULES.map((m) => ({
          id: m.id,
          number: m.number,
          title: m.title,
          summary: m.summary,
          estimatedMinutes: m.estimatedMinutes,
          url: getLessonUrl('ai-ml', m.id),
        }))
      : getDomainLessons(meta.domainId).map((l) => ({
          id: l.id,
          number: l.number,
          title: l.title,
          summary: l.summary,
          estimatedMinutes: l.estimatedMinutes,
          url: getLessonUrl(meta.domainId, l.id),
        }))

  return {
    meta,
    domain,
    intro,
    lessons,
  }
}
