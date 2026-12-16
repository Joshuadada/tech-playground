import { f as ssr_context } from "./server.js";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";
// node_modules/svelte/src/index-server.js
/** @import { SSRContext } from '#server' */
/** @import { Renderer } from './internal/server/renderer.js' */
/** @param {() => void} fn */
function onDestroy(fn) {
	/** @type {Renderer} */ ssr_context.r.on_destroy(fn);
}
// src/lib/utils/cn.ts
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
export { onDestroy as n, cn as t };

//# sourceMappingURL=cn.js.map