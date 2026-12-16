import { i as derived, l as spread_props, m as attr, t as attr_class, u as stringify } from "./server.js";
import { t as Icon } from "./Icon.js";
// node_modules/@lucide/svelte/dist/icons/zap.svelte
var __iconData = {
	"name": "zap",
	"size": 24,
	"node": [["path", { "d": "M15.914 4a1.5 1.5 0 00-2.474-1.561l-9 9A1.5 1.5 0 005.5 14h4.002a.5.5 0 01.471.666L8.086 20a1.5 1.5 0 002.475 1.56l9-9A1.5 1.5 0 0018.5 10h-3.997a.5.5 0 01-.472-.667z" }]]
};
__iconData.node;
function Zap($$renderer, $$props) {
	let { $$slots, $$events, ...props } = $$props;
	Icon($$renderer, spread_props([props, { icon: __iconData }]));
}
// src/lib/features/characters/LearnerAvatarSvg.svelte
function LearnerAvatarSvg($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const { avatar, size = "md", class: className = "" } = $$props;
		const sizeClass = derived(() => size === "sm" ? "h-12 w-12" : size === "lg" ? "h-32 w-32" : "h-20 w-20");
		const bgFill = derived(() => {
			switch (avatar.background) {
				case "cyan-glow": return "#0369a1";
				case "violet-lab": return "#4c1d95";
				case "teal-matrix": return "#115e59";
				default: return "#0f172a";
			}
		});
		const outfitColors = derived(() => {
			switch (avatar.outfit) {
				case "cyan-coder": return {
					main: "#0284c7",
					trim: "#22d3ee"
				};
				case "violet-ai": return {
					main: "#6d28d9",
					trim: "#c084fc"
				};
				case "amber-defender": return {
					main: "#1e293b",
					trim: "#f59e0b"
				};
				default: return {
					main: "#1e3a8a",
					trim: "#38bdf8"
				};
			}
		});
		$$renderer.push(`<svg viewBox="0 0 120 120"${attr_class(`shrink-0 rounded-2xl select-none ${sizeClass()} ${stringify(className)}`)} role="img"${attr("aria-label", `${avatar.displayName}'s custom anime avatar`)} fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="120" height="120" rx="22"${attr("fill", bgFill())}></rect><circle cx="24" cy="24" r="2" fill="#ffffff" opacity="0.22"></circle><circle cx="98" cy="28" r="2.5" fill="#ffffff" opacity="0.2"></circle><circle cx="96" cy="92" r="2" fill="#38bdf8" opacity="0.3"></circle>`);
		if (avatar.hairStyle === "afro") $$renderer.push(`<!--[0--><circle cx="60" cy="46" r="32"${attr("fill", avatar.hairColor)}></circle>`);
		else if (avatar.hairStyle === "braids") $$renderer.push(`<!--[1--><rect x="30" y="42" width="12" height="44" rx="6"${attr("fill", avatar.hairColor)}></rect><rect x="78" y="42" width="12" height="44" rx="6"${attr("fill", avatar.hairColor)}></rect><circle cx="36" cy="72" r="2.5" fill="#c084fc"></circle><circle cx="84" cy="72" r="2.5" fill="#c084fc"></circle>`);
		else if (avatar.hairStyle === "locs") $$renderer.push(`<!--[2--><rect x="31" y="34" width="11" height="36" rx="5.5"${attr("fill", avatar.hairColor)}></rect><rect x="78" y="34" width="11" height="36" rx="5.5"${attr("fill", avatar.hairColor)}></rect>`);
		else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--><path d="M22 120 C24 94, 40 84, 60 84 C80 84, 96 94, 98 120 Z"${attr("fill", outfitColors().main)}></path><path d="M46 86 L60 106 L74 86"${attr("stroke", outfitColors().trim)} stroke-width="3" stroke-linecap="round" stroke-linejoin="round"></path><line x1="60" y1="106" x2="60" y2="120"${attr("stroke", outfitColors().trim)} stroke-width="2.5"></line><rect x="52" y="72" width="16" height="16" rx="6"${attr("fill", avatar.skinTone)}></rect><rect x="36" y="30" width="48" height="48" rx="22"${attr("fill", avatar.skinTone)}></rect>`);
		if (avatar.hairStyle === "short") $$renderer.push(`<!--[0--><path d="M35 48 C35 28, 85 28, 85 48 C78 38, 42 38, 35 48 Z"${attr("fill", avatar.hairColor)}></path>`);
		else if (avatar.hairStyle === "locs") $$renderer.push(`<!--[1--><path d="M34 46 C34 26, 86 26, 86 46 C76 36, 44 36, 34 46 Z"${attr("fill", avatar.hairColor)}></path>`);
		else if (avatar.hairStyle === "braids") $$renderer.push(`<!--[2--><path d="M34 46 C34 25, 86 25, 86 46 C74 37, 46 37, 34 46 Z"${attr("fill", avatar.hairColor)}></path>`);
		else $$renderer.push(`<!--[-1--><path d="M33 44 C33 24, 87 24, 87 44 C76 35, 44 35, 33 44 Z"${attr("fill", avatar.hairColor)}></path>`);
		$$renderer.push(`<!--]--><ellipse cx="49" cy="54" rx="4.2" ry="4.8" fill="#0f172a"></ellipse><ellipse cx="71" cy="54" rx="4.2" ry="4.8" fill="#0f172a"></ellipse><circle cx="50.5" cy="52.5" r="1.5" fill="#ffffff"></circle><circle cx="72.5" cy="52.5" r="1.5" fill="#ffffff"></circle><path d="M53 65 Q60 70 67 65" stroke="#0f172a" stroke-width="2.3" stroke-linecap="round"></path>`);
		if (avatar.accessory === "cyber-visor") $$renderer.push(`<!--[0--><rect x="40" y="48" width="18" height="11" rx="4" fill="#38bdf8" opacity="0.28" stroke="#38bdf8" stroke-width="2"></rect><rect x="62" y="48" width="18" height="11" rx="4" fill="#38bdf8" opacity="0.28" stroke="#38bdf8" stroke-width="2"></rect><line x1="58" y1="53" x2="62" y2="53" stroke="#38bdf8" stroke-width="2"></line>`);
		else if (avatar.accessory === "neural-headphones") $$renderer.push(`<!--[1--><path d="M33 52 C33 20, 87 20, 87 52" stroke="#c084fc" stroke-width="4" stroke-linecap="round"></path><rect x="28" y="46" width="9" height="18" rx="4.5" fill="#7c3aed" stroke="#e9d5ff" stroke-width="1.5"></rect><rect x="83" y="46" width="9" height="18" rx="4.5" fill="#7c3aed" stroke="#e9d5ff" stroke-width="1.5"></rect>`);
		else if (avatar.accessory === "star-pin") $$renderer.push(`<!--[2--><path d="M77 96 L79 101 L84 101 L80 104 L81.5 109 L77 106 L72.5 109 L74 104 L70 101 L75 101 Z" fill="#fbbf24"></path>`);
		else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--></svg>`);
	});
}
export { Zap as n, LearnerAvatarSvg as t };

//# sourceMappingURL=LearnerAvatarSvg.js.map