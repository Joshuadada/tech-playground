import { error } from "@sveltejs/kit";
import { o as getProjectBySlug } from "../../../../chunks/routing.js";
import { v as getDomainById } from "../../../../chunks/curriculum.js";
// src/routes/projects/[projectSlug]/+page.ts
var load = ({ params }) => {
	const project = getProjectBySlug(params.projectSlug);
	if (!project) error(404, `Project "${params.projectSlug}" was not found.`);
	return {
		project,
		domain: getDomainById(project.domainId)
	};
};
export { load };

//# sourceMappingURL=_page.ts.js.map