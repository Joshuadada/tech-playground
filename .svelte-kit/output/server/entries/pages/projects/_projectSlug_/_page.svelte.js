import { i as derived, o as ensure_array_like, s as head, y as escape_html } from "../../../../chunks/server.js";
import { t as Arrow_left } from "../../../../chunks/arrow-left.js";
import { t as Arrow_right } from "../../../../chunks/arrow-right.js";
import { t as Circle_check } from "../../../../chunks/circle-check.js";
import { t as Clock } from "../../../../chunks/clock.js";
import { t as Flask_conical } from "../../../../chunks/flask-conical.js";
import { t as Sparkles } from "../../../../chunks/sparkles.js";
import { r as navigationStore } from "../../../../chunks/navigation.svelte.js";
import { t as progressStore } from "../../../../chunks/progress.svelte.js";
import { t as PageHeader } from "../../../../chunks/PageHeader.js";
import { t as Badge } from "../../../../chunks/Badge.js";
import { t as Button } from "../../../../chunks/Button.js";
// src/routes/projects/[projectSlug]/+page.svelte
function _page($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const { data } = $$props;
		const isDone = derived(() => progressStore.data.completedProjectIds.includes(data.project.id));
		head("1tffvi2", $$renderer, ($$renderer) => {
			$$renderer.title(($$renderer) => {
				$$renderer.push(`<title>${escape_html(data.project.title)} — Guided Project | Tech Playground</title>`);
			});
		});
		$$renderer.push(`<div class="space-y-6"><a href="/projects" class="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-blue-600">`);
		Arrow_left($$renderer, { class: "h-3.5 w-3.5" });
		$$renderer.push(`<!----> <span>Back to All Projects</span></a> `);
		{
			function badge($$renderer) {
				Badge($$renderer, {
					variant: "info",
					children: ($$renderer) => {
						$$renderer.push(`<!---->${escape_html(data.domain.shortName)}`);
					},
					$$slots: { default: true }
				});
			}
			function actions($$renderer) {
				$$renderer.push(`<div class="flex flex-wrap items-center gap-2">`);
				Button($$renderer, {
					variant: "primary",
					size: "md",
					onclick: () => {
						if (data.project.launchPrompt) navigationStore.launchLabWithPrompt(data.project.launchSection, data.project.launchPrompt);
						else navigationStore.navigate(data.project.launchSection);
					},
					children: ($$renderer) => {
						Flask_conical($$renderer, { class: "h-4 w-4" });
						$$renderer.push(`<!----> <span>Open Project Workspace</span> `);
						Arrow_right($$renderer, { class: "h-4 w-4" });
						$$renderer.push(`<!---->`);
					},
					$$slots: { default: true }
				});
				$$renderer.push(`<!----> `);
				if (!isDone()) {
					$$renderer.push("<!--[0-->");
					Button($$renderer, {
						variant: "outline",
						size: "md",
						onclick: () => progressStore.completeProject(data.project.id),
						children: ($$renderer) => {
							Circle_check($$renderer, { class: "h-4 w-4 text-emerald-600" });
							$$renderer.push(`<!----> <span>Mark Completed</span>`);
						},
						$$slots: { default: true }
					});
				} else {
					$$renderer.push("<!--[-1-->");
					Badge($$renderer, {
						variant: "success",
						children: ($$renderer) => {
							Circle_check($$renderer, { class: "h-3.5 w-3.5" });
							$$renderer.push(`<!----> Completed`);
						},
						$$slots: { default: true }
					});
				}
				$$renderer.push(`<!--]--></div>`);
			}
			PageHeader($$renderer, {
				title: data.project.title,
				description: data.project.tagline,
				badge,
				actions,
				$$slots: {
					badge: true,
					actions: true
				}
			});
		}
		$$renderer.push(`<!----> <div class="grid grid-cols-1 gap-5 lg:grid-cols-12"><section class="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs lg:col-span-7"><div class="flex items-center gap-3 text-xs text-slate-500"><span class="inline-flex items-center gap-1">`);
		Clock($$renderer, { class: "h-3.5 w-3.5" });
		$$renderer.push(`<!----> ~${escape_html(data.project.estimatedMinutes)} minutes</span> <span>•</span> <span class="capitalize">${escape_html(data.project.difficulty)}</span></div> <div><h2 class="text-sm font-bold text-slate-900">What You Will Build</h2> <p class="mt-1 text-sm leading-relaxed text-slate-600">${escape_html(data.project.whatYouBuild)}</p></div> <div><h2 class="text-sm font-bold text-slate-900">Why It Matters</h2> <p class="mt-1 text-sm leading-relaxed text-slate-600">${escape_html(data.project.whyItMatters)}</p></div> <div><h2 class="text-sm font-bold text-slate-900">Steps to Follow</h2> <ol class="mt-2 list-decimal space-y-2 pl-5 text-sm text-slate-700"><!--[-->`);
		const each_array = ensure_array_like(data.project.steps);
		for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
			let step = each_array[$$index];
			$$renderer.push(`<li>${escape_html(step)}</li>`);
		}
		$$renderer.push(`<!--]--></ol></div></section> <aside class="space-y-5 lg:col-span-5"><div class="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs"><h2 class="text-sm font-bold text-slate-900">Concepts Involved</h2> <div class="mt-3 flex flex-wrap gap-2"><!--[-->`);
		const each_array_1 = ensure_array_like(data.project.conceptsInvolved);
		for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
			let concept = each_array_1[$$index_1];
			$$renderer.push(`<span class="rounded-lg bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">${escape_html(concept)}</span>`);
		}
		$$renderer.push(`<!--]--></div></div> <div class="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs"><h2 class="text-sm font-bold text-slate-900">Expected Outcome</h2> <p class="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm">${escape_html(data.project.expectedOutcome)}</p></div> <div class="rounded-2xl border border-indigo-200 bg-indigo-50/50 p-5"><h2 class="flex items-center gap-1.5 text-sm font-bold text-indigo-900">`);
		Sparkles($$renderer, { class: "h-4 w-4 text-indigo-600" });
		$$renderer.push(`<!----> <span>Experiment Beyond</span></h2> <ul class="mt-2 list-disc space-y-1.5 pl-5 text-xs leading-relaxed text-indigo-950"><!--[-->`);
		const each_array_2 = ensure_array_like(data.project.experimentBeyond);
		for (let $$index_2 = 0, $$length = each_array_2.length; $$index_2 < $$length; $$index_2++) {
			let idea = each_array_2[$$index_2];
			$$renderer.push(`<li>${escape_html(idea)}</li>`);
		}
		$$renderer.push(`<!--]--></ul></div></aside></div></div>`);
	});
}
export { _page as default };

//# sourceMappingURL=_page.svelte.js.map