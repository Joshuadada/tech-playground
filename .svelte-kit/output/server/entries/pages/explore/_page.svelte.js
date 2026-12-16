import { i as derived, l as spread_props, m as attr, n as attr_style, o as ensure_array_like, s as head, t as attr_class, u as stringify, y as escape_html } from "../../../chunks/server.js";
import { t as Arrow_right } from "../../../chunks/arrow-right.js";
import { t as Code_xml } from "../../../chunks/code-xml.js";
import { t as Brain_circuit } from "../../../chunks/brain-circuit.js";
import { t as Database } from "../../../chunks/database.js";
import { t as Shield_check } from "../../../chunks/shield-check.js";
import { t as Globe } from "../../../chunks/globe.js";
import { t as Icon } from "../../../chunks/Icon.js";
import { t as Cpu } from "../../../chunks/cpu.js";
import { t as Circle_check } from "../../../chunks/circle-check.js";
import { t as Clock } from "../../../chunks/clock.js";
import { t as Flask_conical } from "../../../chunks/flask-conical.js";
import { t as Compass } from "../../../chunks/compass.js";
import { g as PLANNED_DOMAINS, i as getAllDomainLessonIds, m as ACTIVE_DOMAINS } from "../../../chunks/curriculum.js";
import { i as getDomainUrl } from "../../../chunks/routing.js";
import { t as navigationStore } from "../../../chunks/navigation.svelte.js";
import { t as progressStore } from "../../../chunks/progress.svelte.js";
import { t as PageHeader } from "../../../chunks/PageHeader.js";
import { t as Badge } from "../../../chunks/Badge.js";
import { t as Button } from "../../../chunks/Button.js";
import { t as TrackHeroIllustration } from "../../../chunks/TrackHeroIllustration.js";
// node_modules/@lucide/svelte/dist/icons/cloud.svelte
var __iconData = {
	"name": "cloud",
	"size": 24,
	"node": [["path", { "d": "M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" }]]
};
__iconData.node;
function Cloud($$renderer, $$props) {
	let { $$slots, $$events, ...props } = $$props;
	Icon($$renderer, spread_props([props, { icon: __iconData }]));
}
// src/lib/features/explore/ExploreView.svelte
function ExploreView($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let difficultyFilter = "all";
		const completedIds = derived(() => progressStore.data.completedModuleIds);
		const filteredActiveDomains = derived(() => ACTIVE_DOMAINS.filter((d) => {
			return true;
		}));
		function getDomainIcon(id) {
			switch (id) {
				case "programming": return Code_xml;
				case "ai-ml": return Brain_circuit;
				case "data-science": return Database;
				case "cybersecurity": return Shield_check;
				case "web-dev": return Globe;
				case "cloud-networking": return Cloud;
				case "robotics-iot": return Cpu;
			}
		}
		function getAccentClasses(accent) {
			switch (accent) {
				case "teal": return {
					border: "border-teal-200/90 hover:border-teal-300",
					iconBg: "bg-teal-100 text-teal-700",
					bar: "bg-teal-600",
					pill: "bg-teal-50 text-teal-800"
				};
				case "purple": return {
					border: "border-purple-200/90 hover:border-purple-300",
					iconBg: "bg-purple-100 text-purple-700",
					bar: "bg-purple-600",
					pill: "bg-purple-50 text-purple-800"
				};
				case "sky": return {
					border: "border-sky-200/90 hover:border-sky-300",
					iconBg: "bg-sky-100 text-sky-700",
					bar: "bg-sky-600",
					pill: "bg-sky-50 text-sky-800"
				};
				case "amber": return {
					border: "border-amber-200/90 hover:border-amber-300",
					iconBg: "bg-amber-100 text-amber-800",
					bar: "bg-amber-600",
					pill: "bg-amber-50 text-amber-900"
				};
				default: return {
					border: "border-slate-200",
					iconBg: "bg-slate-100 text-slate-600",
					bar: "bg-slate-500",
					pill: "bg-slate-100 text-slate-600"
				};
			}
		}
		$$renderer.push(`<div class="space-y-8">`);
		{
			function badge($$renderer) {
				Badge($$renderer, {
					variant: "info",
					children: ($$renderer) => {
						Compass($$renderer, { class: "h-3 w-3" });
						$$renderer.push(`<!----> 4 Active Domains`);
					},
					$$slots: { default: true }
				});
			}
			function actions($$renderer) {
				$$renderer.push(`<div class="flex items-center gap-1 rounded-xl border border-slate-200 bg-white p-1"><!--[-->`);
				const each_array = ensure_array_like([
					"all",
					"beginner",
					"intermediate"
				]);
				for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
					let mode = each_array[$$index];
					$$renderer.push(`<button type="button"${attr_class(`rounded-lg px-3 py-1.5 text-xs font-semibold capitalize transition-colors ${difficultyFilter === mode ? "bg-slate-900 text-white" : "text-slate-600 hover:bg-slate-100"}`)}>${escape_html(mode)}</button>`);
				}
				$$renderer.push(`<!--]--></div>`);
			}
			PageHeader($$renderer, {
				title: "Explore Learning Domains",
				description: "Choose any technology discipline to learn interactively. Pathways are independent - start with Programming Foundations or dive straight into AI, Data, or Cybersecurity.",
				badge,
				actions,
				$$slots: {
					badge: true,
					actions: true
				}
			});
		}
		$$renderer.push(`<!----> <section aria-labelledby="active-domains-heading" class="space-y-4"><h2 id="active-domains-heading" class="text-lg font-bold text-slate-900">Active Interactive Pathways</h2> <div class="grid grid-cols-1 gap-5 lg:grid-cols-2"><!--[-->`);
		const each_array_1 = ensure_array_like(filteredActiveDomains());
		for (let $$index_2 = 0, $$length = each_array_1.length; $$index_2 < $$length; $$index_2++) {
			let domain = each_array_1[$$index_2];
			const Icon = getDomainIcon(domain.id);
			const styles = getAccentClasses(domain.accent);
			const lessonIds = getAllDomainLessonIds(domain.id);
			const doneCount = lessonIds.filter((id) => completedIds().includes(id)).length;
			const pct = lessonIds.length > 0 ? Math.round(doneCount / lessonIds.length * 100) : 0;
			$$renderer.push(`<article${attr_class(`flex flex-col justify-between overflow-hidden rounded-2xl border bg-white p-6 shadow-2xs transition-all ${stringify(styles.border)}`)}><div class="space-y-4">`);
			TrackHeroIllustration($$renderer, {
				domainId: domain.id,
				size: "card"
			});
			$$renderer.push(`<!----> <div class="flex items-start justify-between gap-3"><div class="flex items-center gap-3.5"><div${attr_class(`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${stringify(styles.iconBg)}`)}>`);
			if (Icon) {
				$$renderer.push("<!--[-->");
				Icon($$renderer, { class: "h-6 w-6" });
				$$renderer.push("<!--]-->");
			} else {
				$$renderer.push("<!--[!-->");
				$$renderer.push("<!--]-->");
			}
			$$renderer.push(`</div> <div><h3 class="text-base font-bold text-slate-900 sm:text-lg">${escape_html(domain.name)}</h3> <p class="text-xs font-medium text-slate-500">${escape_html(domain.difficultyRange)}</p></div></div> <span${attr_class(`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${stringify(styles.pill)}`)}>${escape_html(domain.lessonCount)} Lessons • ${escape_html(domain.labCount)} ${escape_html(domain.labCount === 1 ? "Lab" : "Labs")}</span></div> <p class="text-sm leading-relaxed text-slate-600">${escape_html(domain.description)}</p> <div class="space-y-1.5 rounded-xl bg-slate-50/80 p-3.5"><p class="text-[11px] font-bold tracking-wide text-slate-500 uppercase">What you will be able to do</p> <ul class="space-y-1 text-xs text-slate-700"><!--[-->`);
			const each_array_2 = ensure_array_like(domain.outcomes);
			for (let $$index_1 = 0, $$length = each_array_2.length; $$index_1 < $$length; $$index_1++) {
				let outcome = each_array_2[$$index_1];
				$$renderer.push(`<li class="flex items-start gap-2">`);
				Circle_check($$renderer, { class: "mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" });
				$$renderer.push(`<!----> <span>${escape_html(outcome)}</span></li>`);
			}
			$$renderer.push(`<!--]--></ul></div> <div class="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500"><span><strong>Prerequisites:</strong> ${escape_html(domain.prerequisites)}</span> <span class="inline-flex items-center gap-1">`);
			Clock($$renderer, { class: "h-3.5 w-3.5" });
			$$renderer.push(`<!----> ~${escape_html(domain.estimatedHours)}h</span></div> <div class="flex items-center gap-3"><div class="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-100"><div${attr_class(`h-full rounded-full transition-all duration-300 ${stringify(styles.bar)}`)}${attr_style(`width: ${stringify(pct)}%`)}></div></div> <span class="text-xs font-semibold text-slate-600">${escape_html(doneCount)}/${escape_html(lessonIds.length)} done</span></div></div> <div class="mt-5 flex flex-wrap items-center gap-2.5 border-t border-slate-100 pt-4"><a${attr("href", getDomainUrl(domain.id))} class="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-blue-700"><span>Explore Track Intro</span> `);
			Arrow_right($$renderer, { class: "h-3.5 w-3.5" });
			$$renderer.push(`<!----></a> `);
			Button($$renderer, {
				variant: "secondary",
				size: "sm",
				onclick: () => {
					if (domain.firstLessonId) navigationStore.navigateToDomainLesson(domain.id, domain.firstLessonId);
				},
				children: ($$renderer) => {
					$$renderer.push(`<span>${escape_html(doneCount > 0 ? "Continue Lessons" : "Start Mission 1")}</span>`);
				},
				$$slots: { default: true }
			});
			$$renderer.push(`<!----> `);
			if (domain.featuredLabSection) {
				$$renderer.push("<!--[0-->");
				Button($$renderer, {
					variant: "outline",
					size: "sm",
					onclick: () => navigationStore.navigate(domain.featuredLabSection),
					children: ($$renderer) => {
						Flask_conical($$renderer, { class: "h-3.5 w-3.5 text-slate-600" });
						$$renderer.push(`<!----> <span>Open Playground</span>`);
					},
					$$slots: { default: true }
				});
			} else $$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]--></div></article>`);
		}
		$$renderer.push(`<!--]--></div></section> <section aria-labelledby="planned-domains-heading" class="space-y-4"><div><h2 id="planned-domains-heading" class="text-lg font-bold text-slate-900">Future Roadmap Domains</h2> <p class="text-xs text-slate-500 sm:text-sm">Our domain registry is built so new disciplines plug directly into Tech Playground without
        restructuring existing pathways. These domains are planned for upcoming releases.</p></div> <div class="grid grid-cols-1 gap-4 md:grid-cols-3"><!--[-->`);
		const each_array_3 = ensure_array_like(PLANNED_DOMAINS);
		for (let $$index_3 = 0, $$length = each_array_3.length; $$index_3 < $$length; $$index_3++) {
			let domain = each_array_3[$$index_3];
			const Icon = getDomainIcon(domain.id);
			$$renderer.push(`<article class="flex flex-col justify-between rounded-2xl border border-dashed border-slate-300 bg-slate-50/70 p-5"><div class="space-y-3"><div class="flex items-center justify-between gap-2"><div class="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-slate-500 shadow-2xs">`);
			if (Icon) {
				$$renderer.push("<!--[-->");
				Icon($$renderer, { class: "h-5 w-5" });
				$$renderer.push("<!--]-->");
			} else {
				$$renderer.push("<!--[!-->");
				$$renderer.push("<!--]-->");
			}
			$$renderer.push(`</div> `);
			Badge($$renderer, {
				variant: "neutral",
				children: ($$renderer) => {
					$$renderer.push(`<!---->Coming Later`);
				},
				$$slots: { default: true }
			});
			$$renderer.push(`<!----></div> <div><h3 class="text-sm font-bold text-slate-800">${escape_html(domain.name)}</h3> <p class="mt-1 text-xs leading-relaxed text-slate-600">${escape_html(domain.description)}</p></div></div> <p class="mt-4 text-[11px] font-medium text-slate-500">Recommended prep: ${escape_html(domain.prerequisites)}</p></article>`);
		}
		$$renderer.push(`<!--]--></div></section></div>`);
	});
}
// src/routes/explore/+page.svelte
function _page($$renderer) {
	head("1w567vk", $$renderer, ($$renderer) => {
		$$renderer.title(($$renderer) => {
			$$renderer.push(`<title>Explore Domains | Tech Playground</title>`);
		});
	});
	ExploreView($$renderer, {});
}
export { _page as default };

//# sourceMappingURL=_page.svelte.js.map