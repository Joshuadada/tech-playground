import { h as clsx, m as attr, t as attr_class } from "./server.js";
import { t as cn } from "./cn.js";
// src/lib/components/ui/Button.svelte
function Button($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const { variant = "primary", size = "md", type = "button", disabled = false, ariaLabel, class: className = "", onclick, children } = $$props;
		$$renderer.push(`<button${attr("type", type)}${attr("disabled", disabled, true)}${attr("aria-label", ariaLabel)}${attr_class(clsx(cn("inline-flex items-center justify-center transition-all duration-150", "focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2", "cursor-pointer select-none disabled:pointer-events-none disabled:opacity-50", {
			primary: "bg-blue-600 text-white hover:bg-blue-700 active:bg-blue-800 shadow-sm focus-visible:ring-blue-600",
			secondary: "bg-indigo-50 text-indigo-700 hover:bg-indigo-100 active:bg-indigo-200 focus-visible:ring-indigo-500",
			outline: "border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 active:bg-slate-100 focus-visible:ring-slate-400",
			ghost: "text-slate-600 hover:bg-slate-100 hover:text-slate-900 active:bg-slate-200 focus-visible:ring-slate-400",
			danger: "bg-red-600 text-white hover:bg-red-700 active:bg-red-800 shadow-sm focus-visible:ring-red-600"
		}[variant], {
			sm: "px-2.5 py-1.5 text-xs font-medium rounded-lg gap-1.5",
			md: "px-4 py-2 text-sm font-medium rounded-xl gap-2",
			lg: "px-5 py-2.5 text-base font-semibold rounded-xl gap-2.5"
		}[size], className)))}>`);
		children?.($$renderer);
		$$renderer.push(`<!----></button>`);
	});
}
export { Button as t };

//# sourceMappingURL=Button.js.map