import { l as spread_props } from "./server.js";
import { t as Icon } from "./Icon.js";
// node_modules/@lucide/svelte/dist/icons/lightbulb.svelte
var __iconData = {
	"name": "lightbulb",
	"size": 24,
	"node": [
		["path", { "d": "M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" }],
		["path", { "d": "M9 18h6" }],
		["path", { "d": "M10 22h4" }]
	]
};
__iconData.node;
function Lightbulb($$renderer, $$props) {
	let { $$slots, $$events, ...props } = $$props;
	Icon($$renderer, spread_props([props, { icon: __iconData }]));
}
export { Lightbulb as t };

//# sourceMappingURL=lightbulb.js.map