import { h as clsx, s as head, t as attr_class, y as escape_html } from "../../../../../chunks/server.js";
import { t as cn } from "../../../../../chunks/cn.js";
// src/lib/components/feedback/LoadingState.svelte
function LoadingState($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const { message = "Loading AI simulation environment...", class: className = "" } = $$props;
		$$renderer.push(`<div role="status" aria-live="polite"${attr_class(clsx(cn("flex flex-col items-center justify-center p-8 text-center sm:p-12", className)))}><div class="h-9 w-9 animate-spin rounded-full border-3 border-blue-200 border-t-blue-600"></div> <p class="mt-4 text-sm font-medium text-slate-600">${escape_html(message)}</p></div>`);
	});
}
// src/routes/playground/ai/visual-ai-builder/+page.svelte
function _page($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		head("142y5tn", $$renderer, ($$renderer) => {
			$$renderer.title(($$renderer) => {
				$$renderer.push(`<title>Visual AI Builder | Tech Playground</title>`);
			});
		});
		$$renderer.push("<!--[-1-->");
		LoadingState($$renderer, { message: "Loading Visual AI Builder & Blockly workspace..." });
		$$renderer.push(`<!--]-->`);
	});
}
export { _page as default };

//# sourceMappingURL=_page.svelte.js.map