import { l as spread_props } from "./server.js";
import { t as Icon } from "./Icon.js";
// node_modules/@lucide/svelte/dist/icons/step-forward.svelte
var __iconData = {
	"name": "step-forward",
	"size": 24,
	"node": [["path", { "d": "M10.029 4.285A2 2 0 0 0 7 6v12a2 2 0 0 0 3.029 1.715l9.997-5.998a2 2 0 0 0 .003-3.432z" }], ["path", { "d": "M3 4v16" }]]
};
__iconData.node;
function Step_forward($$renderer, $$props) {
	let { $$slots, $$events, ...props } = $$props;
	Icon($$renderer, spread_props([props, { icon: __iconData }]));
}
export { Step_forward as t };

//# sourceMappingURL=step-forward.js.map