import { l as spread_props } from "./server.js";
import { t as Icon } from "./Icon.js";
// node_modules/@lucide/svelte/dist/icons/compass.svelte
var __iconData = {
	"name": "compass",
	"size": 24,
	"node": [["circle", {
		"cx": "12",
		"cy": "12",
		"r": "10"
	}], ["path", { "d": "m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z" }]]
};
__iconData.node;
function Compass($$renderer, $$props) {
	let { $$slots, $$events, ...props } = $$props;
	Icon($$renderer, spread_props([props, { icon: __iconData }]));
}
export { Compass as t };

//# sourceMappingURL=compass.js.map