import { h as clsx, t as attr_class } from "./server.js";
import { t as cn } from "./cn.js";
// src/lib/components/ui/Badge.svelte
function Badge($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const { variant = "default", size = "sm", class: className = "", children } = $$props;
		$$renderer.push(`<span${attr_class(clsx(cn("inline-flex items-center gap-1 border font-medium transition-colors", {
			default: "bg-blue-50 text-blue-700 border-blue-200/60",
			info: "bg-indigo-50 text-indigo-700 border-indigo-200/60",
			success: "bg-emerald-50 text-emerald-800 border-emerald-200/60",
			warning: "bg-amber-50 text-amber-900 border-amber-200/60",
			neutral: "bg-slate-100 text-slate-700 border-slate-200/80"
		}[variant], {
			sm: "text-xs px-2 py-0.5 rounded-full font-medium",
			md: "text-xs px-2.5 py-1 rounded-full font-semibold"
		}[size], className)))}>`);
		children?.($$renderer);
		$$renderer.push(`<!----></span>`);
	});
}
export { Badge as t };

//# sourceMappingURL=Badge.js.map