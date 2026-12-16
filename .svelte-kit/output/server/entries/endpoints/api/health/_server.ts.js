import { json } from "@sveltejs/kit";
import { _ as PLAYGROUND_LABS, h as GUIDED_PROJECTS, l as getTotalCurriculumLessonCount, m as ACTIVE_DOMAINS } from "../../../../chunks/curriculum.js";
// src/lib/server/health.ts
function getPlatformHealth() {
	return {
		status: "ok",
		application: "Tech Playground",
		framework: "SvelteKit + Svelte 5",
		timestamp: (/* @__PURE__ */ new Date()).toISOString(),
		capabilities: {
			activeDomains: ACTIVE_DOMAINS.length,
			totalLessons: getTotalCurriculumLessonCount(),
			interactiveLabs: PLAYGROUND_LABS.length,
			guidedProjects: GUIDED_PROJECTS.length
		}
	};
}
// src/routes/api/health/+server.ts
var GET = () => {
	return json(getPlatformHealth());
};
export { GET };

//# sourceMappingURL=_server.ts.js.map