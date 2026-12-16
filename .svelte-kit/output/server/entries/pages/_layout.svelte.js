import { h as clsx, i as derived, l as spread_props, m as attr, o as ensure_array_like, t as attr_class, u as stringify, y as escape_html } from "../../chunks/server.js";
import { t as cn } from "../../chunks/cn.js";
import "../../chunks/navigation.js";
import { n as page, t as House } from "../../chunks/house.js";
import { t as navigationStore } from "../../chunks/navigation.svelte.js";
import { t as audioManager } from "../../chunks/audio-manager.svelte.js";
import { n as ACHIEVEMENT_DEFINITIONS, o as computeLevelProgress, t as progressStore } from "../../chunks/progress.svelte.js";
import { t as Menu } from "../../chunks/menu.js";
import { t as Rotate_ccw } from "../../chunks/rotate-ccw.js";
import { t as Compass } from "../../chunks/compass.js";
import { i as getDomainUrl, l as getSectionUrl, n as getBreadcrumbsForPathname, r as getDomainMetaBySlug } from "../../chunks/routing.js";
import { n as Volume_2, t as Volume_x } from "../../chunks/volume-x.js";
import { t as Button } from "../../chunks/Button.js";
import { t as Icon } from "../../chunks/Icon.js";
import { _ as PLAYGROUND_LABS, l as getTotalCurriculumLessonCount, m as ACTIVE_DOMAINS, r as PROGRAMMING_LESSONS, v as getDomainById } from "../../chunks/curriculum.js";
import { t as Layers } from "../../chunks/layers.js";
import { t as Flask_conical } from "../../chunks/flask-conical.js";
import { t as Folder_kanban } from "../../chunks/folder-kanban.js";
import { t as Trophy } from "../../chunks/trophy.js";
import { t as Chart_column } from "../../chunks/chart-column.js";
import { n as Chevron_down, t as ProgressiveDialogue } from "../../chunks/ProgressiveDialogue.js";
import { t as LearnerAvatarSvg } from "../../chunks/LearnerAvatarSvg.js";
import { t as X } from "../../chunks/x.js";
import { t as Circle_check } from "../../chunks/circle-check.js";
import { t as Arrow_right } from "../../chunks/arrow-right.js";
import { t as Arrow_left } from "../../chunks/arrow-left.js";
import { t as Award } from "../../chunks/award.js";
import { t as Sparkles } from "../../chunks/sparkles.js";
import { n as getGuideByDomain } from "../../chunks/character-registry.js";
import { n as narrationService } from "../../chunks/narration.svelte.js";
import { t as MascotPip } from "../../chunks/MascotPip.js";
import { t as Info } from "../../chunks/info.js";
import "../../chunks/storage.js";
// src/lib/features/notifications/notification-store.svelte.ts
var MAX_VISIBLE_TOASTS = 3;
var DEDUPE_WINDOW_MS = 3500;
var NotificationStore = class {
	toasts = [];
	celebration = null;
	recentKeys = /* @__PURE__ */ new Map();
	timers = /* @__PURE__ */ new Map();
	nextId = 1;
	push(input) {
		const now = Date.now();
		const key = input.dedupeKey ?? `${input.category}:${input.title}`;
		const lastSeen = this.recentKeys.get(key);
		if (lastSeen && now - lastSeen < DEDUPE_WINDOW_MS) return null;
		this.recentKeys.set(key, now);
		const id = `toast-${this.nextId++}`;
		const durationMs = input.durationMs ?? (input.category === "achievement" ? 5500 : 3800);
		const toast = {
			id,
			category: input.category,
			title: input.title,
			description: input.description,
			durationMs,
			dedupeKey: key
		};
		const updated = [...this.toasts, toast];
		if (updated.length > MAX_VISIBLE_TOASTS) {
			const removed = updated.shift();
			if (removed) this.clearTimer(removed.id);
		}
		this.toasts = updated;
		if (typeof window !== "undefined" && durationMs > 0) {
			const timer = setTimeout(() => {
				this.dismiss(id);
			}, durationMs);
			this.timers.set(id, timer);
		}
		return id;
	}
	dismiss(id) {
		this.clearTimer(id);
		this.toasts = this.toasts.filter((t) => t.id !== id);
	}
	clearAll() {
		for (const id of this.timers.keys()) this.clearTimer(id);
		this.toasts = [];
	}
	celebrationTimer = null;
	showCelebration(data) {
		this.celebration = data;
		if (this.celebrationTimer) clearTimeout(this.celebrationTimer);
		if (typeof window !== "undefined") this.celebrationTimer = setTimeout(() => {
			this.celebration = null;
			this.celebrationTimer = null;
		}, 6500);
	}
	dismissCelebration() {
		if (this.celebrationTimer) {
			clearTimeout(this.celebrationTimer);
			this.celebrationTimer = null;
		}
		this.celebration = null;
	}
	clearTimer(id) {
		const timer = this.timers.get(id);
		if (timer) {
			clearTimeout(timer);
			this.timers.delete(id);
		}
	}
};
var notificationStore = new NotificationStore();
// node_modules/@lucide/svelte/dist/icons/corner-down-right.svelte
var __iconData$4 = {
	"name": "corner-down-right",
	"size": 24,
	"node": [["path", { "d": "m15 10 5 5-5 5" }], ["path", { "d": "M4 4v7a4 4 0 0 0 4 4h12" }]]
};
__iconData$4.node;
function Corner_down_right($$renderer, $$props) {
	let { $$slots, $$events, ...props } = $$props;
	Icon($$renderer, spread_props([props, { icon: __iconData$4 }]));
}
// node_modules/@lucide/svelte/dist/icons/map.svelte
var __iconData$3 = {
	"name": "map",
	"size": 24,
	"node": [
		["path", { "d": "M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z" }],
		["path", { "d": "M15 5.764v15" }],
		["path", { "d": "M9 3.236v15" }]
	]
};
__iconData$3.node;
function Map$1($$renderer, $$props) {
	let { $$slots, $$events, ...props } = $$props;
	Icon($$renderer, spread_props([props, { icon: __iconData$3 }]));
}
// node_modules/@lucide/svelte/dist/icons/panel-left-close.svelte
var __iconData$2 = {
	"name": "panel-left-close",
	"size": 24,
	"node": [
		["rect", {
			"width": "18",
			"height": "18",
			"x": "3",
			"y": "3",
			"rx": "2"
		}],
		["path", { "d": "M9 3v18" }],
		["path", { "d": "m16 15-3-3 3-3" }]
	],
	"aliases": ["sidebar-close"]
};
__iconData$2.node;
function Panel_left_close($$renderer, $$props) {
	let { $$slots, $$events, ...props } = $$props;
	Icon($$renderer, spread_props([props, { icon: __iconData$2 }]));
}
// node_modules/@lucide/svelte/dist/icons/panel-left-open.svelte
var __iconData$1 = {
	"name": "panel-left-open",
	"size": 24,
	"node": [
		["rect", {
			"width": "18",
			"height": "18",
			"x": "3",
			"y": "3",
			"rx": "2"
		}],
		["path", { "d": "M9 3v18" }],
		["path", { "d": "m14 9 3 3-3 3" }]
	],
	"aliases": ["sidebar-open"]
};
__iconData$1.node;
function Panel_left_open($$renderer, $$props) {
	let { $$slots, $$events, ...props } = $$props;
	Icon($$renderer, spread_props([props, { icon: __iconData$1 }]));
}
// node_modules/@lucide/svelte/dist/icons/user-round.svelte
var __iconData = {
	"name": "user-round",
	"size": 24,
	"node": [["circle", {
		"cx": "12",
		"cy": "8",
		"r": "5"
	}], ["path", { "d": "M20 21a8 8 0 0 0-16 0" }]],
	"aliases": ["user-2"]
};
__iconData.node;
function User_round($$renderer, $$props) {
	let { $$slots, $$events, ...props } = $$props;
	Icon($$renderer, spread_props([props, { icon: __iconData }]));
}
// src/lib/features/audio/AudioSettingsMenu.svelte
function AudioSettingsMenu($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let isOpen = false;
		const settings = derived(() => audioManager.settings);
		derived(() => audioManager.getActiveThemeDefinition());
		$$renderer.push(`<div class="relative" data-audio-menu=""><button type="button"${attr("aria-expanded", isOpen)} aria-haspopup="dialog" aria-label="Audio &amp; Voice Settings" class="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600">`);
		if (settings().masterMuted) {
			$$renderer.push("<!--[0-->");
			Volume_x($$renderer, { class: "h-3.5 w-3.5 text-amber-600" });
			$$renderer.push(`<!----> <span class="hidden sm:inline">Muted</span>`);
		} else {
			$$renderer.push("<!--[-1-->");
			Volume_2($$renderer, { class: "h-3.5 w-3.5 text-blue-600" });
			$$renderer.push(`<!----> <span class="hidden sm:inline">Audio</span>`);
		}
		$$renderer.push(`<!--]--></button> `);
		$$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--></div>`);
	});
}
// src/lib/components/layout/Header.svelte
function Header($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const breadcrumbs = derived(() => getBreadcrumbsForPathname(page.url.pathname, page.url.hash));
		$$renderer.push(`<header class="sticky top-0 z-30 flex h-14 w-full items-center justify-between border-b border-slate-200/80 bg-white/95 px-4 backdrop-blur-md sm:px-8"><div class="flex min-w-0 items-center gap-3"><button type="button" class="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden" aria-label="Open navigation menu">`);
		Menu($$renderer, { class: "h-5 w-5" });
		$$renderer.push(`<!----></button> <nav aria-label="Breadcrumb" class="flex min-w-0 flex-wrap items-center gap-1.5 text-xs"><a href="/home" class="font-semibold text-slate-400 transition-colors hover:text-slate-700 focus:outline-none focus-visible:underline">Tech Playground</a> <!--[-->`);
		const each_array = ensure_array_like(breadcrumbs());
		for (let idx = 0, $$length = each_array.length; idx < $$length; idx++) {
			let crumb = each_array[idx];
			$$renderer.push(`<span class="text-slate-300" aria-hidden="true">/</span> `);
			if (crumb.href && idx < breadcrumbs().length - 1) $$renderer.push(`<!--[0--><a${attr("href", crumb.href)} class="font-semibold text-slate-600 transition-colors hover:text-blue-600 focus:outline-none focus-visible:underline">${escape_html(crumb.label)}</a>`);
			else $$renderer.push(`<!--[-1--><span aria-current="page"${attr_class(`truncate font-semibold ${idx === breadcrumbs().length - 1 && breadcrumbs().length > 1 ? "text-blue-700" : "text-slate-800"}`)}>${escape_html(crumb.label)}</span>`);
			$$renderer.push(`<!--]-->`);
		}
		$$renderer.push(`<!--]--></nav></div> <div class="flex shrink-0 items-center gap-1.5">`);
		AudioSettingsMenu($$renderer, {});
		$$renderer.push(`<!----> `);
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
// src/lib/platform/sidebar-config.ts
var DISCOVER_LINKS = [{
	id: "home",
	label: "Home",
	href: getSectionUrl("dashboard"),
	icon: "house",
	sectionId: "dashboard"
}, {
	id: "explore-worlds",
	label: "Explore Worlds",
	href: getSectionUrl("explore"),
	icon: "compass",
	sectionId: "explore",
	prominent: true
}];
var LEARNING_TOP_LINKS = [{
	id: "my-adventures",
	label: "My Adventures",
	href: "/learn",
	icon: "map",
	sectionId: "learning",
	matchPrefix: true
}];
var LEARNING_BOTTOM_LINKS = [{
	id: "my-projects",
	label: "My Projects",
	href: getSectionUrl("projects"),
	icon: "folder",
	sectionId: "projects",
	matchPrefix: true
}];
var UNIVERSE_LINKS = [
	{
		id: "my-avatar",
		label: "My Avatar",
		href: getSectionUrl("passport"),
		icon: "user",
		sectionId: "passport"
	},
	{
		id: "achievements",
		label: "Achievements",
		href: `${getSectionUrl("progress")}#achievements`,
		icon: "trophy",
		sectionId: "progress",
		hash: "#achievements"
	},
	{
		id: "my-progress",
		label: "My Progress",
		href: getSectionUrl("progress"),
		icon: "chart",
		sectionId: "progress"
	}
];
var LABORATORY_LINKS = [{
	id: "all-playgrounds",
	label: "All Playgrounds",
	href: getSectionUrl("playground"),
	sectionId: "playground"
}, ...PLAYGROUND_LABS.map((lab) => ({
	id: lab.id,
	label: lab.shortTitle,
	href: getSectionUrl(lab.targetSection),
	sectionId: lab.targetSection
}))];
/**
* Pure helper to determine whether a sidebar link matches the current SvelteKit URL pathname + hash.
*/
function isSidebarLinkActive(pathname, hash, link) {
	const cleanPath = pathname.replace(/\/+$/, "") || "/";
	const [targetPath] = link.href.split("#");
	const cleanTarget = (targetPath || "/").replace(/\/+$/, "") || "/";
	if (link.hash) return cleanPath === cleanTarget && hash === link.hash;
	if (link.id === "my-progress" && hash === "#achievements") return false;
	if (link.matchPrefix) return cleanPath === cleanTarget || cleanPath.startsWith(`${cleanTarget}/`);
	return cleanPath === cleanTarget;
}
// src/lib/components/navigation/SidebarBrand.svelte
function SidebarBrand($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const { collapsed = false, onNavigate } = $$props;
		$$renderer.push(`<a href="/home" aria-label="Tech Playground Home"${attr("title", collapsed ? "Tech Playground - Interactive Tech Ecosystem" : void 0)}${attr_class(clsx(cn("group flex items-center gap-3 rounded-xl transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950", collapsed ? "justify-center p-1" : "min-w-0 pr-1")))}><div class="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 via-blue-500 to-indigo-600 text-slate-950 shadow-md shadow-cyan-500/20 transition-transform duration-150 group-hover:scale-105 motion-reduce:transition-none">`);
		Layers($$renderer, { class: "h-5 w-5 stroke-[2.25]" });
		$$renderer.push(`<!----></div> `);
		if (!collapsed) $$renderer.push(`<!--[0--><div class="min-w-0"><span class="block truncate text-sm font-extrabold tracking-tight text-white">Tech Playground</span> <span class="block truncate text-[11px] font-medium text-slate-400">Interactive Tech Ecosystem</span></div>`);
		else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--></a>`);
	});
}
// src/lib/components/navigation/SidebarToggle.svelte
function SidebarToggle($$renderer, $$props) {
	const { collapsed, ontoggle } = $$props;
	$$renderer.push(`<button type="button"${attr("aria-expanded", !collapsed)}${attr("aria-label", collapsed ? "Expand navigation sidebar" : "Collapse navigation sidebar")}${attr("title", collapsed ? "Expand sidebar" : "Collapse sidebar")} class="hidden h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-800/80 bg-slate-900/70 text-slate-400 transition-colors hover:border-slate-700 hover:bg-slate-800 hover:text-cyan-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 lg:inline-flex">`);
	if (collapsed) {
		$$renderer.push("<!--[0-->");
		Panel_left_open($$renderer, { class: "h-4 w-4" });
	} else {
		$$renderer.push("<!--[-1-->");
		Panel_left_close($$renderer, { class: "h-4 w-4" });
	}
	$$renderer.push(`<!--]--></button>`);
}
// src/lib/components/navigation/SidebarNavigationGroup.svelte
function SidebarNavigationGroup($$renderer, $$props) {
	const { label, collapsed = false, children } = $$props;
	$$renderer.push(`<div class="space-y-1" role="group"${attr("aria-label", label)}>`);
	if (collapsed) $$renderer.push(`<!--[0--><div class="mx-2 my-2 h-px bg-slate-800/90" aria-hidden="true"></div>`);
	else $$renderer.push(`<!--[-1--><p class="px-3 pb-1 text-[10px] font-bold tracking-widest text-slate-500 uppercase">${escape_html(label)}</p>`);
	$$renderer.push(`<!--]--> `);
	children?.($$renderer);
	$$renderer.push(`<!----></div>`);
}
// src/lib/components/navigation/SidebarNavigationItem.svelte
function SidebarNavigationItem($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const { href, label, icon, isActive, collapsed = false, prominent = false, badgeText, onNavigate } = $$props;
		const IconComponent = derived(() => {
			switch (icon) {
				case "house": return House;
				case "compass": return Compass;
				case "map": return Map$1;
				case "flask": return Flask_conical;
				case "folder": return Folder_kanban;
				case "user": return User_round;
				case "trophy": return Trophy;
				case "chart": return Chart_column;
			}
		});
		$$renderer.push(`<a${attr("href", href)}${attr("aria-current", isActive ? "page" : void 0)}${attr("aria-label", collapsed ? label : void 0)}${attr("title", collapsed ? label : void 0)}${attr_class(clsx(cn("group relative flex items-center rounded-xl text-sm font-medium transition-all duration-150 motion-reduce:transition-none", "focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950", collapsed ? "justify-center px-2 py-2.5" : "justify-between gap-3 px-3 py-2.5", isActive ? "bg-cyan-500/15 font-semibold text-white ring-1 ring-cyan-400/30" : prominent ? "bg-slate-900/90 text-slate-100 ring-1 ring-slate-800 hover:bg-slate-800/90 hover:text-white hover:ring-cyan-500/30" : "text-slate-300 hover:bg-slate-900/90 hover:text-white")))}>`);
		if (isActive) $$renderer.push(`<!--[0--><span class="absolute top-2 bottom-2 left-0 w-1 rounded-r-full bg-cyan-400" aria-hidden="true"></span>`);
		else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--> <span${attr_class(clsx(cn("flex min-w-0 items-center", collapsed ? "justify-center" : "gap-3")))}>`);
		if (IconComponent()) {
			$$renderer.push("<!--[-->");
			IconComponent()($$renderer, { class: cn("h-[18px] w-[18px] shrink-0 transition-transform duration-150 group-hover:scale-105 motion-reduce:transition-none", isActive ? "text-cyan-300" : prominent ? "text-cyan-400 group-hover:text-cyan-300" : "text-slate-400 group-hover:text-cyan-300") });
			$$renderer.push("<!--]-->");
		} else {
			$$renderer.push("<!--[!-->");
			$$renderer.push("<!--]-->");
		}
		$$renderer.push(` `);
		if (!collapsed) $$renderer.push(`<!--[0--><span class="truncate leading-tight">${escape_html(label)}</span>`);
		else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--></span> `);
		if (!collapsed && badgeText) $$renderer.push(`<!--[0--><span${attr_class(clsx(cn("shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold tracking-wide", isActive ? "bg-cyan-400/20 text-cyan-200" : "bg-slate-800 text-slate-300 group-hover:bg-slate-700")))}>${escape_html(badgeText)}</span>`);
		else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--> `);
		if (collapsed) {
			$$renderer.push(`<!--[0--><span role="tooltip" class="pointer-events-none absolute left-full z-50 ml-3 hidden whitespace-nowrap rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-xs font-semibold text-white shadow-xl group-hover:block group-focus-visible:block">${escape_html(label)} `);
			if (badgeText) $$renderer.push(`<!--[0--><span class="ml-1.5 text-cyan-300">(${escape_html(badgeText)})</span>`);
			else $$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]--></span>`);
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--></a>`);
	});
}
// src/lib/components/navigation/SidebarLabsAccordion.svelte
function SidebarLabsAccordion($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const { pathname, isOpen, collapsed = false, ontoggle, onNavigate } = $$props;
		const cleanPath = derived(() => pathname.replace(/\/+$/, "") || "/");
		const isAnyLabActive = derived(() => cleanPath() === "/playground" || cleanPath().startsWith("/playground/"));
		if (collapsed) {
			$$renderer.push(`<!--[0--><a href="/playground"${attr("aria-current", isAnyLabActive() ? "page" : void 0)} aria-label="Laboratories" title="Laboratories - 6 interactive labs"${attr_class(clsx(cn("group relative flex items-center justify-center rounded-xl px-2 py-2.5 text-sm font-medium transition-all duration-150 motion-reduce:transition-none", "focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950", isAnyLabActive() ? "bg-cyan-500/15 font-semibold text-white ring-1 ring-cyan-400/30" : "text-slate-300 hover:bg-slate-900/90 hover:text-white")))}>`);
			if (isAnyLabActive()) $$renderer.push(`<!--[0--><span class="absolute top-2 bottom-2 left-0 w-1 rounded-r-full bg-cyan-400" aria-hidden="true"></span>`);
			else $$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]--> `);
			Flask_conical($$renderer, { class: cn("h-[18px] w-[18px] shrink-0 transition-transform duration-150 group-hover:scale-105 motion-reduce:transition-none", isAnyLabActive() ? "text-cyan-300" : "text-slate-400 group-hover:text-cyan-300") });
			$$renderer.push(`<!----> <span role="tooltip" class="pointer-events-none absolute left-full z-50 ml-3 hidden whitespace-nowrap rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-xs font-semibold text-white shadow-xl group-hover:block group-focus-visible:block">Laboratories <span class="ml-1 text-cyan-300">(6 labs)</span></span></a>`);
		} else {
			$$renderer.push(`<!--[-1--><div class="space-y-1"><button type="button"${attr("aria-expanded", isOpen)} aria-controls="sidebar-laboratories-submenu"${attr_class(clsx(cn("group relative flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-left text-sm font-medium transition-all duration-150 motion-reduce:transition-none", "focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950", isAnyLabActive() ? "bg-cyan-500/15 font-semibold text-white ring-1 ring-cyan-400/30" : "text-slate-300 hover:bg-slate-900/90 hover:text-white")))}>`);
			if (isAnyLabActive()) $$renderer.push(`<!--[0--><span class="absolute top-2 bottom-2 left-0 w-1 rounded-r-full bg-cyan-400" aria-hidden="true"></span>`);
			else $$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]--> <span class="flex min-w-0 items-center gap-3">`);
			Flask_conical($$renderer, { class: cn("h-[18px] w-[18px] shrink-0 transition-transform duration-150 group-hover:scale-105 motion-reduce:transition-none", isAnyLabActive() ? "text-cyan-300" : "text-slate-400 group-hover:text-cyan-300") });
			$$renderer.push(`<!----> <span class="truncate leading-tight">Laboratories</span></span> `);
			Chevron_down($$renderer, { class: cn("h-4 w-4 shrink-0 text-slate-500 transition-transform duration-200 motion-reduce:transition-none", isOpen && "rotate-180 text-cyan-300") });
			$$renderer.push(`<!----></button> `);
			if (isOpen) {
				$$renderer.push(`<!--[0--><ul id="sidebar-laboratories-submenu" class="ml-5 space-y-0.5 border-l border-slate-800 pl-3"><!--[-->`);
				const each_array = ensure_array_like(LABORATORY_LINKS);
				for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
					let lab = each_array[$$index];
					const isLabActive = cleanPath() === lab.href;
					$$renderer.push(`<li><a${attr("href", lab.href)}${attr("aria-current", isLabActive ? "page" : void 0)}${attr_class(clsx(cn("flex items-center justify-between rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors duration-150 motion-reduce:transition-none", "focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400", isLabActive ? "bg-cyan-500/20 font-semibold text-cyan-200" : "text-slate-400 hover:bg-slate-900 hover:text-slate-100")))}><span class="truncate">${escape_html(lab.label)}</span> `);
					if (isLabActive) $$renderer.push(`<!--[0--><span class="h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" aria-hidden="true"></span>`);
					else $$renderer.push("<!--[-1-->");
					$$renderer.push(`<!--]--></a></li>`);
				}
				$$renderer.push(`<!--]--></ul>`);
			} else $$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]--></div>`);
		}
		$$renderer.push(`<!--]-->`);
	});
}
// src/lib/components/navigation/SidebarProfile.svelte
function SidebarProfile($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const { collapsed = false, onNavigate } = $$props;
		const avatar = derived(() => progressStore.data.avatar);
		const levelInfo = derived(() => computeLevelProgress(progressStore.data.xpLedger.totalXp));
		$$renderer.push(`<div class="border-t border-slate-800/90 p-3"><a href="/dashboard/passport"${attr("aria-label", `${avatar().displayName}, Level ${levelInfo().level}, ${levelInfo().currentXp} XP - Open Avatar & Passport`)}${attr("title", collapsed ? `${avatar().displayName} • Lvl ${levelInfo().level} (${levelInfo().currentXp} XP)` : void 0)}${attr_class(clsx(cn("group relative flex items-center rounded-xl border border-slate-800/80 bg-slate-900/70 transition-colors hover:border-cyan-500/40 hover:bg-slate-900", "focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950", collapsed ? "justify-center p-1.5" : "gap-2.5 p-2")))}>`);
		LearnerAvatarSvg($$renderer, {
			avatar: avatar(),
			size: "sm",
			class: "h-8 w-8 shrink-0 rounded-lg ring-1 ring-cyan-400/30"
		});
		$$renderer.push(`<!----> `);
		if (!collapsed) $$renderer.push(`<!--[0--><div class="min-w-0 flex-1"><p class="truncate text-xs font-bold text-white">${escape_html(avatar().displayName)}</p> <p class="truncate text-[11px] font-medium text-cyan-300/90">Lvl ${escape_html(levelInfo().level)} • ${escape_html(levelInfo().currentXp)} XP</p></div>`);
		else $$renderer.push(`<!--[-1--><span role="tooltip" class="pointer-events-none absolute left-full z-50 ml-3 hidden whitespace-nowrap rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-xs font-semibold text-white shadow-xl group-hover:block group-focus-visible:block">${escape_html(avatar().displayName)} <span class="ml-1.5 text-cyan-300">Lvl ${escape_html(levelInfo().level)} • ${escape_html(levelInfo().currentXp)} XP</span></span>`);
		$$renderer.push(`<!--]--></a></div>`);
	});
}
// src/lib/components/navigation/MobileNavigationDrawer.svelte
function MobileNavigationDrawer($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const { open, onclose, children, footer } = $$props;
		if (open) {
			$$renderer.push(`<!--[0--><div class="fixed inset-0 z-50 flex lg:hidden" role="dialog" aria-modal="true" aria-label="Mobile navigation"><div class="fixed inset-0 bg-slate-950/70 backdrop-blur-xs transition-opacity motion-reduce:transition-none" aria-hidden="true"></div> <div class="relative z-10 flex h-full w-72 max-w-[85vw] flex-col border-r border-slate-800 bg-slate-950 text-slate-200 shadow-2xl"><div class="flex h-16 items-center justify-between border-b border-slate-800/90 px-4">`);
			SidebarBrand($$renderer, {
				collapsed: false,
				onNavigate: onclose
			});
			$$renderer.push(`<!----> <button type="button" aria-label="Close navigation sidebar" class="flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-slate-800 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400">`);
			X($$renderer, { class: "h-5 w-5" });
			$$renderer.push(`<!----></button></div> <div class="flex-1 overflow-y-auto px-3 py-4">`);
			children?.($$renderer);
			$$renderer.push(`<!----></div> `);
			footer?.($$renderer);
			$$renderer.push(`<!----></div></div>`);
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]-->`);
	});
}
// src/lib/components/layout/Sidebar.svelte
function Sidebar($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const pathname = derived(() => page.url.pathname);
		const hash = derived(() => page.url.hash);
		const isCollapsed = derived(() => navigationStore.isSidebarCollapsed);
		const isMobileOpen = derived(() => navigationStore.isSidebarOpenMobile);
		const isLabsOpen = derived(() => navigationStore.isPlaygroundOpen);
		const totalLessons = getTotalCurriculumLessonCount();
		const completedLessons = derived(() => progressStore.data.completedModuleIds.length);
		const earnedBadgesCount = derived(() => progressStore.data.earnedAchievementIds.length);
		const totalBadges = ACHIEVEMENT_DEFINITIONS.length;
		const urlDomainSlug = derived(() => {
			const match = pathname().match(/^\/learn\/([^/]+)/);
			return match ? match[1] : null;
		});
		const urlDomainMeta = derived(() => urlDomainSlug() ? getDomainMetaBySlug(urlDomainSlug()) : null);
		const isInsideDomainAdventure = derived(() => urlDomainMeta() !== null);
		const activeDomain = derived(() => getDomainById(urlDomainMeta()?.domainId ?? navigationStore.activeDomainId));
		const activeDomainHref = derived(() => getDomainUrl(urlDomainMeta()?.domainId ?? navigationStore.activeDomainId));
		function getBadgeForItem(itemId) {
			if (itemId === "my-adventures") return `${completedLessons()}/${totalLessons}`;
			if (itemId === "achievements" && earnedBadgesCount() > 0) return `${earnedBadgesCount()}/${totalBadges}`;
		}
		function handleMobileNavigate() {
			navigationStore.closeMobileSidebar();
		}
		function navigationContent($$renderer, collapsed, onNavigate) {
			$$renderer.push(`<nav class="space-y-4" aria-label="Primary">`);
			SidebarNavigationGroup($$renderer, {
				label: "Discover",
				collapsed,
				children: ($$renderer) => {
					$$renderer.push(`<!--[-->`);
					const each_array = ensure_array_like(DISCOVER_LINKS);
					for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
						let item = each_array[$$index];
						SidebarNavigationItem($$renderer, {
							href: item.href,
							label: item.label,
							icon: item.icon,
							isActive: isSidebarLinkActive(pathname(), hash(), item),
							prominent: item.prominent,
							collapsed,
							onNavigate
						});
					}
					$$renderer.push(`<!--]-->`);
				},
				$$slots: { default: true }
			});
			$$renderer.push(`<!----> `);
			SidebarNavigationGroup($$renderer, {
				label: "Your Learning",
				collapsed,
				children: ($$renderer) => {
					$$renderer.push(`<!--[-->`);
					const each_array_1 = ensure_array_like(LEARNING_TOP_LINKS);
					for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
						let item = each_array_1[$$index_1];
						SidebarNavigationItem($$renderer, {
							href: item.href,
							label: item.label,
							icon: item.icon,
							isActive: isSidebarLinkActive(pathname(), hash(), item),
							badgeText: getBadgeForItem(item.id),
							collapsed,
							onNavigate
						});
					}
					$$renderer.push(`<!--]--> `);
					if (!collapsed && isInsideDomainAdventure()) {
						$$renderer.push(`<!--[0--><a${attr("href", activeDomainHref())} class="ml-5 flex items-center gap-2 rounded-lg border-l border-slate-800 py-1.5 pr-2.5 pl-3 text-xs font-medium text-cyan-300/90 transition-colors hover:bg-slate-900 hover:text-cyan-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400">`);
						Corner_down_right($$renderer, { class: "h-3.5 w-3.5 shrink-0 text-slate-500" });
						$$renderer.push(`<!----> <span class="truncate">${escape_html(activeDomain().shortName)} Overview</span></a>`);
					} else $$renderer.push("<!--[-1-->");
					$$renderer.push(`<!--]--> `);
					SidebarLabsAccordion($$renderer, {
						pathname: pathname(),
						isOpen: isLabsOpen(),
						collapsed,
						ontoggle: () => navigationStore.togglePlayground(),
						onNavigate
					});
					$$renderer.push(`<!----> <!--[-->`);
					const each_array_2 = ensure_array_like(LEARNING_BOTTOM_LINKS);
					for (let $$index_2 = 0, $$length = each_array_2.length; $$index_2 < $$length; $$index_2++) {
						let item = each_array_2[$$index_2];
						SidebarNavigationItem($$renderer, {
							href: item.href,
							label: item.label,
							icon: item.icon,
							isActive: isSidebarLinkActive(pathname(), hash(), item),
							collapsed,
							onNavigate
						});
					}
					$$renderer.push(`<!--]-->`);
				},
				$$slots: { default: true }
			});
			$$renderer.push(`<!----> `);
			SidebarNavigationGroup($$renderer, {
				label: "My Universe",
				collapsed,
				children: ($$renderer) => {
					$$renderer.push(`<!--[-->`);
					const each_array_3 = ensure_array_like(UNIVERSE_LINKS);
					for (let $$index_3 = 0, $$length = each_array_3.length; $$index_3 < $$length; $$index_3++) {
						let item = each_array_3[$$index_3];
						SidebarNavigationItem($$renderer, {
							href: item.href,
							label: item.label,
							icon: item.icon,
							isActive: isSidebarLinkActive(pathname(), hash(), item),
							badgeText: getBadgeForItem(item.id),
							collapsed,
							onNavigate
						});
					}
					$$renderer.push(`<!--]-->`);
				},
				$$slots: { default: true }
			});
			$$renderer.push(`<!----></nav>`);
		}
		$$renderer.push(`<aside aria-label="Main"${attr("data-collapsed", isCollapsed() ? "true" : "false")}${attr_class(clsx(cn("fixed inset-y-0 left-0 z-30 hidden flex-col border-r border-slate-800/90 bg-slate-950 text-slate-200 transition-[width] duration-200 ease-out motion-reduce:transition-none lg:flex", isCollapsed() ? "w-[72px]" : "w-64")))}><div${attr_class(clsx(cn("flex h-16 shrink-0 items-center border-b border-slate-800/90", isCollapsed() ? "flex-col justify-center gap-1 px-2 py-2" : "justify-between gap-2 px-4")))}>`);
		SidebarBrand($$renderer, { collapsed: isCollapsed() });
		$$renderer.push(`<!----> `);
		if (!isCollapsed()) {
			$$renderer.push("<!--[0-->");
			SidebarToggle($$renderer, {
				collapsed: isCollapsed(),
				ontoggle: () => navigationStore.toggleSidebarCollapsed()
			});
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--></div> `);
		if (isCollapsed()) {
			$$renderer.push(`<!--[0--><div class="flex justify-center border-b border-slate-800/70 py-2">`);
			SidebarToggle($$renderer, {
				collapsed: isCollapsed(),
				ontoggle: () => navigationStore.toggleSidebarCollapsed()
			});
			$$renderer.push(`<!----></div>`);
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--> <div${attr_class(clsx(cn("flex-1 py-4", isCollapsed() ? "overflow-visible px-2" : "overflow-y-auto px-3")))}>`);
		navigationContent($$renderer, isCollapsed());
		$$renderer.push(`<!----></div> `);
		SidebarProfile($$renderer, { collapsed: isCollapsed() });
		$$renderer.push(`<!----></aside> `);
		{
			function footer($$renderer) {
				SidebarProfile($$renderer, {
					collapsed: false,
					onNavigate: handleMobileNavigate
				});
			}
			MobileNavigationDrawer($$renderer, {
				open: isMobileOpen(),
				onclose: () => navigationStore.closeMobileSidebar(),
				footer,
				children: ($$renderer) => {
					navigationContent($$renderer, false, handleMobileNavigate);
				},
				$$slots: {
					footer: true,
					default: true
				}
			});
		}
		$$renderer.push(`<!---->`);
	});
}
// src/lib/components/onboarding/OnboardingModal.svelte
function OnboardingModal($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const isOpen = derived(() => progressStore.isOnboardingOpen);
		let stepIndex = 0;
		let selectedDomainId = "programming";
		let isPipSpeaking = false;
		const selectedGuide = derived(() => getGuideByDomain(selectedDomainId));
		const scenes = [
			{
				id: "welcome-pip",
				badge: "Scene 1 of 4 • Meet Pip",
				title: "Welcome to Tech Playground!",
				mood: "welcoming",
				segments: [
					"Hey there! Welcome to Tech Playground!",
					"I'm Pip, and I'll be your companion on this technology adventure.",
					"Together, we will explore how code, AI, data, and cybersecurity really work, by experimenting and building real things.",
					"You don't need to know everything already. I'll be right here whenever you want a hint or encouragement!"
				]
			},
			{
				id: "explore-worlds",
				badge: "Scene 2 of 4 • Technology Worlds",
				title: "Pick a World You Are Curious About",
				mood: "curious",
				segments: ["Tech Playground is made of connected technology worlds, each led by its own anime guide.", "Tap any world below to meet its guide and see what you can discover!"]
			},
			{
				id: "how-it-works",
				badge: "Scene 3 of 4 • Learn by Doing",
				title: "See It, Experiment, Build & Level Up",
				mood: "explaining",
				segments: ["Every world blends interactive scenes, live laboratories, practical projects, and real milestones.", "Try this tiny warm-up question below before we launch!"]
			},
			{
				id: "ready-launch",
				badge: "Scene 4 of 4 • Ready to Explore",
				title: "Your Adventure Is Ready!",
				mood: "celebrating",
				segments: ["Awesome, you are all set to explore at your own pace!", "I will stay right in the bottom-right corner whenever you need a hint, explanation, or next step."]
			}
		];
		const currentScene = derived(() => scenes[stepIndex] ?? scenes[0]);
		const activePipMood = derived(() => isPipSpeaking ? "explaining" : currentScene().mood);
		function handleNext() {
			audioManager.playSfx("transition");
			stepIndex = Math.min(scenes.length - 1, stepIndex + 1);
		}
		function handleBack() {
			audioManager.playSfx("click");
			stepIndex = Math.max(0, stepIndex - 1);
		}
		function handleStartProgramming() {
			narrationService.stop();
			audioManager.playSfx("celebrate");
			stepIndex = 0;
			progressStore.completeOnboarding();
			navigationStore.navigateToDomainLesson("programming", "prog-1-algorithms");
		}
		function handleStartAI() {
			narrationService.stop();
			audioManager.playSfx("celebrate");
			stepIndex = 0;
			progressStore.completeOnboarding();
			navigationStore.navigateToModule("module-0-intro-ai");
		}
		if (isOpen()) {
			$$renderer.push(`<!--[0--><div class="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm" role="dialog" aria-modal="true" aria-labelledby="onboarding-title"><div class="relative max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-slate-700/80 bg-slate-950 text-white shadow-2xl"><div class="bg-navy-grid pointer-events-none absolute inset-0 opacity-35"></div> <div class="relative flex items-center justify-between border-b border-slate-800 px-6 py-4"><span class="inline-flex items-center gap-1.5 rounded-full bg-cyan-500/15 px-3 py-1 text-xs font-bold text-cyan-200 ring-1 ring-cyan-400/30">`);
			Sparkles($$renderer, { class: "h-3 w-3" });
			$$renderer.push(`<!----> ${escape_html(currentScene().badge)}</span> <button type="button" aria-label="Skip orientation tour" class="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-800 hover:text-white">`);
			X($$renderer, { class: "h-4 w-4" });
			$$renderer.push(`<!----></button></div> <div class="relative space-y-5 px-6 py-6"><div class="flex flex-col items-center gap-4 sm:flex-row sm:items-start"><div class="animate-gentle-float shrink-0">`);
			MascotPip($$renderer, {
				mood: activePipMood(),
				size: "md",
				label: `Pip ${activePipMood()}`
			});
			$$renderer.push(`<!----></div> <div class="min-w-0 flex-1 space-y-2.5 text-center sm:text-left"><h2 id="onboarding-title" class="text-xl font-extrabold tracking-tight text-white">${escape_html(currentScene().title)}</h2> `);
			ProgressiveDialogue($$renderer, {
				segments: currentScene().segments,
				characterId: "pip",
				speakerName: "Pip",
				autoSpeak: stepIndex === 0,
				dark: true,
				onSpeakingChange: (speaking) => isPipSpeaking = speaking
			});
			$$renderer.push(`<!----></div></div> `);
			if (stepIndex === 1) {
				$$renderer.push(`<!--[0--><div class="space-y-3"><div class="grid grid-cols-2 gap-2 sm:grid-cols-4"><!--[-->`);
				const each_array = ensure_array_like(ACTIVE_DOMAINS);
				for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
					let dom = each_array[$$index];
					const isPicked = selectedDomainId === dom.id;
					$$renderer.push(`<button type="button"${attr_class(`rounded-xl border px-3 py-2 text-xs font-bold transition-all ${isPicked ? "border-cyan-400 bg-cyan-500/20 text-white shadow-sm" : "border-slate-800 bg-slate-900/80 text-slate-300 hover:border-slate-700 hover:text-white"}`)}>${escape_html(dom.shortName)}</button>`);
				}
				$$renderer.push(`<!--]--></div> <div class="flex items-center gap-3.5 rounded-2xl border border-slate-800 bg-slate-900/80 p-3.5">`);
				if (selectedGuide().portraitPath) $$renderer.push(`<!--[0--><img${attr("src", selectedGuide().portraitPath)}${attr("alt", `${selectedGuide().codename} - ${selectedGuide().worldName}`)} class="h-14 w-14 shrink-0 rounded-xl border border-cyan-400/30 object-cover"/>`);
				else $$renderer.push("<!--[-1-->");
				$$renderer.push(`<!--]--> <div class="min-w-0 flex-1"><p class="text-xs font-extrabold text-cyan-300">${escape_html(selectedGuide().codename)} • ${escape_html(selectedGuide().worldName)}</p> <p class="mt-0.5 text-xs leading-relaxed text-slate-200">“${escape_html(selectedGuide().welcomeLine)}”</p></div></div> <p class="text-[11px] text-slate-400">More worlds like Web Development &amp; Robotics are on the roadmap and clearly marked as
              Coming Later.</p></div>`);
			} else $$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]--> `);
			if (stepIndex === 2) {
				$$renderer.push(`<!--[0--><div class="grid grid-cols-2 gap-2.5 text-xs"><div class="rounded-xl border border-slate-800 bg-slate-900/70 p-3">`);
				Compass($$renderer, { class: "mb-1 h-4 w-4 text-cyan-400" });
				$$renderer.push(`<!----> <p class="font-bold text-white">Technology Worlds</p> <p class="mt-0.5 text-[11px] text-slate-400">Visual roadmaps &amp; guided scenes</p></div> <div class="rounded-xl border border-slate-800 bg-slate-900/70 p-3">`);
				Flask_conical($$renderer, { class: "mb-1 h-4 w-4 text-purple-400" });
				$$renderer.push(`<!----> <p class="font-bold text-white">6 Live Laboratories</p> <p class="mt-0.5 text-[11px] text-slate-400">Code, neural nets, SQL &amp; ciphers</p></div> <div class="rounded-xl border border-slate-800 bg-slate-900/70 p-3">`);
				Folder_kanban($$renderer, { class: "mb-1 h-4 w-4 text-teal-400" });
				$$renderer.push(`<!----> <p class="font-bold text-white">Practical Projects</p> <p class="mt-0.5 text-[11px] text-slate-400">Build real simulations &amp; tools</p></div> <div class="rounded-xl border border-slate-800 bg-slate-900/70 p-3">`);
				Award($$renderer, { class: "mb-1 h-4 w-4 text-amber-400" });
				$$renderer.push(`<!----> <p class="font-bold text-white">XP &amp; Achievements</p> <p class="mt-0.5 text-[11px] text-slate-400">Earned from real learning milestones</p></div></div> <div class="space-y-2 rounded-2xl border border-slate-800 bg-slate-900/80 p-3.5"><p class="text-xs font-bold text-cyan-200">Quick warm-up: How does a computer execute a list of instructions?</p> <div class="flex flex-wrap gap-2"><button type="button"${attr_class(`rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors border-slate-700 bg-slate-800 text-slate-200 hover:border-cyan-400`)}>Step by step, in exact order</button> <button type="button"${attr_class(`rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors border-slate-700 bg-slate-800 text-slate-200 hover:border-cyan-400`)}>In random order</button></div> `);
				$$renderer.push("<!--[-1-->");
				$$renderer.push(`<!--]--></div>`);
			} else $$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]--> <div class="flex items-center justify-center gap-2 pt-1" aria-label="Tour progress"><!--[-->`);
			const each_array_1 = ensure_array_like(scenes);
			for (let idx = 0, $$length = each_array_1.length; idx < $$length; idx++) {
				each_array_1[idx];
				$$renderer.push(`<button type="button"${attr("aria-label", `Go to tour step ${idx + 1}`)}${attr_class(`h-2 rounded-full transition-all ${idx === stepIndex ? "w-7 bg-cyan-400" : "w-2 bg-slate-700 hover:bg-slate-500"}`)}></button>`);
			}
			$$renderer.push(`<!--]--></div></div> <div class="relative flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 bg-slate-900/70 px-6 py-4"><button type="button" class="text-xs font-medium text-slate-400 transition-colors hover:text-white">Skip for now</button> <div class="flex items-center gap-2">`);
			if (stepIndex > 0) {
				$$renderer.push("<!--[0-->");
				Button($$renderer, {
					variant: "outline",
					size: "sm",
					onclick: handleBack,
					class: "border-slate-700 bg-slate-800 text-slate-200 hover:bg-slate-700",
					children: ($$renderer) => {
						Arrow_left($$renderer, { class: "h-3.5 w-3.5" });
						$$renderer.push(`<!----> <span>Back</span>`);
					},
					$$slots: { default: true }
				});
			} else $$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]--> `);
			if (stepIndex < scenes.length - 1) {
				$$renderer.push("<!--[0-->");
				Button($$renderer, {
					variant: "primary",
					size: "sm",
					onclick: handleNext,
					class: "bg-cyan-400 font-bold text-slate-950 hover:bg-cyan-300",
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
					class: "border-slate-700 bg-slate-800 text-slate-200 hover:bg-slate-700",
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
					class: "bg-cyan-400 font-bold text-slate-950 hover:bg-cyan-300",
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
// src/lib/features/notifications/ToastContainer.svelte
function ToastContainer($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const toasts = derived(() => notificationStore.toasts);
		function getCategoryStyle(category) {
			switch (category) {
				case "xp": return {
					border: "border-cyan-400/40 bg-slate-950/95 text-white",
					iconBg: "bg-cyan-400/20",
					iconColor: "text-cyan-300"
				};
				case "achievement": return {
					border: "border-amber-400/50 bg-slate-950/95 text-white",
					iconBg: "bg-amber-400/20",
					iconColor: "text-amber-300"
				};
				case "discovery": return {
					border: "border-purple-400/40 bg-slate-950/95 text-white",
					iconBg: "bg-purple-400/20",
					iconColor: "text-purple-300"
				};
				case "success": return {
					border: "border-emerald-400/40 bg-slate-950/95 text-white",
					iconBg: "bg-emerald-400/20",
					iconColor: "text-emerald-300"
				};
				case "info": return {
					border: "border-slate-700 bg-slate-950/95 text-white",
					iconBg: "bg-slate-800",
					iconColor: "text-sky-300"
				};
			}
		}
		if (toasts().length > 0) {
			$$renderer.push(`<!--[0--><div aria-label="Notifications" aria-live="polite" aria-atomic="false" class="pointer-events-none fixed top-16 right-3 left-3 z-50 flex flex-col items-end gap-2 sm:left-auto sm:right-5 sm:w-88"><!--[-->`);
			const each_array = ensure_array_like(toasts());
			for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
				let toast = each_array[$$index];
				const style = getCategoryStyle(toast.category);
				$$renderer.push(`<div role="status"${attr_class(`pointer-events-auto flex w-full items-start gap-3 rounded-2xl border p-3.5 shadow-xl backdrop-blur-md transition-all duration-200 motion-reduce:transition-none ${stringify(style.border)}`)}><div${attr_class(`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${stringify(style.iconBg)} ${stringify(style.iconColor)}`)}>`);
				if (toast.category === "xp") {
					$$renderer.push("<!--[0-->");
					Sparkles($$renderer, { class: "h-4 w-4" });
				} else if (toast.category === "achievement") {
					$$renderer.push("<!--[1-->");
					Award($$renderer, { class: "h-4 w-4" });
				} else if (toast.category === "discovery") {
					$$renderer.push("<!--[2-->");
					Compass($$renderer, { class: "h-4 w-4" });
				} else if (toast.category === "success") {
					$$renderer.push("<!--[3-->");
					Circle_check($$renderer, { class: "h-4 w-4" });
				} else {
					$$renderer.push("<!--[-1-->");
					Info($$renderer, { class: "h-4 w-4" });
				}
				$$renderer.push(`<!--]--></div> <div class="min-w-0 flex-1"><p class="text-xs font-bold text-white">${escape_html(toast.title)}</p> `);
				if (toast.description) $$renderer.push(`<!--[0--><p class="mt-0.5 text-[11px] leading-relaxed text-slate-300">${escape_html(toast.description)}</p>`);
				else $$renderer.push("<!--[-1-->");
				$$renderer.push(`<!--]--></div> <button type="button" aria-label="Dismiss notification" class="rounded-lg p-1 text-slate-400 transition-colors hover:bg-white/10 hover:text-white">`);
				X($$renderer, { class: "h-3.5 w-3.5" });
				$$renderer.push(`<!----></button></div>`);
			}
			$$renderer.push(`<!--]--></div>`);
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]-->`);
	});
}
// src/lib/features/notifications/AchievementCelebration.svelte
function AchievementCelebration($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const celebration = derived(() => notificationStore.celebration);
		if (celebration()) {
			$$renderer.push(`<!--[0--><div class="pointer-events-none fixed inset-x-4 bottom-20 z-50 flex justify-center sm:bottom-6" role="region"${attr("aria-label", `Achievement unlocked: ${celebration().title}`)} aria-live="polite"><div class="pointer-events-auto relative w-full max-w-md overflow-hidden rounded-3xl border border-amber-400/50 bg-slate-950/95 p-4 text-white shadow-2xl shadow-amber-500/15 backdrop-blur-md"><div class="bg-navy-grid pointer-events-none absolute inset-0 opacity-35"></div> <button type="button" aria-label="Close achievement celebration" class="absolute top-3 right-3 rounded-lg p-1 text-slate-400 transition-colors hover:bg-white/10 hover:text-white">`);
			X($$renderer, { class: "h-4 w-4" });
			$$renderer.push(`<!----></button> <div class="relative flex items-center gap-4 pr-6"><div class="animate-gentle-float shrink-0">`);
			MascotPip($$renderer, {
				mood: "celebrating",
				size: "sm",
				label: "Pip celebrating your achievement"
			});
			$$renderer.push(`<!----></div> <div class="min-w-0 flex-1 space-y-1"><div class="flex flex-wrap items-center gap-1.5"><span class="inline-flex items-center gap-1 rounded-full bg-amber-400/20 px-2.5 py-0.5 text-[10px] font-extrabold tracking-wide text-amber-300 ring-1 ring-amber-400/35 uppercase">`);
			Award($$renderer, { class: "h-3 w-3" });
			$$renderer.push(`<!----> Achievement Unlocked!</span> `);
			if (celebration().xpBonus > 0) {
				$$renderer.push(`<!--[0--><span class="inline-flex items-center gap-1 rounded-full bg-cyan-400/20 px-2 py-0.5 text-[10px] font-extrabold text-cyan-200">`);
				Sparkles($$renderer, { class: "h-2.5 w-2.5" });
				$$renderer.push(`<!----> +${escape_html(celebration().xpBonus)} XP</span>`);
			} else $$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]--></div> <h2 class="text-sm font-extrabold text-white">${escape_html(celebration().title)}</h2> <p class="text-xs leading-relaxed text-slate-300">${escape_html(celebration().description)}</p> <div class="flex flex-wrap items-center gap-2 pt-1.5"><a href="/dashboard/progress#achievements" class="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1 text-[11px] font-semibold text-slate-200 transition-colors hover:bg-slate-800 hover:text-white"><span>View Achievements</span> `);
			Arrow_right($$renderer, { class: "h-3 w-3" });
			$$renderer.push(`<!----></a> <button type="button" class="inline-flex items-center gap-1 rounded-lg bg-cyan-400 px-2.5 py-1 text-[11px] font-extrabold text-slate-950 transition-colors hover:bg-cyan-300"><span>Keep Exploring</span></button></div></div></div></div></div>`);
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]-->`);
	});
}
// src/lib/features/companion/PipFloatingCompanion.svelte
function PipFloatingCompanion($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let isPanelOpen = false;
		const pathname = derived(() => page.url.pathname);
		const completedIds = derived(() => progressStore.data.completedModuleIds);
		derived(() => PROGRAMMING_LESSONS.find((l) => !completedIds().includes(l.id)) ?? PROGRAMMING_LESSONS[0]);
		derived(() => {
			if (pathname().startsWith("/learn/programming") || pathname() === "/playground/programming") return {
				area: "Programming Workshop",
				hint: ["Trace each instruction one step at a time and watch how variables change in memory.", "If a loop or condition surprises you, change one input value and re-run to test your prediction!"],
				explain: ["In Programming Workshop, you turn everyday logic into step-by-step algorithms.", "Start with visual blocks or step traces, then inspect the real JavaScript running underneath."]
			};
			if (pathname().startsWith("/learn/artificial-intelligence") || pathname().startsWith("/playground/ai")) return {
				area: "AI Experimentation Lab",
				hint: ["Watch the decision boundary and loss curve together: if loss stops dropping, try tweaking the learning rate or adding a hidden neuron.", "Remember: linear models draw straight lines, while multi-layer networks can curve around patterns like XOR!"],
				explain: ["In the AI Lab, real neural networks train right inside your browser using forward pass and backpropagation.", "Every slider and block changes real weights, biases, and predictions - nothing is faked."]
			};
			if (pathname().startsWith("/learn/data-science") || pathname() === "/playground/data") return {
				area: "Data Discovery Observatory",
				hint: ["Scan the chart first to spot the highest or lowest bar, then test a SQL query with ORDER BY or WHERE to prove it.", "Clean data and clear questions always come before fancy charts!"],
				explain: ["Data Science turns raw tables into clear insights using sorting, filtering, charts, and SQL queries.", "Try editing a query or clicking a preset to see the live result table update instantly."]
			};
			if (pathname().startsWith("/learn/cybersecurity") || pathname() === "/playground/cybersecurity") return {
				area: "Cyber Defence Command",
				hint: ["When checking a suspicious message, inspect the sender address and look for artificial urgency or fake links.", "For strong passwords, length and unpredictability beat short complex words every time."],
				explain: ["Cyber Defence Command teaches defensive digital safety: strong authentication, phishing detection, and encryption basics.", "Every simulation here is 100% safe and educational."]
			};
			if (pathname().startsWith("/projects")) return {
				area: "Creator’s Laboratory",
				hint: ["Break your project into tiny steps: get one calculation or prediction working first, then test edge cases."],
				explain: ["Guided Projects let you combine concepts from multiple lessons to build something practical you can be proud of."]
			};
			return {
				area: "Tech Playground",
				hint: ["Try guiding Pip across the 3-level Robot Grid on the homepage, or enter any Technology World to start Mission 1!"],
				explain: ["Tech Playground is your interactive adventure across Programming, AI, Data Science, and Cybersecurity.", "Explore worlds, run real experiments in the Laboratories, and earn XP as you master new skills."]
			};
		});
		const pipMood = derived(() => "welcoming");
		$$renderer.push(`<div class="fixed right-4 bottom-4 z-40 flex flex-col items-end gap-2.5">`);
		$$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--> `);
		$$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--> `);
		$$renderer.push(`<!--[-1--><button type="button"${attr("aria-expanded", isPanelOpen)}${attr("aria-label", "Ask Pip companion for help")} class="group relative flex h-14 w-14 items-center justify-center rounded-full border-2 border-cyan-400/50 bg-slate-950 shadow-xl shadow-cyan-500/20 transition-transform hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 motion-reduce:transition-none"><div class="animate-gentle-float motion-reduce:animate-none">`);
		MascotPip($$renderer, {
			mood: pipMood(),
			size: "sm",
			label: "Pip floating companion"
		});
		$$renderer.push(`<!----></div> <span class="absolute -top-0.5 -right-0.5 flex h-3.5 w-3.5 rounded-full border-2 border-slate-950 bg-cyan-400" aria-hidden="true"></span></button>`);
		$$renderer.push(`<!--]--></div>`);
	});
}
// src/lib/components/layout/AppShell.svelte
function AppShell($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const { children } = $$props;
		const isCollapsed = derived(() => navigationStore.isSidebarCollapsed);
		$$renderer.push(`<div class="min-h-screen bg-slate-50 font-sans text-slate-900 antialiased selection:bg-blue-100 selection:text-blue-900"><a href="#main-content" class="skip-link">Skip to main content</a> `);
		Sidebar($$renderer, {});
		$$renderer.push(`<!----> <div${attr_class(clsx(cn("flex min-w-0 flex-1 flex-col transition-[padding] duration-200 ease-out motion-reduce:transition-none", isCollapsed() ? "lg:pl-[72px]" : "lg:pl-64")))}>`);
		Header($$renderer, {});
		$$renderer.push(`<!----> <main class="flex-1 px-4 py-6 sm:px-8 sm:py-8" id="main-content" tabindex="-1"><div class="mx-auto max-w-7xl">`);
		children?.($$renderer);
		$$renderer.push(`<!----></div></main></div> `);
		ToastContainer($$renderer, {});
		$$renderer.push(`<!----> `);
		AchievementCelebration($$renderer, {});
		$$renderer.push(`<!----> `);
		PipFloatingCompanion($$renderer, {});
		$$renderer.push(`<!----> `);
		OnboardingModal($$renderer, {});
		$$renderer.push(`<!----></div>`);
	});
}
// src/routes/+layout.svelte
function _layout($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const { children } = $$props;
		const PUBLIC_SITE_PATHS = /* @__PURE__ */ new Set([
			"/",
			"/about",
			"/privacy",
			"/terms"
		]);
		if (derived(() => {
			const clean = page.url.pathname.replace(/\/+$/, "") || "/";
			return PUBLIC_SITE_PATHS.has(clean);
		})()) {
			$$renderer.push("<!--[0-->");
			children?.($$renderer);
			$$renderer.push(`<!---->`);
		} else {
			$$renderer.push("<!--[-1-->");
			AppShell($$renderer, {
				children: ($$renderer) => {
					children?.($$renderer);
					$$renderer.push(`<!---->`);
				},
				$$slots: { default: true }
			});
		}
		$$renderer.push(`<!--]-->`);
	});
}
export { _layout as default };

//# sourceMappingURL=_layout.svelte.js.map