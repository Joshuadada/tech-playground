import { l as spread_props } from "./server.js";
import { t as Icon } from "./Icon.js";
// node_modules/@lucide/svelte/dist/icons/pause.svelte
var __iconData = {
	"name": "pause",
	"size": 24,
	"node": [["rect", {
		"x": "14",
		"y": "3",
		"width": "5",
		"height": "18",
		"rx": "1"
	}], ["rect", {
		"x": "5",
		"y": "3",
		"width": "5",
		"height": "18",
		"rx": "1"
	}]]
};
__iconData.node;
function Pause($$renderer, $$props) {
	let { $$slots, $$events, ...props } = $$props;
	Icon($$renderer, spread_props([props, { icon: __iconData }]));
}
export { Pause as t };

//# sourceMappingURL=pause.js.map