import { l as spread_props, s as head, y as escape_html } from "../../chunks/server.js";
import { t as page } from "../../chunks/state.js";
import { t as Arrow_left } from "../../chunks/arrow-left.js";
import { t as Compass } from "../../chunks/compass.js";
import { t as Icon } from "../../chunks/Icon.js";
import { t as MascotPip } from "../../chunks/MascotPip.js";
import { t as Button } from "../../chunks/Button.js";
import { r as navigationStore } from "../../chunks/navigation.svelte.js";
// node_modules/@lucide/svelte/dist/icons/house.svelte
var __iconData = {
	"name": "house",
	"size": 24,
	"node": [["path", { "d": "M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" }], ["path", { "d": "M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" }]],
	"aliases": ["home"]
};
__iconData.node;
function House($$renderer, $$props) {
	let { $$slots, $$events, ...props } = $$props;
	Icon($$renderer, spread_props([props, { icon: __iconData }]));
}
// src/routes/+error.svelte
function _error($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		head("1j96wlh", $$renderer, ($$renderer) => {
			$$renderer.title(($$renderer) => {
				$$renderer.push(`<title>${escape_html(page.status)} — Page Not Found | Tech Playground</title>`);
			});
		});
		$$renderer.push(`<section aria-labelledby="error-page-heading" class="mx-auto my-8 max-w-2xl rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-2xs"><div class="flex justify-center">`);
		MascotPip($$renderer, {
			mood: "curious",
			size: "lg",
			label: "Pip looking for the missing page"
		});
		$$renderer.push(`<!----></div> <p class="mt-4 text-xs font-bold tracking-wider text-blue-600 uppercase">Error ${escape_html(page.status)}</p> <h1 id="error-page-heading" class="mt-1 text-2xl font-extrabold text-slate-900 sm:text-3xl">${escape_html(page.status === 404 ? "We could not find that page" : "Something went wrong")}</h1> <p class="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-600">${escape_html(page.error?.message ?? "The learning domain, lesson, or project URL you visited does not exist or may have moved.")}</p> <div class="mt-6 flex flex-wrap items-center justify-center gap-3">`);
		Button($$renderer, {
			variant: "primary",
			size: "md",
			onclick: () => navigationStore.navigate("dashboard"),
			children: ($$renderer) => {
				House($$renderer, { class: "h-4 w-4" });
				$$renderer.push(`<!----> <span>Back to Home</span>`);
			},
			$$slots: { default: true }
		});
		$$renderer.push(`<!----> `);
		Button($$renderer, {
			variant: "outline",
			size: "md",
			onclick: () => navigationStore.navigate("explore"),
			children: ($$renderer) => {
				Compass($$renderer, { class: "h-4 w-4 text-blue-600" });
				$$renderer.push(`<!----> <span>Explore Domains</span>`);
			},
			$$slots: { default: true }
		});
		$$renderer.push(`<!----> `);
		Button($$renderer, {
			variant: "ghost",
			size: "md",
			onclick: () => {
				if (typeof window !== "undefined") window.history.back();
			},
			children: ($$renderer) => {
				Arrow_left($$renderer, { class: "h-4 w-4" });
				$$renderer.push(`<!----> <span>Go Back</span>`);
			},
			$$slots: { default: true }
		});
		$$renderer.push(`<!----></div></section>`);
	});
}
export { _error as default };

//# sourceMappingURL=_error.svelte.js.map