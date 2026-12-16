import { l as spread_props } from "./server.js";
import { t as Icon } from "./Icon.js";
// node_modules/@lucide/svelte/dist/icons/circle-x.svelte
var __iconData = {
	"name": "circle-x",
	"size": 24,
	"node": [
		["circle", {
			"cx": "12",
			"cy": "12",
			"r": "10"
		}],
		["path", { "d": "m15 9-6 6" }],
		["path", { "d": "m9 9 6 6" }]
	],
	"aliases": ["x-circle"]
};
__iconData.node;
function Circle_x($$renderer, $$props) {
	let { $$slots, $$events, ...props } = $$props;
	Icon($$renderer, spread_props([props, { icon: __iconData }]));
}
export { Circle_x as t };

//# sourceMappingURL=circle-x.js.map