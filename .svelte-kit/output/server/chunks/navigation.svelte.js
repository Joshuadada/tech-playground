import "./server.js";
import { l as getSectionUrl, o as getLessonUrl, u as resolveRouteFromPathname } from "./routing.js";
import { t as safeStorage } from "./storage.js";
// src/lib/stores/navigation.svelte.ts
var SIDEBAR_COLLAPSED_KEY = "tech_playground_sidebar_collapsed";
var NAVIGATION_ITEMS = [
	{
		id: "dashboard",
		label: "Home",
		shortDescription: "Your Tech Playground launchpad",
		iconName: "LayoutDashboard"
	},
	{
		id: "explore",
		label: "Explore",
		shortDescription: "Browse technology domains & pathways",
		iconName: "Compass"
	},
	{
		id: "learning",
		label: "Learn",
		shortDescription: "Guided interactive lessons across domains",
		iconName: "BookOpen",
		badge: "Guided"
	},
	{
		id: "playground",
		label: "Playground",
		shortDescription: "Interactive visual laboratories",
		iconName: "FlaskConical"
	},
	{
		id: "projects",
		label: "Projects",
		shortDescription: "Guided practical building projects",
		iconName: "FolderKanban"
	},
	{
		id: "progress",
		label: "My Progress",
		shortDescription: "Completed lessons, projects & milestones",
		iconName: "UserCheck"
	},
	{
		id: "passport",
		label: "Passport & Avatar",
		shortDescription: "Custom avatar, world stamps, skill trees & boss challenges",
		iconName: "Trophy"
	},
	{
		id: "programming-lab",
		label: "Programming Playground",
		shortDescription: "Visual step-by-step algorithm & code lab",
		iconName: "Code2",
		domainId: "programming"
	},
	{
		id: "builder",
		label: "Visual AI Builder",
		shortDescription: "Build and train visual neural pipelines",
		iconName: "Blocks",
		domainId: "ai-ml"
	},
	{
		id: "neural-network",
		label: "Neural Network Explorer",
		shortDescription: "Interactive layer and activation visualizer",
		iconName: "Network",
		domainId: "ai-ml"
	},
	{
		id: "training-lab",
		label: "Data & Training Lab",
		shortDescription: "Datasets, backpropagation & live decision boundaries",
		iconName: "FlaskConical",
		domainId: "ai-ml"
	},
	{
		id: "data-lab",
		label: "Data & SQL Playground",
		shortDescription: "Interactive datasets, charts & SQL queries",
		iconName: "Database",
		domainId: "data-science"
	},
	{
		id: "cyber-lab",
		label: "Cybersecurity Lab",
		shortDescription: "Password entropy, phishing detective & ciphers",
		iconName: "ShieldCheck",
		domainId: "cybersecurity"
	},
	{
		id: "challenges",
		label: "Challenges",
		shortDescription: "Hands-on problem sets & evaluation",
		iconName: "Trophy",
		domainId: "ai-ml"
	}
];
var PLAYGROUND_TOOL_IDS = [
	"playground",
	"programming-lab",
	"builder",
	"training-lab",
	"neural-network",
	"data-lab",
	"cyber-lab"
];
var SANDBOX_TOOL_IDS = [
	"neural-network",
	"training-lab",
	"challenges"
];
var AI_MODULE_IDS = [
	"module-0-intro-ai",
	"module-1-neurons",
	"module-2-data",
	"module-3-training",
	"module-4-layers",
	"module-5-pipelines"
];
var NavigationStore = class {
	currentSection = "dashboard";
	activeDomainId = "programming";
	activeModuleId = "module-0-intro-ai";
	activeLessonId = "prog-1-algorithms";
	isSidebarOpenMobile = false;
	isSidebarCollapsed = false;
	isGuidedLearningOpen = false;
	isPlaygroundOpen = true;
	isSandboxToolsOpen = false;
	builderStarterPrompt = null;
	labStarterPrompt = null;
	router = null;
	/**
	* Connected by SvelteKit's root +layout.svelte to delegate programmatic navigation to `goto()`.
	*/
	setRouter(navigator) {
		this.router = navigator;
	}
	/**
	* Synchronizes reactive UI state whenever SvelteKit's URL pathname changes.
	*/
	syncFromPathname(pathname) {
		const resolved = resolveRouteFromPathname(pathname);
		this.currentSection = resolved.section;
		if (resolved.domainId) this.activeDomainId = resolved.domainId;
		if (resolved.lessonId) this.activeLessonId = resolved.lessonId;
		if (resolved.moduleId) this.activeModuleId = resolved.moduleId;
		if (resolved.section === "learning") this.isGuidedLearningOpen = true;
		else if (PLAYGROUND_TOOL_IDS.includes(resolved.section)) this.isPlaygroundOpen = true;
		this.isSidebarOpenMobile = false;
	}
	pushUrl(url) {
		if (this.router) this.router(url);
		else if (typeof window !== "undefined") window.scrollTo({
			top: 0,
			behavior: "smooth"
		});
	}
	navigate(section) {
		this.currentSection = section;
		this.isSidebarOpenMobile = false;
		const navItem = NAVIGATION_ITEMS.find((n) => n.id === section);
		if (navItem?.domainId) this.activeDomainId = navItem.domainId;
		if (section === "learning") this.isGuidedLearningOpen = true;
		else if (PLAYGROUND_TOOL_IDS.includes(section)) this.isPlaygroundOpen = true;
		if (SANDBOX_TOOL_IDS.includes(section)) this.isSandboxToolsOpen = true;
		this.pushUrl(getSectionUrl(section, this.activeDomainId, this.activeLessonId));
	}
	navigateToModule(moduleId) {
		this.activeDomainId = "ai-ml";
		this.activeModuleId = moduleId;
		this.activeLessonId = moduleId;
		this.currentSection = "learning";
		this.isGuidedLearningOpen = true;
		this.isSidebarOpenMobile = false;
		this.pushUrl(getLessonUrl("ai-ml", moduleId));
	}
	navigateToDomainLesson(domainId, lessonId) {
		this.activeDomainId = domainId;
		this.activeLessonId = lessonId;
		if (domainId === "ai-ml" && AI_MODULE_IDS.includes(lessonId)) this.activeModuleId = lessonId;
		this.currentSection = "learning";
		this.isGuidedLearningOpen = true;
		this.isSidebarOpenMobile = false;
		this.pushUrl(getLessonUrl(domainId, lessonId));
	}
	selectDomain(domainId) {
		this.activeDomainId = domainId;
		if (domainId === "programming") this.activeLessonId = "prog-1-algorithms";
		else if (domainId === "ai-ml") this.activeLessonId = this.activeModuleId;
		else if (domainId === "data-science") this.activeLessonId = "data-1-tables";
		else if (domainId === "cybersecurity") this.activeLessonId = "cyber-1-passwords";
	}
	launchBuilderWithPrompt(prompt) {
		this.builderStarterPrompt = prompt;
		this.navigate("builder");
	}
	clearBuilderStarterPrompt() {
		this.builderStarterPrompt = null;
	}
	launchLabWithPrompt(section, prompt) {
		if (section === "builder") {
			this.launchBuilderWithPrompt(prompt);
			return;
		}
		this.labStarterPrompt = prompt;
		this.navigate(section);
	}
	clearLabStarterPrompt() {
		this.labStarterPrompt = null;
	}
	toggleGuidedLearning() {
		this.isGuidedLearningOpen = !this.isGuidedLearningOpen;
	}
	togglePlayground() {
		this.isPlaygroundOpen = !this.isPlaygroundOpen;
	}
	toggleSandboxTools() {
		this.isSandboxToolsOpen = !this.isSandboxToolsOpen;
	}
	toggleMobileSidebar() {
		this.isSidebarOpenMobile = !this.isSidebarOpenMobile;
	}
	closeMobileSidebar() {
		this.isSidebarOpenMobile = false;
	}
	hydrateSidebarPreference() {
		const saved = safeStorage.get({
			key: SIDEBAR_COLLAPSED_KEY,
			version: 1,
			fallback: false
		});
		this.isSidebarCollapsed = Boolean(saved);
	}
	setSidebarCollapsed(collapsed) {
		this.isSidebarCollapsed = collapsed;
		safeStorage.set(SIDEBAR_COLLAPSED_KEY, collapsed, 1);
	}
	toggleSidebarCollapsed() {
		this.setSidebarCollapsed(!this.isSidebarCollapsed);
	}
	getActiveItem() {
		return NAVIGATION_ITEMS.find((nav) => nav.id === this.currentSection) ?? NAVIGATION_ITEMS[0];
	}
};
var navigationStore = new NavigationStore();
export { navigationStore as t };

//# sourceMappingURL=navigation.svelte.js.map