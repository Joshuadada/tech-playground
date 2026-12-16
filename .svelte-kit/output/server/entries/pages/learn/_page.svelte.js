import { i as derived, m as attr, o as ensure_array_like, s as head, y as escape_html } from "../../../chunks/server.js";
import { t as Arrow_right } from "../../../chunks/arrow-right.js";
import { t as Book_open } from "../../../chunks/book-open.js";
import { t as Compass } from "../../../chunks/compass.js";
import { t as getActiveDomainSummaries } from "../../../chunks/routing.js";
import { n as getGuideByDomain } from "../../../chunks/character-registry.js";
import { t as progressStore } from "../../../chunks/progress.svelte.js";
import { o as getDomainLessons, u as GUIDED_MODULES } from "../../../chunks/curriculum.js";
import { t as PageHeader } from "../../../chunks/PageHeader.js";
import { t as Badge } from "../../../chunks/Badge.js";
// src/routes/learn/+page.svelte
function _page($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const domains = getActiveDomainSummaries();
		const completedIds = derived(() => progressStore.data.completedModuleIds);
		function getCompletedCountForDomain(domainId) {
			if (domainId === "ai-ml") return GUIDED_MODULES.filter((m) => completedIds().includes(m.id)).length;
			return getDomainLessons(domainId).filter((l) => completedIds().includes(l.id)).length;
		}
		head("8s3559", $$renderer, ($$renderer) => {
			$$renderer.title(($$renderer) => {
				$$renderer.push(`<title>My Adventures | Tech Playground</title>`);
			});
		});
		$$renderer.push(`<div class="space-y-6">`);
		{
			function badge($$renderer) {
				Badge($$renderer, {
					variant: "info",
					children: ($$renderer) => {
						Book_open($$renderer, { class: "h-3 w-3" });
						$$renderer.push(`<!----> ${escape_html(domains.length)} Active Worlds`);
					},
					$$slots: { default: true }
				});
			}
			PageHeader($$renderer, {
				title: "My Adventures",
				description: "Choose a technology world to explore its roadmap, try its discovery activity, and launch interactive missions.",
				badge,
				$$slots: { badge: true }
			});
		}
		$$renderer.push(`<!----> <div class="grid grid-cols-1 gap-5 md:grid-cols-2"><!--[-->`);
		const each_array = ensure_array_like(domains);
		for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
			let dom = each_array[$$index];
			const guide = getGuideByDomain(dom.id);
			const done = getCompletedCountForDomain(dom.id);
			$$renderer.push(`<div class="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs transition-all hover:border-blue-300 hover:shadow-sm"><div class="space-y-3"><div class="flex items-start justify-between gap-3"><div class="flex items-center gap-3">`);
			if (guide.portraitPath) $$renderer.push(`<!--[0--><img${attr("src", guide.portraitPath)}${attr("alt", `${guide.codename} - ${guide.worldName}`)} class="h-12 w-12 shrink-0 rounded-xl border border-slate-200 object-cover"/>`);
			else $$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]--> <div><p class="text-[11px] font-bold tracking-wide text-blue-600 uppercase">Guide • ${escape_html(guide.codename)}</p> <h2 class="text-lg font-bold text-slate-900">${escape_html(dom.courseTitle)}</h2></div></div> `);
			Badge($$renderer, {
				variant: done > 0 ? "success" : "neutral",
				children: ($$renderer) => {
					$$renderer.push(`<!---->${escape_html(done)}/${escape_html(dom.lessonCount)} Done`);
				},
				$$slots: { default: true }
			});
			$$renderer.push(`<!----></div> <p class="text-sm leading-relaxed text-slate-600">${escape_html(dom.description)}</p></div> <div class="mt-5 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-4"><a${attr("href", dom.domainUrl)} class="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700">`);
			Compass($$renderer, { class: "h-3.5 w-3.5" });
			$$renderer.push(`<!----> <span>World Overview</span></a> <a${attr("href", dom.firstLessonUrl)} class="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-3.5 py-2 text-xs font-bold text-white transition-colors hover:bg-blue-700"><span>${escape_html(done > 0 ? "Continue Missions" : "Start Mission 1")}</span> `);
			Arrow_right($$renderer, { class: "h-3.5 w-3.5" });
			$$renderer.push(`<!----></a></div></div>`);
		}
		$$renderer.push(`<!--]--></div></div>`);
	});
}
export { _page as default };

//# sourceMappingURL=_page.svelte.js.map