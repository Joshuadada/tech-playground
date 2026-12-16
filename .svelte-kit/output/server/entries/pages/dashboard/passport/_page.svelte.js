import { i as derived, l as spread_props, m as attr, n as attr_style, o as ensure_array_like, s as head, t as attr_class, u as stringify, y as escape_html } from "../../../../chunks/server.js";
import { t as Award } from "../../../../chunks/award.js";
import { t as Circle_check } from "../../../../chunks/circle-check.js";
import { t as Compass } from "../../../../chunks/compass.js";
import { t as Folder_kanban } from "../../../../chunks/folder-kanban.js";
import { t as Lightbulb } from "../../../../chunks/lightbulb.js";
import { t as Icon } from "../../../../chunks/Icon.js";
import { t as Zap } from "../../../../chunks/zap.js";
import { t as Arrow_right } from "../../../../chunks/arrow-right.js";
import { i as COSMETIC_REWARDS, o as computeLevelProgress, r as BOSS_CHALLENGES, s as evaluateSkillTree, t as progressStore } from "../../../../chunks/progress.svelte.js";
import { h as GUIDED_PROJECTS, m as ACTIVE_DOMAINS } from "../../../../chunks/curriculum.js";
import { c as getProjectUrl, i as getDomainUrl } from "../../../../chunks/routing.js";
import { n as getGuideByDomain, t as ACTIVE_DOMAIN_GUIDES } from "../../../../chunks/character-registry.js";
import { t as LearnerAvatarSvg } from "../../../../chunks/LearnerAvatarSvg.js";
import { t as Lock } from "../../../../chunks/lock.js";
import { t as Sparkles } from "../../../../chunks/sparkles.js";
import { t as Badge } from "../../../../chunks/Badge.js";
import { t as PageHeader } from "../../../../chunks/PageHeader.js";
// node_modules/@lucide/svelte/dist/icons/shield.svelte
var __iconData$1 = {
	"name": "shield",
	"size": 24,
	"node": [["path", { "d": "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" }]]
};
__iconData$1.node;
function Shield($$renderer, $$props) {
	let { $$slots, $$events, ...props } = $$props;
	Icon($$renderer, spread_props([props, { icon: __iconData$1 }]));
}
// node_modules/@lucide/svelte/dist/icons/swords.svelte
var __iconData = {
	"name": "swords",
	"size": 24,
	"node": [
		["path", { "d": "m13 19 6-6" }],
		["path", { "d": "M14.5 17.5 3.586 6.586A2 2 0 013 5.172V3h2.172a2 2 0 011.414.586L17.5 14.5" }],
		["path", { "d": "m14.828 6.172 2.586-2.586A2 2 0 0118.828 3H21v2.172a2 2 0 01-.586 1.414l-2.586 2.586" }],
		["path", { "d": "m16 16 4 4" }],
		["path", { "d": "m19 21 2-2" }],
		["path", { "d": "m5 14 4 4" }],
		["path", { "d": "m5 21-2-2" }],
		["path", { "d": "M7.5 16.5 4 20" }]
	]
};
__iconData.node;
function Swords($$renderer, $$props) {
	let { $$slots, $$events, ...props } = $$props;
	Icon($$renderer, spread_props([props, { icon: __iconData }]));
}
// src/lib/features/characters/AvatarCreator.svelte
function AvatarCreator($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const avatar = derived(() => progressStore.data.avatar);
		const unlockCtx = derived(() => ({
			totalXp: progressStore.data.xpLedger.totalXp,
			completedLessons: progressStore.data.completedModuleIds.length,
			completedProjects: progressStore.data.completedProjectIds.length
		}));
		const hairStyles = [
			{
				value: "short",
				label: "Fade / Short"
			},
			{
				value: "locs",
				label: "Locs"
			},
			{
				value: "braids",
				label: "Braids"
			},
			{
				value: "afro",
				label: "Curly Afro"
			}
		];
		const skinTones = [
			"#5c3317",
			"#8d5524",
			"#c68642",
			"#e0ac69",
			"#f1c27d"
		];
		const hairColors = [
			"#1e293b",
			"#3f2305",
			"#1d4ed8",
			"#6d28d9",
			"#0f766e"
		];
		const backgrounds = [
			{
				value: "navy-grid",
				label: "Deep Navy"
			},
			{
				value: "cyan-glow",
				label: "Cyber Cyan"
			},
			{
				value: "violet-lab",
				label: "AI Violet"
			},
			{
				value: "teal-matrix",
				label: "Data Teal"
			}
		];
		const outfits = derived(() => COSMETIC_REWARDS.filter((r) => r.slot === "outfit"));
		const accessories = derived(() => COSMETIC_REWARDS.filter((r) => r.slot === "accessory"));
		$$renderer.push(`<section aria-labelledby="avatar-studio-heading" class="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs sm:p-6"><div class="flex flex-wrap items-center justify-between gap-2"><div>`);
		Badge($$renderer, {
			variant: "info",
			children: ($$renderer) => {
				Sparkles($$renderer, { class: "h-3 w-3" });
				$$renderer.push(`<!----> Learner Identity Studio`);
			},
			$$slots: { default: true }
		});
		$$renderer.push(`<!----> <h2 id="avatar-studio-heading" class="mt-2 text-lg font-bold text-slate-900">Customise Your Tech Explorer Avatar</h2> <p class="text-xs text-slate-600">Your avatar saves privately on this device. Unlock new outfits and gear by completing real
        missions and projects!</p></div></div> <div class="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12"><div class="flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 p-6 lg:col-span-4">`);
		LearnerAvatarSvg($$renderer, {
			avatar: avatar(),
			size: "lg",
			class: "shadow-md"
		});
		$$renderer.push(`<!----> <div class="mt-4 w-full space-y-1.5"><label for="avatar-display-name" class="block text-xs font-semibold text-slate-700">Explorer Display Name</label> <input id="avatar-display-name" type="text" maxlength="24"${attr("value", avatar().displayName)} class="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-center text-sm font-bold text-slate-900 focus:border-blue-500 focus:outline-none"/></div></div> <div class="space-y-4 lg:col-span-8"><div class="grid grid-cols-1 gap-4 sm:grid-cols-2"><div><p class="text-xs font-bold text-slate-700">Hairstyle</p> <div class="mt-2 flex flex-wrap gap-1.5"><!--[-->`);
		const each_array = ensure_array_like(hairStyles);
		for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
			let h = each_array[$$index];
			$$renderer.push(`<button type="button"${attr_class(`rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors ${avatar().hairStyle === h.value ? "border-blue-600 bg-blue-600 text-white" : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"}`)}>${escape_html(h.label)}</button>`);
		}
		$$renderer.push(`<!--]--></div></div> <div><p class="text-xs font-bold text-slate-700">Backdrop</p> <div class="mt-2 flex flex-wrap gap-1.5"><!--[-->`);
		const each_array_1 = ensure_array_like(backgrounds);
		for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
			let bg = each_array_1[$$index_1];
			$$renderer.push(`<button type="button"${attr_class(`rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors ${avatar().background === bg.value ? "border-blue-600 bg-blue-600 text-white" : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"}`)}>${escape_html(bg.label)}</button>`);
		}
		$$renderer.push(`<!--]--></div></div></div> <div class="grid grid-cols-1 gap-4 sm:grid-cols-2"><div><p class="text-xs font-bold text-slate-700">Skin Tone</p> <div class="mt-2 flex items-center gap-2"><!--[-->`);
		const each_array_2 = ensure_array_like(skinTones);
		for (let $$index_2 = 0, $$length = each_array_2.length; $$index_2 < $$length; $$index_2++) {
			let tone = each_array_2[$$index_2];
			$$renderer.push(`<button type="button"${attr("aria-label", `Select skin tone ${tone}`)}${attr_class(`h-8 w-8 rounded-full border-2 transition-transform hover:scale-105 ${avatar().skinTone === tone ? "border-blue-600 ring-2 ring-blue-300" : "border-white shadow-xs"}`)}${attr_style(`background-color: ${stringify(tone)}`)}></button>`);
		}
		$$renderer.push(`<!--]--></div></div> <div><p class="text-xs font-bold text-slate-700">Hair Colour</p> <div class="mt-2 flex items-center gap-2"><!--[-->`);
		const each_array_3 = ensure_array_like(hairColors);
		for (let $$index_3 = 0, $$length = each_array_3.length; $$index_3 < $$length; $$index_3++) {
			let col = each_array_3[$$index_3];
			$$renderer.push(`<button type="button"${attr("aria-label", `Select hair colour ${col}`)}${attr_class(`h-8 w-8 rounded-full border-2 transition-transform hover:scale-105 ${avatar().hairColor === col ? "border-blue-600 ring-2 ring-blue-300" : "border-white shadow-xs"}`)}${attr_style(`background-color: ${stringify(col)}`)}></button>`);
		}
		$$renderer.push(`<!--]--></div></div></div> <div><p class="text-xs font-bold text-slate-700">Tech Outfits (Earned via Learning)</p> <div class="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2"><!--[-->`);
		const each_array_4 = ensure_array_like(outfits());
		for (let $$index_4 = 0, $$length = each_array_4.length; $$index_4 < $$length; $$index_4++) {
			let item = each_array_4[$$index_4];
			const unlocked = item.isUnlocked(unlockCtx());
			const selected = avatar().outfit === item.value;
			$$renderer.push(`<button type="button"${attr("disabled", !unlocked, true)}${attr_class(`flex items-center justify-between rounded-xl border px-3 py-2 text-left text-xs transition-colors ${selected ? "border-blue-600 bg-blue-50 font-bold text-blue-900" : unlocked ? "border-slate-200 bg-white text-slate-800 hover:bg-slate-50" : "cursor-not-allowed border-slate-100 bg-slate-50/70 text-slate-400"}`)}><div><p class="font-semibold">${escape_html(item.label)}</p> <p class="text-[10px] text-slate-500">${escape_html(item.unlockReason)}</p></div> `);
			if (selected) {
				$$renderer.push("<!--[0-->");
				Circle_check($$renderer, { class: "h-4 w-4 shrink-0 text-blue-600" });
			} else if (!unlocked) {
				$$renderer.push("<!--[1-->");
				Lock($$renderer, { class: "h-3.5 w-3.5 shrink-0 text-slate-400" });
			} else $$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]--></button>`);
		}
		$$renderer.push(`<!--]--></div></div> <div><p class="text-xs font-bold text-slate-700">Accessories &amp; Gear</p> <div class="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2"><!--[-->`);
		const each_array_5 = ensure_array_like(accessories());
		for (let $$index_5 = 0, $$length = each_array_5.length; $$index_5 < $$length; $$index_5++) {
			let item = each_array_5[$$index_5];
			const unlocked = item.isUnlocked(unlockCtx());
			const selected = avatar().accessory === item.value;
			$$renderer.push(`<button type="button"${attr("disabled", !unlocked, true)}${attr_class(`flex items-center justify-between rounded-xl border px-3 py-2 text-left text-xs transition-colors ${selected ? "border-blue-600 bg-blue-50 font-bold text-blue-900" : unlocked ? "border-slate-200 bg-white text-slate-800 hover:bg-slate-50" : "cursor-not-allowed border-slate-100 bg-slate-50/70 text-slate-400"}`)}><div><p class="font-semibold">${escape_html(item.label)}</p> <p class="text-[10px] text-slate-500">${escape_html(item.unlockReason)}</p></div> `);
			if (selected) {
				$$renderer.push("<!--[0-->");
				Circle_check($$renderer, { class: "h-4 w-4 shrink-0 text-blue-600" });
			} else if (!unlocked) {
				$$renderer.push("<!--[1-->");
				Lock($$renderer, { class: "h-3.5 w-3.5 shrink-0 text-slate-400" });
			} else $$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]--></button>`);
		}
		$$renderer.push(`<!--]--></div></div></div></div></section>`);
	});
}
// src/lib/features/passport/PassportView.svelte
function PassportView($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const avatar = derived(() => progressStore.data.avatar);
		const completedModules = derived(() => progressStore.data.completedModuleIds);
		const completedProjects = derived(() => progressStore.data.completedProjectIds);
		const completedBossIds = derived(() => progressStore.data.completedBossIds);
		const visitedDomains = derived(() => progressStore.data.visitedDomainIds);
		const levelInfo = derived(() => computeLevelProgress(progressStore.data.xpLedger.totalXp));
		let selectedSkillDomain = "programming";
		const skillNodes = derived(() => evaluateSkillTree(completedModules(), selectedSkillDomain));
		let bossChoices = {};
		let bossHints = {};
		$$renderer.push(`<div class="space-y-8">`);
		{
			function badge($$renderer) {
				Badge($$renderer, {
					variant: "info",
					children: ($$renderer) => {
						Zap($$renderer, { class: "h-3 w-3" });
						$$renderer.push(`<!----> Level ${escape_html(levelInfo().level)} • ${escape_html(levelInfo().currentXp)} XP`);
					},
					$$slots: { default: true }
				});
			}
			PageHeader($$renderer, {
				title: "Tech Playground Passport & Avatar",
				description: "Your personal digital passport, custom anime explorer avatar, skill trees, stage boss challenges, and Creator’s Laboratory portfolio.",
				badge,
				$$slots: { badge: true }
			});
		}
		$$renderer.push(`<!----> <section aria-label="Learner Passport Summary" class="relative overflow-hidden rounded-3xl border border-slate-800 bg-slate-950 bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 p-6 text-white shadow-lg sm:p-7"><div class="bg-navy-grid pointer-events-none absolute inset-0 opacity-50"></div> <div class="relative grid grid-cols-1 items-center gap-6 lg:grid-cols-12"><div class="flex flex-col items-center gap-4 text-center sm:flex-row sm:text-left lg:col-span-6">`);
		LearnerAvatarSvg($$renderer, {
			avatar: avatar(),
			size: "md",
			class: "ring-2 ring-cyan-400/60"
		});
		$$renderer.push(`<!----> <div class="space-y-1.5"><div class="flex flex-wrap items-center justify-center gap-2 sm:justify-start"><span class="rounded-full bg-cyan-500/20 px-2.5 py-0.5 text-[11px] font-bold text-cyan-200">Level ${escape_html(levelInfo().level)} • ${escape_html(levelInfo().title)}</span> <span class="rounded-full bg-amber-400/20 px-2.5 py-0.5 text-[11px] font-bold text-amber-200">${escape_html(levelInfo().currentXp)} XP</span></div> <h2 class="text-xl font-extrabold text-white">${escape_html(avatar().displayName)}</h2> <div class="w-full max-w-xs space-y-1"><div class="h-2 overflow-hidden rounded-full bg-slate-800"><div class="h-full rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 transition-all duration-500"${attr_style(`width: ${stringify(levelInfo().progressPercent)}%`)}></div></div> <p class="text-[11px] text-slate-300">`);
		if (levelInfo().nextLevelXp !== null) $$renderer.push(`<!--[0-->${escape_html(levelInfo().xpToNext)} XP to Level ${escape_html(levelInfo().level + 1)}`);
		else $$renderer.push(`<!--[-1-->Maximum Explorer Rank Achieved!`);
		$$renderer.push(`<!--]--></p></div></div></div> <div class="space-y-2 lg:col-span-6"><p class="text-[11px] font-bold tracking-wider text-slate-300 uppercase">Technology World Passport Stamps</p> <div class="grid grid-cols-2 gap-2.5 sm:grid-cols-4"><!--[-->`);
		const each_array = ensure_array_like(ACTIVE_DOMAINS);
		for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
			let dom = each_array[$$index];
			const stamped = visitedDomains().includes(dom.id);
			$$renderer.push(`<a${attr("href", getDomainUrl(dom.id))}${attr_class(`flex flex-col items-center justify-center rounded-2xl border p-3 text-center transition-all ${stamped ? "border-emerald-400/60 bg-emerald-500/15 text-white" : "border-slate-700 bg-slate-900/70 text-slate-400 hover:border-slate-500"}`)}>`);
			Compass($$renderer, { class: `h-5 w-5 ${stamped ? "text-emerald-300" : "text-slate-500"}` });
			$$renderer.push(`<!----> <span class="mt-1.5 text-[11px] font-bold">${escape_html(dom.shortName)}</span> <span${attr_class(`text-[10px] ${stamped ? "text-emerald-300" : "text-slate-500"}`)}>${escape_html(stamped ? "Stamped ★" : "Unvisited")}</span></a>`);
		}
		$$renderer.push(`<!--]--></div></div></div></section> `);
		AvatarCreator($$renderer, {});
		$$renderer.push(`<!----> <section aria-labelledby="cast-heading" class="space-y-4"><div><h2 id="cast-heading" class="text-lg font-extrabold text-slate-900">Meet the Tech Playground World Guides</h2> <p class="text-xs text-slate-600 sm:text-sm">Each technology world is led by an original anime guide who mentors you through missions,
        hints, and experiments.</p></div> <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"><!--[-->`);
		const each_array_1 = ensure_array_like(ACTIVE_DOMAIN_GUIDES);
		for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
			let guide = each_array_1[$$index_1];
			$$renderer.push(`<a${attr("href", getDomainUrl(guide.domainId))} class="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xs transition-all hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md">`);
			if (guide.portraitPath) $$renderer.push(`<!--[0--><div class="aspect-square w-full overflow-hidden bg-slate-900"><img${attr("src", guide.portraitPath)}${attr("alt", `${guide.codename} (${guide.fullName}) - ${guide.role}`)} class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"/></div>`);
			else $$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]--> <div class="space-y-1.5 p-4"><div class="flex items-center justify-between gap-2"><span${attr_class(`rounded-full px-2.5 py-0.5 text-[11px] font-extrabold ${stringify(guide.accentBgClass)} ${stringify(guide.accentTextClass)}`)}>${escape_html(guide.codename)}</span> <span class="text-[10px] font-semibold text-slate-500">${escape_html(guide.archetype)}</span></div> <h3 class="text-sm font-bold text-slate-900">${escape_html(guide.fullName)}</h3> <p class="text-xs font-medium text-blue-700">${escape_html(guide.worldName)}</p> <p class="text-xs leading-relaxed text-slate-600">${escape_html(guide.personality)}</p></div></a>`);
		}
		$$renderer.push(`<!--]--></div></section> <section aria-labelledby="skill-tree-heading" class="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs sm:p-6"><div class="flex flex-wrap items-center justify-between gap-3"><div><h2 id="skill-tree-heading" class="text-lg font-extrabold text-slate-900">Interactive Skill Trees</h2> <p class="text-xs text-slate-600">Skills update automatically as you master lessons - nothing is artificially locked behind
          grind.</p></div> <div class="flex flex-wrap gap-1 rounded-xl border border-slate-200 bg-slate-50 p-1"><!--[-->`);
		const each_array_2 = ensure_array_like(ACTIVE_DOMAINS);
		for (let $$index_2 = 0, $$length = each_array_2.length; $$index_2 < $$length; $$index_2++) {
			let dom = each_array_2[$$index_2];
			$$renderer.push(`<button type="button"${attr_class(`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${selectedSkillDomain === dom.id ? "bg-slate-900 text-white" : "text-slate-600 hover:bg-white"}`)}>${escape_html(dom.shortName)}</button>`);
		}
		$$renderer.push(`<!--]--></div></div> <div class="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-4"><!--[-->`);
		const each_array_3 = ensure_array_like(skillNodes());
		for (let idx = 0, $$length = each_array_3.length; idx < $$length; idx++) {
			let node = each_array_3[idx];
			$$renderer.push(`<div${attr_class(`relative flex flex-col justify-between rounded-2xl border p-4 ${node.status === "mastered" ? "border-emerald-300 bg-emerald-50/60" : node.status === "available" ? "border-blue-300 bg-blue-50/40" : "border-slate-200 bg-slate-50/70"}`)}><div><div class="flex items-center justify-between gap-2"><span class="text-[11px] font-bold text-slate-500">Node ${escape_html(idx + 1)}</span> `);
			Badge($$renderer, {
				variant: node.status === "mastered" ? "success" : node.status === "available" ? "info" : "neutral",
				children: ($$renderer) => {
					$$renderer.push(`<!---->${escape_html(node.status === "mastered" ? "Mastered" : node.status === "available" ? "Ready" : "Next")}`);
				},
				$$slots: { default: true }
			});
			$$renderer.push(`<!----></div> <h3 class="mt-2 text-sm font-bold text-slate-900">${escape_html(node.title)}</h3> <p class="mt-1 text-xs leading-relaxed text-slate-600">${escape_html(node.whyItMatters)}</p></div></div>`);
		}
		$$renderer.push(`<!--]--></div></section> <section aria-labelledby="boss-heading" class="space-y-4"><div><div class="flex items-center gap-2">`);
		Swords($$renderer, { class: "h-5 w-5 text-amber-600" });
		$$renderer.push(`<!----> <h2 id="boss-heading" class="text-lg font-extrabold text-slate-900">Stage Boss Challenges</h2></div> <p class="text-xs text-slate-600 sm:text-sm">Combine multiple concepts to solve real engineering mysteries (+200 XP each). Failed
        attempts give helpful hints - never penalties!</p></div> <div class="grid grid-cols-1 gap-5 lg:grid-cols-2"><!--[-->`);
		const each_array_4 = ensure_array_like(BOSS_CHALLENGES);
		for (let $$index_5 = 0, $$length = each_array_4.length; $$index_5 < $$length; $$index_5++) {
			let boss = each_array_4[$$index_5];
			const guide = getGuideByDomain(boss.domainId);
			const chosen = bossChoices[boss.id];
			const defeated = completedBossIds().includes(boss.id);
			$$renderer.push(`<article class="space-y-4 rounded-2xl border border-amber-200/90 bg-white p-5 shadow-2xs"><div class="flex items-start justify-between gap-3"><div class="flex items-center gap-3">`);
			if (guide.portraitPath) $$renderer.push(`<!--[0--><img${attr("src", guide.portraitPath)}${attr("alt", guide.codename)} class="h-12 w-12 rounded-xl object-cover ring-2 ring-amber-300"/>`);
			else $$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]--> <div><div class="flex items-center gap-2"><span class="text-[11px] font-bold text-amber-700 uppercase">${escape_html(guide.codename)}’s Stage Boss</span> `);
			if (defeated) {
				$$renderer.push("<!--[0-->");
				Badge($$renderer, {
					variant: "success",
					children: ($$renderer) => {
						Circle_check($$renderer, { class: "h-3 w-3" });
						$$renderer.push(`<!----> Defeated (+${escape_html(boss.xpReward)} XP)`);
					},
					$$slots: { default: true }
				});
			} else $$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]--></div> <h3 class="text-base font-bold text-slate-900">${escape_html(boss.title)}</h3></div></div></div> <p class="rounded-xl bg-slate-50 p-3 text-xs leading-relaxed text-slate-700">${escape_html(boss.narrative)}</p> <p class="text-xs font-bold text-slate-900">${escape_html(boss.question)}</p> <div class="space-y-2"><!--[-->`);
			const each_array_5 = ensure_array_like(boss.options);
			for (let idx = 0, $$length = each_array_5.length; idx < $$length; idx++) {
				let opt = each_array_5[idx];
				$$renderer.push(`<button type="button"${attr_class(`w-full rounded-xl border px-3.5 py-2.5 text-left text-xs font-medium transition-colors ${chosen === idx ? idx === boss.correctIndex ? "border-emerald-500 bg-emerald-50 font-semibold text-emerald-950" : "border-amber-500 bg-amber-50 text-amber-950" : "border-slate-200 bg-white text-slate-800 hover:bg-slate-50"}`)}>${escape_html(opt)}</button>`);
			}
			$$renderer.push(`<!--]--></div> <button type="button" class="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:underline">`);
			Lightbulb($$renderer, { class: "h-3.5 w-3.5" });
			$$renderer.push(`<!----> <span>${escape_html(bossHints[boss.id] ? "Hide tactical hint" : "Ask guide for a hint")}</span></button> `);
			if (bossHints[boss.id]) $$renderer.push(`<!--[0--><p class="rounded-xl border border-indigo-100 bg-indigo-50/50 p-3 text-xs text-indigo-950">${escape_html(boss.hint)}</p>`);
			else $$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]--> `);
			if (chosen !== void 0) $$renderer.push(`<!--[0--><p role="status" aria-live="polite"${attr_class(`rounded-xl border p-3 text-xs leading-relaxed ${chosen === boss.correctIndex ? "border-emerald-200 bg-emerald-50 font-semibold text-emerald-900" : "border-amber-200 bg-amber-50 text-amber-950"}`)}>${escape_html(chosen === boss.correctIndex ? boss.successFeedback : boss.retryFeedback)}</p>`);
			else $$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]--></article>`);
		}
		$$renderer.push(`<!--]--></div></section> <section aria-labelledby="creators-lab-heading" class="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs sm:p-6"><div class="flex flex-wrap items-center justify-between gap-2"><div><div class="flex items-center gap-2">`);
		Folder_kanban($$renderer, { class: "h-5 w-5 text-blue-600" });
		$$renderer.push(`<!----> <h2 id="creators-lab-heading" class="text-lg font-extrabold text-slate-900">Creator’s Laboratory (Your Portfolio)</h2></div> <p class="text-xs text-slate-600">Shows genuine completed projects from your device - zero fabricated entries.</p></div> `);
		Badge($$renderer, {
			variant: "info",
			children: ($$renderer) => {
				$$renderer.push(`<!---->${escape_html(completedProjects().length)} / ${escape_html(GUIDED_PROJECTS.length)} Built`);
			},
			$$slots: { default: true }
		});
		$$renderer.push(`<!----></div> <div class="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3"><!--[-->`);
		const each_array_6 = ensure_array_like(GUIDED_PROJECTS);
		for (let $$index_6 = 0, $$length = each_array_6.length; $$index_6 < $$length; $$index_6++) {
			let proj = each_array_6[$$index_6];
			const isBuilt = completedProjects().includes(proj.id);
			$$renderer.push(`<a${attr("href", getProjectUrl(proj.id))}${attr_class(`group flex flex-col justify-between rounded-xl border p-4 transition-all ${isBuilt ? "border-emerald-200 bg-emerald-50/50" : "border-slate-200 bg-slate-50/50 hover:border-blue-300"}`)}><div><div class="flex items-center justify-between gap-2"><span class="text-xs font-bold text-slate-900 group-hover:text-blue-700">${escape_html(proj.title)}</span> `);
			if (isBuilt) {
				$$renderer.push("<!--[0-->");
				Award($$renderer, { class: "h-4 w-4 shrink-0 text-emerald-600" });
			} else $$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]--></div> <p class="mt-1 text-[11px] leading-relaxed text-slate-600">${escape_html(proj.tagline)}</p></div> <span class="mt-3 inline-flex items-center gap-1 text-[11px] font-semibold text-blue-600"><span>${escape_html(isBuilt ? "Revisit built project" : "Build this project")}</span> `);
			Arrow_right($$renderer, { class: "h-3 w-3" });
			$$renderer.push(`<!----></span></a>`);
		}
		$$renderer.push(`<!--]--></div></section> <p class="flex items-center gap-2 text-xs text-slate-500">`);
		Shield($$renderer, { class: "h-4 w-4 shrink-0 text-emerald-600" });
		$$renderer.push(`<!----> <span>Privacy-first design: Your display name, avatar, XP, and passport stay strictly on this device
      with zero public exposure or tracking.</span></p></div>`);
	});
}
// src/routes/dashboard/passport/+page.svelte
function _page($$renderer) {
	head("1vvgim4", $$renderer, ($$renderer) => {
		$$renderer.title(($$renderer) => {
			$$renderer.push(`<title>Passport &amp; Avatar | Tech Playground</title>`);
		});
	});
	PassportView($$renderer, {});
}
export { _page as default };

//# sourceMappingURL=_page.svelte.js.map