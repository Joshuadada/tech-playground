import { h as clsx, i as derived, l as spread_props, m as attr, o as ensure_array_like, t as attr_class, u as stringify, y as escape_html } from "../../chunks/server.js";
import { t as cn } from "../../chunks/cn.js";
import "../../chunks/navigation.js";
import "../../chunks/state.js";
import { t as Icon } from "../../chunks/Icon.js";
import { t as Rotate_ccw } from "../../chunks/rotate-ccw.js";
import { t as Compass } from "../../chunks/compass.js";
import { n as PLAYGROUND_TOOL_IDS, r as navigationStore, t as NAVIGATION_ITEMS } from "../../chunks/navigation.svelte.js";
import { t as progressStore } from "../../chunks/progress.svelte.js";
import { _ as PLAYGROUND_LABS, a as getDomainLessonById, d as getGuidedModuleById, l as getTotalCurriculumLessonCount, m as ACTIVE_DOMAINS, o as getDomainLessons, u as GUIDED_MODULES, v as getDomainById } from "../../chunks/curriculum.js";
import { t as Button } from "../../chunks/Button.js";
import { n as Layers, t as X } from "../../chunks/x.js";
import { t as Book_open } from "../../chunks/book-open.js";
import { t as Circle_check } from "../../chunks/circle-check.js";
import { t as Flask_conical } from "../../chunks/flask-conical.js";
import { t as Blocks } from "../../chunks/blocks.js";
import { t as Network } from "../../chunks/network.js";
import { t as Folder_kanban } from "../../chunks/folder-kanban.js";
import { t as Trophy } from "../../chunks/trophy.js";
import { t as Code_xml } from "../../chunks/code-xml.js";
import { t as Database } from "../../chunks/database.js";
import { t as Shield_check } from "../../chunks/shield-check.js";
import { t as Badge } from "../../chunks/Badge.js";
import { t as Brain_circuit } from "../../chunks/brain-circuit.js";
import { t as Arrow_right } from "../../chunks/arrow-right.js";
import { t as Arrow_left } from "../../chunks/arrow-left.js";
import { t as MascotPip } from "../../chunks/MascotPip.js";
// node_modules/@lucide/svelte/dist/icons/chevron-down.svelte
var __iconData$3 = {
	"name": "chevron-down",
	"size": 24,
	"node": [["path", { "d": "m6 9 6 6 6-6" }]]
};
__iconData$3.node;
function Chevron_down($$renderer, $$props) {
	let { $$slots, $$events, ...props } = $$props;
	Icon($$renderer, spread_props([props, { icon: __iconData$3 }]));
}
// node_modules/@lucide/svelte/dist/icons/layout-dashboard.svelte
var __iconData$2 = {
	"name": "layout-dashboard",
	"size": 24,
	"node": [
		["rect", {
			"width": "7",
			"height": "9",
			"x": "3",
			"y": "3",
			"rx": "1"
		}],
		["rect", {
			"width": "7",
			"height": "5",
			"x": "14",
			"y": "3",
			"rx": "1"
		}],
		["rect", {
			"width": "7",
			"height": "9",
			"x": "14",
			"y": "12",
			"rx": "1"
		}],
		["rect", {
			"width": "7",
			"height": "5",
			"x": "3",
			"y": "16",
			"rx": "1"
		}]
	]
};
__iconData$2.node;
function Layout_dashboard($$renderer, $$props) {
	let { $$slots, $$events, ...props } = $$props;
	Icon($$renderer, spread_props([props, { icon: __iconData$2 }]));
}
// node_modules/@lucide/svelte/dist/icons/menu.svelte
var __iconData$1 = {
	"name": "menu",
	"size": 24,
	"node": [
		["path", { "d": "M4 5h16" }],
		["path", { "d": "M4 12h16" }],
		["path", { "d": "M4 19h16" }]
	]
};
__iconData$1.node;
function Menu($$renderer, $$props) {
	let { $$slots, $$events, ...props } = $$props;
	Icon($$renderer, spread_props([props, { icon: __iconData$1 }]));
}
// node_modules/@lucide/svelte/dist/icons/user-check.svelte
var __iconData = {
	"name": "user-check",
	"size": 24,
	"node": [
		["path", { "d": "m16 11 2 2 4-4" }],
		["path", { "d": "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" }],
		["circle", {
			"cx": "9",
			"cy": "7",
			"r": "4"
		}]
	]
};
__iconData.node;
function User_check($$renderer, $$props) {
	let { $$slots, $$events, ...props } = $$props;
	Icon($$renderer, spread_props([props, { icon: __iconData }]));
}
// src/lib/components/layout/Header.svelte
function Header($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const activeItem = derived(() => navigationStore.getActiveItem());
		const activeDomain = derived(() => getDomainById(navigationStore.activeDomainId));
		const activeLessonLabel = derived(() => {
			if (navigationStore.currentSection !== "learning") return null;
			if (navigationStore.activeDomainId === "ai-ml") {
				const mod = getGuidedModuleById(navigationStore.activeModuleId);
				return `${activeDomain().shortName} • Lesson ${mod.number}: ${mod.shortTitle}`;
			}
			const lesson = getDomainLessonById(navigationStore.activeLessonId);
			if (!lesson) return activeDomain().shortName;
			return `${activeDomain().shortName} • Lesson ${lesson.number}: ${lesson.shortTitle}`;
		});
		$$renderer.push(`<header class="sticky top-0 z-30 flex h-14 w-full items-center justify-between border-b border-slate-200/80 bg-white/95 px-4 backdrop-blur-md sm:px-8"><div class="flex min-w-0 items-center gap-3"><button type="button" class="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden" aria-label="Open navigation menu">`);
		Menu($$renderer, { class: "h-5 w-5" });
		$$renderer.push(`<!----></button> <div class="flex min-w-0 flex-wrap items-center gap-2 text-xs"><span class="font-semibold text-slate-400">Tech Playground</span> <span class="text-slate-300">/</span> <span class="font-semibold text-slate-700">${escape_html(activeItem().label)}</span> `);
		if (activeLessonLabel()) $$renderer.push(`<!--[0--><span class="text-slate-300">/</span> <span class="truncate font-medium text-blue-600">${escape_html(activeLessonLabel())}</span>`);
		else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--></div></div> <div class="flex shrink-0 items-center gap-1.5">`);
		Button($$renderer, {
			variant: "ghost",
			size: "sm",
			onclick: () => progressStore.openOnboarding(),
			ariaLabel: "Open quick orientation tour",
			class: "text-xs text-slate-600",
			children: ($$renderer) => {
				Compass($$renderer, { class: "h-3.5 w-3.5 text-blue-600" });
				$$renderer.push(`<!----> <span class="hidden sm:inline">Quick Tour</span>`);
			},
			$$slots: { default: true }
		});
		$$renderer.push(`<!----> `);
		Button($$renderer, {
			variant: "ghost",
			size: "sm",
			onclick: () => {
				if (confirm("Reset your local learning progress back to starting state?")) progressStore.resetProgress();
			},
			ariaLabel: "Reset local learner state",
			class: "text-xs text-slate-500",
			children: ($$renderer) => {
				Rotate_ccw($$renderer, { class: "h-3.5 w-3.5 text-slate-400" });
				$$renderer.push(`<!----> <span class="hidden md:inline">Reset Progress</span>`);
			},
			$$slots: { default: true }
		});
		$$renderer.push(`<!----></div></header>`);
	});
}
// src/lib/components/navigation/NavItem.svelte
function NavItem($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const { item, isActive, onselect } = $$props;
		const icons = {
			LayoutDashboard: Layout_dashboard,
			Compass,
			BookOpen: Book_open,
			Blocks,
			Network,
			FlaskConical: Flask_conical,
			FolderKanban: Folder_kanban,
			Trophy,
			UserCheck: User_check,
			Code2: Code_xml,
			Database,
			ShieldCheck: Shield_check
		};
		const IconComponent = derived(() => icons[item.iconName] ?? Layout_dashboard);
		$$renderer.push(`<button type="button"${attr("aria-current", isActive ? "page" : void 0)}${attr_class(clsx(cn("group flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm font-medium transition-all duration-150", "focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2", isActive ? "bg-blue-600 font-semibold text-white shadow-xs" : "text-slate-600 hover:bg-slate-100/90 hover:text-slate-900")))}><div class="flex min-w-0 items-center gap-3">`);
		if (IconComponent()) {
			$$renderer.push("<!--[-->");
			IconComponent()($$renderer, { class: cn("h-5 w-5 shrink-0 transition-transform duration-150 group-hover:scale-105", isActive ? "text-white" : "text-slate-500 group-hover:text-slate-700") });
			$$renderer.push("<!--]-->");
		} else {
			$$renderer.push("<!--[!-->");
			$$renderer.push("<!--]-->");
		}
		$$renderer.push(` <span class="truncate">${escape_html(item.label)}</span></div> `);
		if (item.badge) {
			$$renderer.push("<!--[0-->");
			Badge($$renderer, {
				variant: isActive ? "neutral" : "info",
				class: cn("shrink-0 px-1.5 py-0 text-[10px]", isActive && "border-white/20 bg-white/20 text-white"),
				children: ($$renderer) => {
					$$renderer.push(`<!---->${escape_html(item.badge)}`);
				},
				$$slots: { default: true }
			});
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--></button>`);
	});
}
// src/lib/components/layout/Sidebar.svelte
function Sidebar($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const activeSection = derived(() => navigationStore.currentSection);
		const activeDomainId = derived(() => navigationStore.activeDomainId);
		const activeLessonId = derived(() => navigationStore.activeLessonId);
		const activeModuleId = derived(() => navigationStore.activeModuleId);
		const isMobileOpen = derived(() => navigationStore.isSidebarOpenMobile);
		const isGuidedOpen = derived(() => navigationStore.isGuidedLearningOpen);
		const isPlaygroundOpen = derived(() => navigationStore.isPlaygroundOpen);
		const completedModuleIds = derived(() => progressStore.data.completedModuleIds);
		const totalLessons = getTotalCurriculumLessonCount();
		const completedTotal = derived(() => completedModuleIds().length);
		const earnedBadgesCount = derived(() => progressStore.data.earnedAchievementIds.length);
		const homeItem = NAVIGATION_ITEMS.find((i) => i.id === "dashboard");
		const exploreItem = NAVIGATION_ITEMS.find((i) => i.id === "explore");
		const projectsItem = NAVIGATION_ITEMS.find((i) => i.id === "projects");
		const progressItem = NAVIGATION_ITEMS.find((i) => i.id === "progress");
		const passportItem = NAVIGATION_ITEMS.find((i) => i.id === "passport");
		const isGuidedActive = derived(() => activeSection() === "learning");
		const isPlaygroundActive = derived(() => PLAYGROUND_TOOL_IDS.includes(activeSection()));
		const activeDomainLessonItems = derived(() => {
			if (activeDomainId() === "ai-ml") return GUIDED_MODULES.map((m) => ({
				id: m.id,
				number: m.number,
				shortTitle: m.shortTitle,
				isCurrent: isGuidedActive() && activeModuleId() === m.id
			}));
			return getDomainLessons(activeDomainId()).map((l) => ({
				id: l.id,
				number: l.number,
				shortTitle: l.shortTitle,
				isCurrent: isGuidedActive() && activeLessonId() === l.id
			}));
		});
		if (isMobileOpen()) $$renderer.push(`<!--[0--><div class="fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-xs transition-opacity lg:hidden" role="button" tabindex="0" aria-label="Close navigation overlay"></div>`);
		else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--> <aside${attr_class(clsx(cn("fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-slate-200/80 bg-white transition-transform duration-300 ease-in-out lg:z-30 lg:translate-x-0", isMobileOpen() ? "translate-x-0 shadow-2xl" : "-translate-x-full")))} aria-label="Main"><div class="flex h-18 items-center justify-between border-b border-slate-100 px-6"><button type="button" class="flex items-center gap-3 rounded-xl text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"><div class="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-teal-600 text-white shadow-xs">`);
		Layers($$renderer, { class: "h-5.5 w-5.5" });
		$$renderer.push(`<!----></div> <div><div class="flex items-center gap-1.5"><span class="text-base font-bold tracking-tight text-slate-900">Tech Playground</span></div> <p class="text-xs font-medium text-slate-500">Interactive Tech Ecosystem</p></div></button> <button type="button" class="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600 lg:hidden" aria-label="Close navigation sidebar">`);
		X($$renderer, { class: "h-5 w-5" });
		$$renderer.push(`<!----></button></div> <div class="flex-1 overflow-y-auto px-4 py-4"><nav class="space-y-4" aria-label="Primary"><div class="space-y-1"><p class="px-3 text-[10px] font-bold tracking-wider text-slate-400 uppercase">Discover</p> `);
		NavItem($$renderer, {
			item: homeItem,
			isActive: activeSection() === "dashboard",
			onselect: (id) => navigationStore.navigate(id)
		});
		$$renderer.push(`<!----> `);
		NavItem($$renderer, {
			item: exploreItem,
			isActive: activeSection() === "explore",
			onselect: (id) => navigationStore.navigate(id)
		});
		$$renderer.push(`<!----></div> <div class="space-y-1"><p class="px-3 text-[10px] font-bold tracking-wider text-slate-400 uppercase">Learn</p> <button type="button"${attr("aria-expanded", isGuidedOpen())} aria-controls="sidebar-guided-modules"${attr_class(clsx(cn("group flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm font-medium transition-all duration-150", "focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2", isGuidedActive() ? "bg-blue-50 font-semibold text-blue-700 ring-1 ring-blue-200/80" : "text-slate-700 hover:bg-slate-100/90 hover:text-slate-900")))}><div class="flex min-w-0 items-center gap-3">`);
		Book_open($$renderer, { class: cn("h-5 w-5 shrink-0", isGuidedActive() ? "text-blue-600" : "text-blue-500 group-hover:text-blue-600") });
		$$renderer.push(`<!----> <div class="min-w-0"><span class="block truncate leading-tight">Learn</span> <span class="block text-[10px] font-semibold text-slate-400">${escape_html(completedTotal())}/${escape_html(totalLessons)} lessons done</span></div></div> `);
		Chevron_down($$renderer, { class: cn("h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200", isGuidedOpen() && "rotate-180 text-blue-600") });
		$$renderer.push(`<!----></button> `);
		if (isGuidedOpen()) {
			$$renderer.push(`<!--[0--><div id="sidebar-guided-modules" class="mt-2 space-y-2 pl-2"><div class="grid grid-cols-2 gap-1 rounded-xl bg-slate-100/80 p-1"><!--[-->`);
			const each_array = ensure_array_like(ACTIVE_DOMAINS);
			for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
				let dom = each_array[$$index];
				$$renderer.push(`<button type="button"${attr_class(clsx(cn("rounded-lg px-2 py-1 text-[11px] font-semibold transition-colors", activeDomainId() === dom.id ? "bg-white text-slate-900 shadow-2xs" : "text-slate-500 hover:text-slate-800")))}>${escape_html(dom.shortName)}</button>`);
			}
			$$renderer.push(`<!--]--></div> <ol class="ml-2 space-y-1 border-l-2 border-blue-100 pl-3"><!--[-->`);
			const each_array_1 = ensure_array_like(activeDomainLessonItems());
			for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
				let item = each_array_1[$$index_1];
				const isCompleted = completedModuleIds().includes(item.id);
				$$renderer.push(`<li><button type="button"${attr("aria-current", item.isCurrent ? "page" : void 0)}${attr_class(clsx(cn("flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-xs font-medium transition-colors", "focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600", item.isCurrent ? "bg-blue-600 font-semibold text-white shadow-2xs" : "text-slate-600 hover:bg-slate-100 hover:text-slate-900")))}>`);
				if (isCompleted) {
					$$renderer.push("<!--[0-->");
					Circle_check($$renderer, {
						class: cn("h-4 w-4 shrink-0", item.isCurrent ? "text-emerald-200" : "text-emerald-600"),
						"aria-label": "Completed"
					});
				} else $$renderer.push(`<!--[-1--><span${attr_class(clsx(cn("flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-[10px] font-semibold", item.isCurrent ? "bg-white/20 text-white" : "bg-slate-200/80 text-slate-600")))}>${escape_html(item.number)}</span>`);
				$$renderer.push(`<!--]--> <span class="truncate">${escape_html(item.shortTitle)}</span></button></li>`);
			}
			$$renderer.push(`<!--]--></ol></div>`);
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--></div> <div class="space-y-1"><p class="px-3 text-[10px] font-bold tracking-wider text-slate-400 uppercase">Create</p> <button type="button"${attr("aria-expanded", isPlaygroundOpen())} aria-controls="sidebar-playground-labs"${attr_class(clsx(cn("group flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm font-medium transition-all duration-150", "focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2", isPlaygroundActive() ? "bg-blue-50 font-semibold text-blue-700 ring-1 ring-blue-200/80" : "text-slate-700 hover:bg-slate-100/90 hover:text-slate-900")))}><div class="flex min-w-0 items-center gap-3">`);
		Flask_conical($$renderer, { class: cn("h-5 w-5 shrink-0", isPlaygroundActive() ? "text-blue-600" : "text-teal-600 group-hover:text-blue-600") });
		$$renderer.push(`<!----> <div class="min-w-0"><span class="block truncate leading-tight">Playground</span> <span class="block text-[10px] font-semibold text-slate-400">${escape_html(PLAYGROUND_LABS.length)} interactive labs</span></div></div> `);
		Chevron_down($$renderer, { class: cn("h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200", isPlaygroundOpen() && "rotate-180 text-blue-600") });
		$$renderer.push(`<!----></button> `);
		if (isPlaygroundOpen()) {
			$$renderer.push(`<!--[0--><ul id="sidebar-playground-labs" class="mt-1.5 ml-4 space-y-1 border-l-2 border-slate-100 pl-3"><li><button type="button"${attr("aria-current", activeSection() === "playground" ? "page" : void 0)}${attr_class(clsx(cn("flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-left text-xs font-medium transition-colors", activeSection() === "playground" ? "bg-slate-900 font-semibold text-white" : "text-slate-600 hover:bg-slate-100 hover:text-slate-900")))}><span>All Playgrounds</span></button></li> <!--[-->`);
			const each_array_2 = ensure_array_like(PLAYGROUND_LABS);
			for (let $$index_2 = 0, $$length = each_array_2.length; $$index_2 < $$length; $$index_2++) {
				let lab = each_array_2[$$index_2];
				const isCurrent = activeSection() === lab.targetSection;
				$$renderer.push(`<li><button type="button"${attr("aria-current", isCurrent ? "page" : void 0)}${attr_class(clsx(cn("flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-xs font-medium transition-colors", isCurrent ? "bg-blue-600 font-semibold text-white shadow-2xs" : "text-slate-600 hover:bg-slate-100 hover:text-slate-900")))}><span class="truncate">${escape_html(lab.shortTitle)}</span></button></li>`);
			}
			$$renderer.push(`<!--]--></ul>`);
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--></div> <div class="pt-1">`);
		NavItem($$renderer, {
			item: projectsItem,
			isActive: activeSection() === "projects",
			onselect: (id) => navigationStore.navigate(id)
		});
		$$renderer.push(`<!----></div> <div class="space-y-1 border-t border-slate-100 pt-3"><p class="px-3 text-[10px] font-bold tracking-wider text-slate-400 uppercase">My Journey</p> `);
		NavItem($$renderer, {
			item: passportItem,
			isActive: activeSection() === "passport",
			onselect: (id) => navigationStore.navigate(id)
		});
		$$renderer.push(`<!----> `);
		NavItem($$renderer, {
			item: {
				...progressItem,
				badge: earnedBadgesCount() > 0 ? `${earnedBadgesCount()} ★` : void 0
			},
			isActive: activeSection() === "progress",
			onselect: (id) => navigationStore.navigate(id)
		});
		$$renderer.push(`<!----></div></nav></div></aside>`);
	});
}
// src/lib/components/onboarding/OnboardingModal.svelte
function OnboardingModal($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const isOpen = derived(() => progressStore.isOnboardingOpen);
		let stepIndex = 0;
		const steps = [
			{
				title: "Welcome to Tech Playground!",
				badge: "Step 1 of 4 • Orientation",
				mood: "welcoming",
				icon: Compass,
				accentBg: "bg-blue-50 text-blue-700 border-blue-200",
				description: "Learn technology by seeing how it works, experimenting with real simulations, and building practical projects—from Programming and AI to Data Science and Cybersecurity.",
				tip: "Use \"Explore\" to browse domains, \"Learn\" for guided lessons, and \"Playground\" to experiment freely."
			},
			{
				title: "Programming & Problem Solving",
				badge: "Step 2 of 4 • Programming (Teal)",
				mood: "curious",
				icon: Code_xml,
				accentBg: "bg-teal-50 text-teal-700 border-teal-200",
				description: "Watch how computers follow step-by-step instructions. Trace live variables, test if/else decisions, and step through loops before writing real JavaScript.",
				tip: "You do not need prior coding experience to begin Programming Foundations."
			},
			{
				title: "Artificial Intelligence & Machine Learning",
				badge: "Step 3 of 4 • AI & ML (Purple)",
				mood: "explaining",
				icon: Brain_circuit,
				accentBg: "bg-purple-50 text-purple-700 border-purple-200",
				description: "Inspect artificial neurons, train real neural networks with gradient descent, and assemble visual Blockly AI pipelines—all right in your browser.",
				tip: "AI Foundations has a visual entry point so you can explore it anytime, even before coding."
			},
			{
				title: "Data Science, Cyber Safety & Projects",
				badge: "Step 4 of 4 • Build & Defend",
				mood: "celebrating",
				icon: Database,
				accentBg: "bg-emerald-50 text-emerald-700 border-emerald-200",
				description: "Query interactive tables with SQL, practise defensive cybersecurity (password entropy, phishing detection, ciphers), and apply your skills in guided projects.",
				tip: "Your progress is saved privately in this browser—no account required."
			}
		];
		const currentStep = derived(() => steps[stepIndex] ?? steps[0]);
		function handleStartProgramming() {
			stepIndex = 0;
			progressStore.completeOnboarding();
			navigationStore.navigateToDomainLesson("programming", "prog-1-algorithms");
		}
		function handleStartAI() {
			stepIndex = 0;
			progressStore.completeOnboarding();
			navigationStore.navigateToModule("module-0-intro-ai");
		}
		if (isOpen()) {
			$$renderer.push(`<!--[0--><div class="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs" role="dialog" aria-modal="true" aria-labelledby="onboarding-title"><div class="relative w-full max-w-lg overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl"><div class="flex items-center justify-between border-b border-slate-100 px-6 py-4"><span${attr_class(`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${stringify(currentStep().accentBg)}`)}>${escape_html(currentStep().badge)}</span> <button type="button" aria-label="Skip orientation tour" class="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700">`);
			X($$renderer, { class: "h-4 w-4" });
			$$renderer.push(`<!----></button></div> <div class="space-y-4 px-6 py-6"><div class="flex flex-col items-center gap-4 sm:flex-row sm:items-start"><div class="shrink-0">`);
			MascotPip($$renderer, {
				mood: currentStep().mood,
				size: "md",
				label: `Pip ${currentStep().mood}`
			});
			$$renderer.push(`<!----></div> <div class="space-y-1.5 text-center sm:text-left"><h2 id="onboarding-title" class="text-xl font-bold text-slate-900">${escape_html(currentStep().title)}</h2> <p class="text-sm leading-relaxed text-slate-600">${escape_html(currentStep().description)}</p></div></div> <div class="rounded-xl border border-slate-200/80 bg-slate-50 px-4 py-3 text-xs text-slate-700"><strong class="font-semibold text-slate-900">Tip:</strong> ${escape_html(currentStep().tip)}</div> <div class="flex items-center justify-center gap-2 pt-2" aria-label="Tour progress"><!--[-->`);
			const each_array = ensure_array_like(steps);
			for (let idx = 0, $$length = each_array.length; idx < $$length; idx++) {
				each_array[idx];
				$$renderer.push(`<button type="button"${attr("aria-label", `Go to tour step ${idx + 1}`)}${attr_class(`h-2 rounded-full transition-all ${idx === stepIndex ? "w-7 bg-blue-600" : "w-2 bg-slate-200 hover:bg-slate-300"}`)}></button>`);
			}
			$$renderer.push(`<!--]--></div></div> <div class="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 bg-slate-50/70 px-6 py-4"><button type="button" class="text-xs font-medium text-slate-500 transition-colors hover:text-slate-800">Skip for now</button> <div class="flex items-center gap-2">`);
			if (stepIndex > 0) {
				$$renderer.push("<!--[0-->");
				Button($$renderer, {
					variant: "outline",
					size: "sm",
					onclick: () => stepIndex -= 1,
					children: ($$renderer) => {
						Arrow_left($$renderer, { class: "h-3.5 w-3.5" });
						$$renderer.push(`<!----> <span>Back</span>`);
					},
					$$slots: { default: true }
				});
			} else $$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]--> `);
			if (stepIndex < steps.length - 1) {
				$$renderer.push("<!--[0-->");
				Button($$renderer, {
					variant: "primary",
					size: "sm",
					onclick: () => stepIndex += 1,
					children: ($$renderer) => {
						$$renderer.push(`<span>Next</span> `);
						Arrow_right($$renderer, { class: "h-3.5 w-3.5" });
						$$renderer.push(`<!---->`);
					},
					$$slots: { default: true }
				});
			} else {
				$$renderer.push("<!--[-1-->");
				Button($$renderer, {
					variant: "outline",
					size: "sm",
					onclick: handleStartAI,
					children: ($$renderer) => {
						$$renderer.push(`<span>Start AI Track</span>`);
					},
					$$slots: { default: true }
				});
				$$renderer.push(`<!----> `);
				Button($$renderer, {
					variant: "primary",
					size: "sm",
					onclick: handleStartProgramming,
					children: ($$renderer) => {
						Circle_check($$renderer, { class: "h-4 w-4" });
						$$renderer.push(`<!----> <span>Start Programming</span>`);
					},
					$$slots: { default: true }
				});
				$$renderer.push(`<!---->`);
			}
			$$renderer.push(`<!--]--></div></div></div></div>`);
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]-->`);
	});
}
// src/lib/components/layout/AppShell.svelte
function AppShell($$renderer, $$props) {
	const { children } = $$props;
	$$renderer.push(`<div class="min-h-screen bg-slate-50 font-sans text-slate-900 antialiased selection:bg-blue-100 selection:text-blue-900"><a href="#main-content" class="skip-link">Skip to main content</a> `);
	Sidebar($$renderer, {});
	$$renderer.push(`<!----> <div class="flex min-w-0 flex-1 flex-col lg:pl-72">`);
	Header($$renderer, {});
	$$renderer.push(`<!----> <main class="flex-1 px-4 py-6 sm:px-8 sm:py-8" id="main-content" tabindex="-1"><div class="mx-auto max-w-7xl">`);
	children?.($$renderer);
	$$renderer.push(`<!----></div></main></div> `);
	OnboardingModal($$renderer, {});
	$$renderer.push(`<!----></div>`);
}
// src/routes/+layout.svelte
function _layout($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const { children } = $$props;
		AppShell($$renderer, {
			children: ($$renderer) => {
				children?.($$renderer);
				$$renderer.push(`<!---->`);
			},
			$$slots: { default: true }
		});
	});
}
export { _layout as default };

//# sourceMappingURL=_layout.svelte.js.map