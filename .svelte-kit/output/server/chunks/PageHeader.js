import { h as clsx, t as attr_class, y as escape_html } from "./server.js";
import { t as cn } from "./cn.js";
// src/lib/components/ui/PageHeader.svelte
function PageHeader($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const { title, description, class: className = "", badge, actions } = $$props;
		$$renderer.push(`<div${attr_class(clsx(cn("mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between", className)))}><div class="space-y-1"><div class="flex items-center gap-2.5"><h1 class="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">${escape_html(title)}</h1> `);
		if (badge) {
			$$renderer.push("<!--[0-->");
			badge($$renderer);
			$$renderer.push(`<!---->`);
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--></div> `);
		if (description) $$renderer.push(`<!--[0--><p class="max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">${escape_html(description)}</p>`);
		else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--></div> `);
		if (actions) {
			$$renderer.push(`<!--[0--><div class="flex items-center gap-3">`);
			actions($$renderer);
			$$renderer.push(`<!----></div>`);
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--></div>`);
	});
}
export { PageHeader as t };

//# sourceMappingURL=PageHeader.js.map