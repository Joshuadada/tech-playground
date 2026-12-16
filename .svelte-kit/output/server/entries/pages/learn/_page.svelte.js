import { m as attr, o as ensure_array_like, s as head, y as escape_html } from "../../../chunks/server.js";
import { t as Arrow_right } from "../../../chunks/arrow-right.js";
import { t as Book_open } from "../../../chunks/book-open.js";
import { t as getActiveDomainSummaries } from "../../../chunks/routing.js";
import { t as PageHeader } from "../../../chunks/PageHeader.js";
import { t as Badge } from "../../../chunks/Badge.js";
// src/routes/learn/+page.svelte
function _page($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const domains = getActiveDomainSummaries();
		head("8s3559", $$renderer, ($$renderer) => {
			$$renderer.title(($$renderer) => {
				$$renderer.push(`<title>Learn | Tech Playground</title>`);
			});
		});
		$$renderer.push(`<div class="space-y-6">`);
		{
			function badge($$renderer) {
				Badge($$renderer, {
					variant: "info",
					children: ($$renderer) => {
						Book_open($$renderer, { class: "h-3 w-3" });
						$$renderer.push(`<!----> ${escape_html(domains.length)} Active Pathways`);
					},
					$$slots: { default: true }
				});
			}
			PageHeader($$renderer, {
				title: "Guided Learning Pathways",
				description: "Choose a technology discipline below to begin structured, interactive lessons.",
				badge,
				$$slots: { badge: true }
			});
		}
		$$renderer.push(`<!----> <div class="grid grid-cols-1 gap-5 md:grid-cols-2"><!--[-->`);
		const each_array = ensure_array_like(domains);
		for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
			let dom = each_array[$$index];
			$$renderer.push(`<a${attr("href", dom.firstLessonUrl)} class="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs transition-all hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-sm"><div class="space-y-2"><div class="flex items-center justify-between gap-2"><h2 class="text-lg font-bold text-slate-900 group-hover:text-blue-700">${escape_html(dom.courseTitle)}</h2> `);
			Badge($$renderer, {
				variant: "neutral",
				children: ($$renderer) => {
					$$renderer.push(`<!---->${escape_html(dom.lessonCount)} Lessons`);
				},
				$$slots: { default: true }
			});
			$$renderer.push(`<!----></div> <p class="text-sm leading-relaxed text-slate-600">${escape_html(dom.description)}</p></div> <div class="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600"><span>Start Lesson 1</span> `);
			Arrow_right($$renderer, { class: "h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" });
			$$renderer.push(`<!----></div></a>`);
		}
		$$renderer.push(`<!--]--></div></div>`);
	});
}
export { _page as default };

//# sourceMappingURL=_page.svelte.js.map