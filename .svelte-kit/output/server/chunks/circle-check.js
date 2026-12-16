import { l as spread_props } from "./server.js";
import { t as Icon } from "./Icon.js";
// node_modules/@lucide/svelte/dist/icons/circle-check.svelte
var __iconData = {
	"name": "circle-check",
	"size": 24,
	"node": [["circle", {
		"cx": "12",
		"cy": "12",
		"r": "10"
	}], ["path", { "d": "m16 9-5.5 5.5L8 12" }]],
	"aliases": ["check-circle-2"]
};
__iconData.node;
function Circle_check($$renderer, $$props) {
	let { $$slots, $$events, ...props } = $$props;
	Icon($$renderer, spread_props([props, { icon: __iconData }]));
}
export { Circle_check as t };

//# sourceMappingURL=circle-check.js.map