// @ts-nocheck
import { error } from '@sveltejs/kit'
import type { PageLoad } from './$types'
import { getDomainMetaBySlug, getLessonIdBySlug } from '$lib/platform/routing'
import { GUIDED_MODULES } from '$lib/data/guided-curriculum'
import { getDomainLessonById } from '$lib/domains/curriculum'

export const load = ({ params }: Parameters<PageLoad>[0]) => {
  const meta = getDomainMetaBySlug(params.domain)
  if (!meta) {
    error(404, `Learning domain "${params.domain}" was not found.`)
  }

  if (params.course !== meta.defaultCourseSlug) {
    error(404, `Course "${params.course}" was not found in "${params.domain}".`)
  }

  const lessonId = getLessonIdBySlug(meta.domainId, params.lesson)
  if (!lessonId) {
    error(404, `Lesson "${params.lesson}" was not found in "${params.course}".`)
  }

  const title =
    meta.domainId === 'ai-ml'
      ? (GUIDED_MODULES.find((m) => m.id === lessonId)?.title ?? meta.courseTitle)
      : (getDomainLessonById(lessonId)?.title ?? meta.courseTitle)

  return {
    domainId: meta.domainId,
    lessonId,
    courseTitle: meta.courseTitle,
    lessonTitle: title,
  }
}
