import { a as getDomainLessonById, h as GUIDED_PROJECTS, m as ACTIVE_DOMAINS, n as DATA_LESSONS, r as PROGRAMMING_LESSONS, t as CYBER_LESSONS, u as GUIDED_MODULES } from "./curriculum.js";
// src/lib/platform/routing.ts
var DOMAIN_ROUTE_MAP = {
	programming: {
		domainId: "programming",
		domainSlug: "programming",
		defaultCourseSlug: "programming-foundations",
		courseTitle: "Programming Foundations"
	},
	"ai-ml": {
		domainId: "ai-ml",
		domainSlug: "artificial-intelligence",
		defaultCourseSlug: "machine-learning-foundations",
		courseTitle: "AI & Machine Learning Foundations"
	},
	"data-science": {
		domainId: "data-science",
		domainSlug: "data-science",
		defaultCourseSlug: "data-foundations",
		courseTitle: "Data & SQL Foundations"
	},
	cybersecurity: {
		domainId: "cybersecurity",
		domainSlug: "cybersecurity",
		defaultCourseSlug: "digital-safety-foundations",
		courseTitle: "Cybersecurity & Digital Safety"
	}
};
var LESSON_SLUG_MAP = {
	"prog-1-algorithms": "algorithms",
	"prog-2-variables": "variables-and-types",
	"prog-3-conditions": "conditions",
	"prog-4-loops": "loops",
	"prog-5-functions": "functions",
	"prog-6-problem-solving": "problem-solving-and-code",
	"module-0-intro-ai": "intro-to-ai",
	"module-2-data": "data-and-splitting",
	"module-1-neurons": "how-neurons-think",
	"module-4-layers": "multi-layer-networks",
	"module-3-training": "how-networks-learn",
	"module-5-pipelines": "full-ai-pipelines",
	"data-1-tables": "tables-and-statistics",
	"data-2-charts": "data-visualisation",
	"data-3-sql": "intro-to-sql",
	"cyber-1-passwords": "passwords-and-auth",
	"cyber-2-phishing": "phishing-and-scams",
	"cyber-3-encryption": "encryption-basics"
};
var PROJECT_SLUG_MAP = {
	"proj-smart-allowance": "smart-savings-tracker",
	"proj-grade-calculator": "exam-grade-evaluator",
	"proj-xor-classifier": "solve-xor-puzzle",
	"proj-hyperparameter-lab": "compare-learning-rates",
	"proj-city-climate-dashboard": "african-cities-data-explorer",
	"proj-digital-defence-audit": "personal-digital-safety-audit"
};
function getDomainMetaBySlug(slug) {
	return Object.values(DOMAIN_ROUTE_MAP).find((m) => m.domainSlug === slug) ?? null;
}
function getDomainUrl(domainId) {
	return `/learn/${DOMAIN_ROUTE_MAP[domainId].domainSlug}`;
}
function getLessonSlug(lessonId) {
	return LESSON_SLUG_MAP[lessonId] ?? lessonId;
}
function getLessonIdBySlug(domainId, lessonSlug) {
	const entry = Object.entries(LESSON_SLUG_MAP).find(([, slug]) => slug === lessonSlug);
	if (!entry) return null;
	const [lessonId] = entry;
	if (domainId === "ai-ml") return GUIDED_MODULES.some((m) => m.id === lessonId) ? lessonId : null;
	const lesson = getDomainLessonById(lessonId);
	return lesson && lesson.domainId === domainId ? lesson.id : null;
}
function getLessonUrl(domainId, lessonId) {
	const meta = DOMAIN_ROUTE_MAP[domainId];
	return `/learn/${meta.domainSlug}/${meta.defaultCourseSlug}/${getLessonSlug(lessonId)}`;
}
function getProjectSlug(projectId) {
	return PROJECT_SLUG_MAP[projectId] ?? projectId;
}
function getProjectUrl(projectId) {
	return `/projects/${getProjectSlug(projectId)}`;
}
function getProjectBySlug(projectSlug) {
	const entry = Object.entries(PROJECT_SLUG_MAP).find(([, slug]) => slug === projectSlug);
	const targetId = entry ? entry[0] : projectSlug;
	return GUIDED_PROJECTS.find((p) => p.id === targetId) ?? null;
}
function getSectionUrl(section, activeDomainId = "programming", activeLessonId = "prog-1-algorithms") {
	switch (section) {
		case "dashboard": return "/home";
		case "explore": return "/explore";
		case "learning": return getLessonUrl(activeDomainId, activeLessonId);
		case "playground": return "/playground";
		case "programming-lab": return "/playground/programming";
		case "builder": return "/playground/ai/visual-ai-builder";
		case "neural-network": return "/playground/ai/neural-network-explorer";
		case "training-lab": return "/playground/ai/training-lab";
		case "data-lab": return "/playground/data";
		case "cyber-lab": return "/playground/cybersecurity";
		case "projects": return "/projects";
		case "progress": return "/dashboard/progress";
		case "passport": return "/dashboard/passport";
		case "challenges": return "/projects";
	}
}
function resolveRouteFromPathname(pathname) {
	const clean = pathname.replace(/\/+$/, "") || "/";
	if (clean === "/" || clean === "/home") return { section: "dashboard" };
	if (clean === "/explore") return { section: "explore" };
	if (clean === "/playground") return { section: "playground" };
	if (clean === "/playground/programming") return {
		section: "programming-lab",
		domainId: "programming"
	};
	if (clean === "/playground/ai/visual-ai-builder") return {
		section: "builder",
		domainId: "ai-ml"
	};
	if (clean === "/playground/ai/neural-network-explorer") return {
		section: "neural-network",
		domainId: "ai-ml"
	};
	if (clean === "/playground/ai/training-lab") return {
		section: "training-lab",
		domainId: "ai-ml"
	};
	if (clean === "/playground/data") return {
		section: "data-lab",
		domainId: "data-science"
	};
	if (clean === "/playground/cybersecurity") return {
		section: "cyber-lab",
		domainId: "cybersecurity"
	};
	if (clean === "/projects" || clean.startsWith("/projects/")) return { section: "projects" };
	if (clean === "/dashboard/passport") return { section: "passport" };
	if (clean === "/dashboard/progress" || clean === "/dashboard") return { section: "progress" };
	if (clean === "/learn") return { section: "learning" };
	const learnMatch = clean.match(/^\/learn\/([^/]+)(?:\/([^/]+)\/([^/]+))?$/);
	if (learnMatch) {
		const domainMeta = getDomainMetaBySlug(learnMatch[1]);
		if (domainMeta) {
			const lessonSlug = learnMatch[3];
			const lessonId = lessonSlug ? getLessonIdBySlug(domainMeta.domainId, lessonSlug) : null;
			if (domainMeta.domainId === "ai-ml") {
				const modId = lessonId ?? "module-0-intro-ai";
				return {
					section: "learning",
					domainId: "ai-ml",
					lessonId: modId,
					moduleId: modId
				};
			}
			const firstId = domainMeta.domainId === "programming" ? PROGRAMMING_LESSONS[0].id : domainMeta.domainId === "data-science" ? DATA_LESSONS[0].id : CYBER_LESSONS[0].id;
			return {
				section: "learning",
				domainId: domainMeta.domainId,
				lessonId: lessonId ?? firstId
			};
		}
	}
	return { section: "dashboard" };
}
function getActiveDomainSummaries() {
	return ACTIVE_DOMAINS.map((domain) => {
		const meta = DOMAIN_ROUTE_MAP[domain.id];
		return {
			...domain,
			slug: meta.domainSlug,
			courseSlug: meta.defaultCourseSlug,
			courseTitle: meta.courseTitle,
			domainUrl: `/learn/${meta.domainSlug}`,
			firstLessonUrl: domain.firstLessonId ? getLessonUrl(domain.id, domain.firstLessonId) : `/learn/${meta.domainSlug}`
		};
	});
}
/**
* Pure, URL-derived breadcrumb resolver so Header breadcrumbs never inherit stale domain state.
*/
function getBreadcrumbsForPathname(pathname, hash = "") {
	const clean = pathname.replace(/\/+$/, "") || "/";
	if (clean === "/" || clean === "/home") return [{ label: "Home" }];
	if (clean === "/explore") return [{ label: "Explore Worlds" }];
	if (clean === "/learn") return [{ label: "My Adventures" }];
	const learnMatch = clean.match(/^\/learn\/([^/]+)(?:\/([^/]+)\/([^/]+))?$/);
	if (learnMatch) {
		const domainMeta = getDomainMetaBySlug(learnMatch[1]);
		if (domainMeta) {
			const domainLabel = ACTIVE_DOMAINS.find((d) => d.id === domainMeta.domainId)?.shortName ?? domainMeta.courseTitle;
			const domainHref = `/learn/${domainMeta.domainSlug}`;
			const lessonSlug = learnMatch[3];
			if (!lessonSlug) return [{
				label: "My Adventures",
				href: "/learn"
			}, { label: `${domainLabel} World` }];
			const lessonId = getLessonIdBySlug(domainMeta.domainId, lessonSlug);
			if (domainMeta.domainId === "ai-ml") {
				const mod = GUIDED_MODULES.find((m) => m.id === lessonId);
				return [
					{
						label: "My Adventures",
						href: "/learn"
					},
					{
						label: domainLabel,
						href: domainHref
					},
					{ label: mod ? `Mission ${mod.number}: ${mod.shortTitle}` : "Mission" }
				];
			}
			const lesson = lessonId ? getDomainLessonById(lessonId) : null;
			return [
				{
					label: "My Adventures",
					href: "/learn"
				},
				{
					label: domainLabel,
					href: domainHref
				},
				{ label: lesson ? `Mission ${lesson.number}: ${lesson.shortTitle}` : "Mission" }
			];
		}
	}
	if (clean === "/playground") return [{ label: "Laboratories" }];
	if (clean === "/playground/programming") return [{
		label: "Laboratories",
		href: "/playground"
	}, { label: "Programming Lab" }];
	if (clean === "/playground/ai/visual-ai-builder") return [{
		label: "Laboratories",
		href: "/playground"
	}, { label: "Visual AI Builder" }];
	if (clean === "/playground/ai/neural-network-explorer") return [{
		label: "Laboratories",
		href: "/playground"
	}, { label: "Neuron Explorer" }];
	if (clean === "/playground/ai/training-lab") return [{
		label: "Laboratories",
		href: "/playground"
	}, { label: "ML Training Lab" }];
	if (clean === "/playground/data") return [{
		label: "Laboratories",
		href: "/playground"
	}, { label: "Data & SQL Lab" }];
	if (clean === "/playground/cybersecurity") return [{
		label: "Laboratories",
		href: "/playground"
	}, { label: "Cyber Safety Lab" }];
	if (clean === "/projects") return [{ label: "My Projects" }];
	const projectMatch = clean.match(/^\/projects\/([^/]+)$/);
	if (projectMatch) return [{
		label: "My Projects",
		href: "/projects"
	}, { label: getProjectBySlug(projectMatch[1])?.title ?? "Project Brief" }];
	if (clean === "/dashboard/passport") return [{ label: "My Avatar" }];
	if (clean === "/dashboard/progress" || clean === "/dashboard") return hash === "#achievements" ? [{ label: "Achievements" }] : [{ label: "My Progress" }];
	return [{ label: "Home" }];
}
export { getLessonIdBySlug as a, getProjectUrl as c, getDomainUrl as i, getSectionUrl as l, getBreadcrumbsForPathname as n, getLessonUrl as o, getDomainMetaBySlug as r, getProjectBySlug as s, getActiveDomainSummaries as t, resolveRouteFromPathname as u };

//# sourceMappingURL=routing.js.map