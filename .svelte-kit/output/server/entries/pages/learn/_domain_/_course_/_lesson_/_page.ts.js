import { error } from "@sveltejs/kit";
import { a as getLessonIdBySlug, r as getDomainMetaBySlug } from "../../../../../../chunks/routing.js";
import { a as getDomainLessonById, u as GUIDED_MODULES } from "../../../../../../chunks/curriculum.js";
// src/routes/learn/[domain]/[course]/[lesson]/+page.ts
var load = ({ params }) => {
	const meta = getDomainMetaBySlug(params.domain);
	if (!meta) error(404, `Learning domain "${params.domain}" was not found.`);
	if (params.course !== meta.defaultCourseSlug) error(404, `Course "${params.course}" was not found in "${params.domain}".`);
	const lessonId = getLessonIdBySlug(meta.domainId, params.lesson);
	if (!lessonId) error(404, `Lesson "${params.lesson}" was not found in "${params.course}".`);
	const title = meta.domainId === "ai-ml" ? GUIDED_MODULES.find((m) => m.id === lessonId)?.title ?? meta.courseTitle : getDomainLessonById(lessonId)?.title ?? meta.courseTitle;
	return {
		domainId: meta.domainId,
		lessonId,
		courseTitle: meta.courseTitle,
		lessonTitle: title
	};
};
export { load };

//# sourceMappingURL=_page.ts.js.map