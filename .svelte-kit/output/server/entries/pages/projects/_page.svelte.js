import { i as derived, m as attr, o as ensure_array_like, s as head, t as attr_class, u as stringify, y as escape_html } from "../../../chunks/server.js";
import { t as Folder_kanban } from "../../../chunks/folder-kanban.js";
import { t as Clock } from "../../../chunks/clock.js";
import { t as Circle_check } from "../../../chunks/circle-check.js";
import { t as Arrow_right } from "../../../chunks/arrow-right.js";
import { t as Sparkles } from "../../../chunks/sparkles.js";
import { t as Flask_conical } from "../../../chunks/flask-conical.js";
import { h as GUIDED_PROJECTS, m as ACTIVE_DOMAINS, v as getDomainById } from "../../../chunks/curriculum.js";
import { c as getProjectUrl } from "../../../chunks/routing.js";
import { t as navigationStore } from "../../../chunks/navigation.svelte.js";
import { t as progressStore } from "../../../chunks/progress.svelte.js";
import { t as PageHeader } from "../../../chunks/PageHeader.js";
import { t as Badge } from "../../../chunks/Badge.js";
import { t as Button } from "../../../chunks/Button.js";
// src/lib/features/projects/ProjectsView.svelte
function ProjectsView($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let selectedDomain = "all";
		const completedProjectIds = derived(() => progressStore.data.completedProjectIds);
		const visibleProjects = derived(() => GUIDED_PROJECTS);
		function getAccentBadge(accent) {
			if (accent === "teal") return "bg-teal-50 text-teal-800 border-teal-200";
			if (accent === "purple") return "bg-purple-50 text-purple-800 border-purple-200";
			if (accent === "sky") return "bg-sky-50 text-sky-800 border-sky-200";
			return "bg-amber-50 text-amber-900 border-amber-200";
		}
		$$renderer.push(`<div class="space-y-6">`);
		{
			function badge($$renderer) {
				Badge($$renderer, {
					variant: "info",
					children: ($$renderer) => {
						Folder_kanban($$renderer, { class: "h-3 w-3" });
						$$renderer.push(`<!----> ${escape_html(completedProjectIds().length)}/${escape_html(GUIDED_PROJECTS.length)} Completed`);
					},
					$$slots: { default: true }
				});
			}
			function actions($$renderer) {
				$$renderer.push(`<div class="flex flex-wrap items-center gap-1 rounded-xl border border-slate-200 bg-white p-1"><button type="button"${attr_class(`rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors bg-slate-900 text-white`)}>All</button> <!--[-->`);
				const each_array = ensure_array_like(ACTIVE_DOMAINS);
				for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
					let dom = each_array[$$index];
					$$renderer.push(`<button type="button"${attr_class(`rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors ${selectedDomain === dom.id ? "bg-slate-900 text-white" : "text-slate-600 hover:bg-slate-100"}`)}>${escape_html(dom.shortName)}</button>`);
				}
				$$renderer.push(`<!--]--></div>`);
			}
			PageHeader($$renderer, {
				title: "Guided Practical Projects",
				description: "Move beyond reading - apply what you learned to build working simulations, models, dashboards, and security audits.",
				badge,
				actions,
				$$slots: {
					badge: true,
					actions: true
				}
			});
		}
		$$renderer.push(`<!----> <div class="grid grid-cols-1 gap-5 lg:grid-cols-2"><!--[-->`);
		const each_array_1 = ensure_array_like(visibleProjects());
		for (let $$index_4 = 0, $$length = each_array_1.length; $$index_4 < $$length; $$index_4++) {
			let project = each_array_1[$$index_4];
			const domain = getDomainById(project.domainId);
			const isDone = completedProjectIds().includes(project.id);
			$$renderer.push(`<article class="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs"><div class="space-y-4"><div class="flex flex-wrap items-center justify-between gap-2"><span${attr_class(`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${stringify(getAccentBadge(project.accent))}`)}>${escape_html(domain.shortName)}</span> <div class="flex items-center gap-2 text-xs text-slate-500"><span class="inline-flex items-center gap-1">`);
			Clock($$renderer, { class: "h-3.5 w-3.5" });
			$$renderer.push(`<!----> ~${escape_html(project.estimatedMinutes)} min</span> `);
			if (isDone) {
				$$renderer.push("<!--[0-->");
				Badge($$renderer, {
					variant: "success",
					children: ($$renderer) => {
						Circle_check($$renderer, { class: "h-3 w-3" });
						$$renderer.push(`<!----> Completed`);
					},
					$$slots: { default: true }
				});
			} else $$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]--></div></div> <div><h2 class="text-lg font-bold text-slate-900"><a${attr("href", getProjectUrl(project.id))} class="transition-colors hover:text-blue-700 hover:underline">${escape_html(project.title)}</a></h2> <p class="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">${escape_html(project.tagline)}</p></div> <div class="grid grid-cols-1 gap-3 rounded-xl bg-slate-50/80 p-4 text-xs sm:grid-cols-2"><div><p class="font-bold text-slate-900">What you build</p> <p class="mt-0.5 leading-relaxed text-slate-600">${escape_html(project.whatYouBuild)}</p></div> <div><p class="font-bold text-slate-900">Why it matters</p> <p class="mt-0.5 leading-relaxed text-slate-600">${escape_html(project.whyItMatters)}</p></div></div> <div class="flex flex-wrap items-center gap-1.5"><!--[-->`);
			const each_array_2 = ensure_array_like(project.conceptsInvolved);
			for (let $$index_1 = 0, $$length = each_array_2.length; $$index_1 < $$length; $$index_1++) {
				let concept = each_array_2[$$index_1];
				$$renderer.push(`<span class="rounded-lg bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-700">${escape_html(concept)}</span>`);
			}
			$$renderer.push(`<!--]--></div> <details class="rounded-xl border border-slate-200/80 bg-white px-4 py-3 text-xs"><summary class="cursor-pointer font-semibold text-slate-800">View Step-by-Step Instructions &amp; Experiment Beyond</summary> <div class="mt-3 space-y-3 border-t border-slate-100 pt-3"><div><p class="font-bold text-slate-900">Steps to Follow</p> <ol class="mt-1.5 list-decimal space-y-1 pl-5 text-slate-700"><!--[-->`);
			const each_array_3 = ensure_array_like(project.steps);
			for (let $$index_2 = 0, $$length = each_array_3.length; $$index_2 < $$length; $$index_2++) {
				let step = each_array_3[$$index_2];
				$$renderer.push(`<li>${escape_html(step)}</li>`);
			}
			$$renderer.push(`<!--]--></ol></div> <div><p class="font-bold text-slate-900">Expected Outcome</p> <p class="mt-0.5 text-slate-600">${escape_html(project.expectedOutcome)}</p></div> <div><p class="flex items-center gap-1 font-bold text-indigo-700">`);
			Sparkles($$renderer, { class: "h-3.5 w-3.5" });
			$$renderer.push(`<!----> <span>Experiment Beyond</span></p> <ul class="mt-1 list-disc space-y-1 pl-5 text-slate-600"><!--[-->`);
			const each_array_4 = ensure_array_like(project.experimentBeyond);
			for (let $$index_3 = 0, $$length = each_array_4.length; $$index_3 < $$length; $$index_3++) {
				let idea = each_array_4[$$index_3];
				$$renderer.push(`<li>${escape_html(idea)}</li>`);
			}
			$$renderer.push(`<!--]--></ul></div></div></details></div> <div class="mt-5 flex flex-wrap items-center justify-between gap-2.5 border-t border-slate-100 pt-4">`);
			Button($$renderer, {
				variant: "primary",
				size: "sm",
				onclick: () => {
					if (project.launchPrompt) navigationStore.launchLabWithPrompt(project.launchSection, project.launchPrompt);
					else navigationStore.navigate(project.launchSection);
				},
				children: ($$renderer) => {
					Flask_conical($$renderer, { class: "h-3.5 w-3.5" });
					$$renderer.push(`<!----> <span>Open Project Workspace</span> `);
					Arrow_right($$renderer, { class: "h-3.5 w-3.5" });
					$$renderer.push(`<!---->`);
				},
				$$slots: { default: true }
			});
			$$renderer.push(`<!----> `);
			if (!isDone) {
				$$renderer.push("<!--[0-->");
				Button($$renderer, {
					variant: "outline",
					size: "sm",
					onclick: () => progressStore.completeProject(project.id),
					children: ($$renderer) => {
						Circle_check($$renderer, { class: "h-3.5 w-3.5 text-emerald-600" });
						$$renderer.push(`<!----> <span>Mark Completed</span>`);
					},
					$$slots: { default: true }
				});
			} else $$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]--></div></article>`);
		}
		$$renderer.push(`<!--]--></div></div>`);
	});
}
// src/routes/projects/+page.svelte
function _page($$renderer) {
	head("rqn88j", $$renderer, ($$renderer) => {
		$$renderer.title(($$renderer) => {
			$$renderer.push(`<title>Guided Practical Projects | Tech Playground</title>`);
		});
	});
	ProjectsView($$renderer, {});
}
export { _page as default };

//# sourceMappingURL=_page.svelte.js.map