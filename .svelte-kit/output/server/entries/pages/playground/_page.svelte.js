import { o as ensure_array_like, s as head, t as attr_class, u as stringify, y as escape_html } from "../../../chunks/server.js";
import { t as Arrow_right } from "../../../chunks/arrow-right.js";
import { t as Blocks } from "../../../chunks/blocks.js";
import { t as Code_xml } from "../../../chunks/code-xml.js";
import { t as Database } from "../../../chunks/database.js";
import { t as Flask_conical } from "../../../chunks/flask-conical.js";
import { t as Network } from "../../../chunks/network.js";
import { t as Shield_check } from "../../../chunks/shield-check.js";
import { t as Circle_check } from "../../../chunks/circle-check.js";
import { _ as PLAYGROUND_LABS, v as getDomainById } from "../../../chunks/curriculum.js";
import { t as navigationStore } from "../../../chunks/navigation.svelte.js";
import { t as PageHeader } from "../../../chunks/PageHeader.js";
import { t as Badge } from "../../../chunks/Badge.js";
import { t as Button } from "../../../chunks/Button.js";
// src/lib/features/playground/PlaygroundHubView.svelte
function PlaygroundHubView($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		function getLabIcon(id) {
			if (id === "lab-programming") return Code_xml;
			if (id === "lab-visual-ai") return Blocks;
			if (id === "lab-neural-explorer") return Network;
			if (id === "lab-training-lab") return Flask_conical;
			if (id === "lab-data-sql") return Database;
			return Shield_check;
		}
		function getAccent(accent) {
			switch (accent) {
				case "teal": return {
					card: "border-teal-200/90 hover:border-teal-300",
					iconBg: "bg-teal-100 text-teal-700",
					badge: "bg-teal-50 text-teal-800"
				};
				case "purple": return {
					card: "border-purple-200/90 hover:border-purple-300",
					iconBg: "bg-purple-100 text-purple-700",
					badge: "bg-purple-50 text-purple-800"
				};
				case "sky": return {
					card: "border-sky-200/90 hover:border-sky-300",
					iconBg: "bg-sky-100 text-sky-700",
					badge: "bg-sky-50 text-sky-800"
				};
				case "amber": return {
					card: "border-amber-200/90 hover:border-amber-300",
					iconBg: "bg-amber-100 text-amber-800",
					badge: "bg-amber-50 text-amber-900"
				};
				default: return {
					card: "border-slate-200",
					iconBg: "bg-slate-100 text-slate-700",
					badge: "bg-slate-100 text-slate-700"
				};
			}
		}
		$$renderer.push(`<div class="space-y-6">`);
		{
			function badge($$renderer) {
				Badge($$renderer, {
					variant: "info",
					children: ($$renderer) => {
						Flask_conical($$renderer, { class: "h-3 w-3" });
						$$renderer.push(`<!----> ${escape_html(PLAYGROUND_LABS.length)} Live Labs`);
					},
					$$slots: { default: true }
				});
			}
			PageHeader($$renderer, {
				title: "Interactive Playgrounds",
				description: "Experiment directly with real computational tools in your browser - trace live code, build neural networks, query tables with SQL, and test digital security.",
				badge,
				$$slots: { badge: true }
			});
		}
		$$renderer.push(`<!----> <div class="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"><!--[-->`);
		const each_array = ensure_array_like(PLAYGROUND_LABS);
		for (let $$index_1 = 0, $$length = each_array.length; $$index_1 < $$length; $$index_1++) {
			let lab = each_array[$$index_1];
			const Icon = getLabIcon(lab.id);
			const styles = getAccent(lab.accent);
			const domain = getDomainById(lab.domainId);
			$$renderer.push(`<article${attr_class(`flex flex-col justify-between rounded-2xl border bg-white p-5 shadow-2xs transition-all hover:-translate-y-0.5 hover:shadow-sm ${stringify(styles.card)}`)}><div class="space-y-3.5"><div class="flex items-center justify-between gap-2"><div${attr_class(`flex h-11 w-11 items-center justify-center rounded-xl ${stringify(styles.iconBg)}`)}>`);
			Icon($$renderer, { class: "h-5.5 w-5.5" });
			$$renderer.push(`<!----></div> <span${attr_class(`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${stringify(styles.badge)}`)}>${escape_html(domain.shortName)}</span></div> <div><h2 class="text-base font-bold text-slate-900">${escape_html(lab.title)}</h2> <p class="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">${escape_html(lab.description)}</p></div> <ul class="space-y-1.5 border-t border-slate-100 pt-3 text-xs text-slate-700"><!--[-->`);
			const each_array_1 = ensure_array_like(lab.highlights);
			for (let $$index = 0, $$length = each_array_1.length; $$index < $$length; $$index++) {
				let item = each_array_1[$$index];
				$$renderer.push(`<li class="flex items-center gap-2">`);
				Circle_check($$renderer, { class: "h-3.5 w-3.5 shrink-0 text-emerald-600" });
				$$renderer.push(`<!----> <span>${escape_html(item)}</span></li>`);
			}
			$$renderer.push(`<!--]--></ul></div> <div class="mt-5 pt-2">`);
			Button($$renderer, {
				variant: "primary",
				size: "sm",
				class: "w-full",
				onclick: () => navigationStore.navigate(lab.targetSection),
				children: ($$renderer) => {
					$$renderer.push(`<span>Launch ${escape_html(lab.shortTitle)}</span> `);
					Arrow_right($$renderer, { class: "h-3.5 w-3.5" });
					$$renderer.push(`<!---->`);
				},
				$$slots: { default: true }
			});
			$$renderer.push(`<!----></div></article>`);
		}
		$$renderer.push(`<!--]--></div></div>`);
	});
}
// src/routes/playground/+page.svelte
function _page($$renderer) {
	head("j6hxly", $$renderer, ($$renderer) => {
		$$renderer.title(($$renderer) => {
			$$renderer.push(`<title>Interactive Playgrounds | Tech Playground</title>`);
		});
	});
	PlaygroundHubView($$renderer, {});
}
export { _page as default };

//# sourceMappingURL=_page.svelte.js.map