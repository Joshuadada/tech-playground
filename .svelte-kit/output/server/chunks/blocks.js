import { l as spread_props } from "./server.js";
import { t as Icon } from "./Icon.js";
// node_modules/@lucide/svelte/dist/icons/blocks.svelte
var __iconData = {
	"name": "blocks",
	"size": 24,
	"node": [["path", { "d": "M10 22V7a1 1 0 0 0-1-1H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5a1 1 0 0 0-1-1H2" }], ["rect", {
		"x": "14",
		"y": "2",
		"width": "8",
		"height": "8",
		"rx": "1"
	}]]
};
__iconData.node;
function Blocks($$renderer, $$props) {
	let { $$slots, $$events, ...props } = $$props;
	Icon($$renderer, spread_props([props, { icon: __iconData }]));
}
export { Blocks as t };

//# sourceMappingURL=blocks.js.map