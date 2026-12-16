import { i as derived, l as spread_props, m as attr, o as ensure_array_like, t as attr_class, y as escape_html } from "./server.js";
import { t as Icon } from "./Icon.js";
import { t as Lock } from "./lock.js";
import { t as Circle_check } from "./circle-check.js";
import { t as Circle_x } from "./circle-x.js";
import { t as Shield_check } from "./shield-check.js";
import { t as progressStore } from "./progress.svelte.js";
import { t as Badge } from "./Badge.js";
import { t as Button } from "./Button.js";
// node_modules/@lucide/svelte/dist/icons/key-round.svelte
var __iconData$1 = {
	"name": "key-round",
	"size": 24,
	"node": [["path", { "d": "M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z" }], ["circle", {
		"cx": "16.5",
		"cy": "7.5",
		"r": ".5",
		"fill": "currentColor"
	}]]
};
__iconData$1.node;
function Key_round($$renderer, $$props) {
	let { $$slots, $$events, ...props } = $$props;
	Icon($$renderer, spread_props([props, { icon: __iconData$1 }]));
}
// node_modules/@lucide/svelte/dist/icons/mail-exclamation-point.svelte
var __iconData = {
	"name": "mail-exclamation-point",
	"size": 24,
	"node": [
		["path", { "d": "M22 10.5V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h12.5" }],
		["path", { "d": "m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" }],
		["path", { "d": "M20 14v4" }],
		["path", { "d": "M20 22v.01" }]
	],
	"aliases": ["mail-warning", "mail-alert"]
};
__iconData.node;
function Mail_exclamation_point($$renderer, $$props) {
	let { $$slots, $$events, ...props } = $$props;
	Icon($$renderer, spread_props([props, { icon: __iconData }]));
}
// src/lib/engines/cybersecurity/safety-tools.ts
var COMMON_WEAK_PATTERNS = [
	"password",
	"1234",
	"qwerty",
	"admin",
	"letmein",
	"iloveyou",
	"0000"
];
function analyzePasswordEntropy(sample) {
	const length = sample.length;
	const hasLower = /[a-z]/.test(sample);
	const hasUpper = /[A-Z]/.test(sample);
	const hasDigit = /\d/.test(sample);
	const hasSymbol = /[^a-zA-Z0-9]/.test(sample);
	const isLongEnough = length >= 12;
	const lowered = sample.toLowerCase();
	const avoidsCommonPattern = length > 0 && !COMMON_WEAK_PATTERNS.some((pat) => lowered.includes(pat));
	let poolSize = 0;
	if (hasLower) poolSize += 26;
	if (hasUpper) poolSize += 26;
	if (hasDigit) poolSize += 10;
	if (hasSymbol) poolSize += 32;
	const rawEntropy = length > 0 && poolSize > 0 ? length * Math.log2(poolSize) : 0;
	const entropyBits = Math.round((avoidsCommonPattern ? rawEntropy : Math.min(rawEntropy, 24)) * 10) / 10;
	let strength = "Weak";
	if (entropyBits >= 75) strength = "Very Strong";
	else if (entropyBits >= 55) strength = "Strong";
	else if (entropyBits >= 36) strength = "Moderate";
	const feedback = [];
	if (length === 0) feedback.push("Type a sample password or 4-word passphrase above (never enter your real password).");
	else {
		if (!isLongEnough) feedback.push("Increase length to at least 12–16 characters - length grows security exponentially.");
		if (!avoidsCommonPattern) feedback.push("Avoid common sequences or words like \"password\", \"1234\", or \"qwerty\".");
		if (poolSize <= 26) feedback.push("Mixing words with separators, uppercase letters, or numbers expands the character pool.");
		if (feedback.length === 0) feedback.push("Great defensive pattern! Pair unique passphrases like this with Multi-Factor Authentication (MFA).");
	}
	return {
		length,
		poolSize,
		entropyBits,
		strength,
		checks: {
			hasLower,
			hasUpper,
			hasDigit,
			hasSymbol,
			isLongEnough,
			avoidsCommonPattern
		},
		feedback
	};
}
function caesarCipher(text, shift, mode = "encrypt") {
	const normalizedShift = ((mode === "encrypt" ? shift : -shift) % 26 + 26) % 26;
	return text.split("").map((ch) => {
		const code = ch.charCodeAt(0);
		if (code >= 65 && code <= 90) return String.fromCharCode((code - 65 + normalizedShift) % 26 + 65);
		if (code >= 97 && code <= 122) return String.fromCharCode((code - 97 + normalizedShift) % 26 + 97);
		return ch;
	}).join("");
}
var PHISHING_SCENARIOS = [
	{
		id: "phish-1",
		channel: "SMS",
		sender: "ALERT-BANK-991",
		subject: "URGENT: Account Suspended in 10 Minutes",
		body: "Dear Customer, your ATM card has been blocked. Click immediately to enter your BVN and 4-digit PIN or lose access permanently.",
		linkPreview: "http://firstbank-verify-login.secure-update-ng.net/pin",
		isPhishing: true,
		clues: [
			"Artificial urgency (\"10 minutes\" / \"lose access permanently\")",
			"Asks for a 4-digit PIN via an unencrypted HTTP link",
			"Look-alike domain (`secure-update-ng.net` is not an official bank domain)"
		],
		explanation: "Phishing! Legitimate banks never demand your PIN via SMS links or threaten instant permanent closure."
	},
	{
		id: "phish-2",
		channel: "Email",
		sender: "library@unilag.edu.ng",
		subject: "Reminder: Book Due on Friday",
		body: "Hello Student, your borrowed copy of \"Introduction to Algorithms\" is due on Friday. You may renew it in person at the library desk or through the official campus portal.",
		linkPreview: "No external password link - instructs you to use the official portal directly",
		isPhishing: false,
		clues: [
			"Matches expected institutional domain (`.edu.ng`)",
			"Does not ask for passwords, PINs, or urgent payments",
			"Directs you to renew in person or via the official portal"
		],
		explanation: "Legitimate reminder! Notice the calm tone, matching institutional domain, and zero requests for secret credentials."
	},
	{
		id: "phish-3",
		channel: "Email",
		sender: "scholarships@prize-winner-2026.xyz",
		subject: "CONGRATULATIONS!! You Won ₦2,500,000 Grant!",
		body: "You were randomly selected for an international student laptop grant! Pay a ₦15,000 processing fee and send your email password within 1 hour to claim.",
		linkPreview: "https://claim-student-grant-fast.xyz/login",
		isPhishing: true,
		clues: [
			"Too-good-to-be-true prize you never applied for",
			"Requests an upfront \"processing fee\" AND your email password",
			"Suspicious `.xyz` sender domain with urgent 1-hour deadline"
		],
		explanation: "Phishing & advance-fee scam! Real scholarships never ask for your email password or an upfront fee to release a grant."
	},
	{
		id: "phish-4",
		channel: "Email",
		sender: "noreply@github.com",
		subject: "New sign-in from Chrome on Windows",
		body: "A new sign-in to your account occurred today. If this was you, no action is needed. If not, visit github.com/settings/security directly in your browser to change your password.",
		linkPreview: "https://github.com/settings/security",
		isPhishing: false,
		clues: [
			"Official verified domain (`github.com`)",
			"No panic or demand to reply with secrets",
			"Tells you no action is needed if you recognise the sign-in"
		],
		explanation: "Legitimate security alert! Even so, a great habit is always navigating to the site directly rather than clicking email links."
	}
];
// src/lib/features/cybersecurity/CyberLabWidget.svelte
function CyberLabWidget($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const { initialTool = "password" } = $$props;
		let activeTool = derived(() => initialTool);
		let samplePassword = "river-mango-orbit-74";
		const analysis = derived(() => analyzePasswordEntropy(samplePassword));
		let scenarioIdx = 0;
		let phishingAnswers = {};
		const currentScenario = derived(() => PHISHING_SCENARIOS[scenarioIdx] ?? PHISHING_SCENARIOS[0]);
		const userChoice = derived(() => phishingAnswers[currentScenario().id]);
		const answeredCorrectly = derived(() => userChoice() !== void 0 && userChoice() === currentScenario().isPhishing);
		function submitPhishingGuess(guessIsPhishing) {
			phishingAnswers = {
				...phishingAnswers,
				[currentScenario().id]: guessIsPhishing
			};
			progressStore.earnAchievement("cyber-guardian");
		}
		let cipherInput = "HELLO TECH PLAYGROUND";
		let shiftKey = 5;
		let cipherMode = "encrypt";
		const cipherOutput = derived(() => caesarCipher(cipherInput, shiftKey, cipherMode));
		$$renderer.push(`<div class="space-y-5"><div class="flex flex-wrap items-center gap-2"><button type="button"${attr_class(`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all ${activeTool() === "password" ? "border-amber-600 bg-amber-600 text-white shadow-2xs" : "border-slate-200 bg-white text-slate-700 hover:border-amber-300"}`)}>`);
		Key_round($$renderer, { class: "h-4 w-4" });
		$$renderer.push(`<!----> <span>1. Password Entropy Analyser</span></button> <button type="button"${attr_class(`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all ${activeTool() === "phishing" ? "border-amber-600 bg-amber-600 text-white shadow-2xs" : "border-slate-200 bg-white text-slate-700 hover:border-amber-300"}`)}>`);
		Mail_exclamation_point($$renderer, { class: "h-4 w-4" });
		$$renderer.push(`<!----> <span>2. Phishing Detective</span></button> <button type="button"${attr_class(`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all ${activeTool() === "cipher" ? "border-amber-600 bg-amber-600 text-white shadow-2xs" : "border-slate-200 bg-white text-slate-700 hover:border-amber-300"}`)}>`);
		Lock($$renderer, { class: "h-4 w-4" });
		$$renderer.push(`<!----> <span>3. Caesar Encryption Lab</span></button></div> `);
		if (activeTool() === "password") {
			$$renderer.push(`<!--[0--><section class="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs"><div class="flex flex-wrap items-center justify-between gap-2"><div><h3 class="text-base font-bold text-slate-900">Sample Password Entropy Analyser</h3> <p class="text-xs text-slate-600">100% local in your browser. <strong>Test sample passwords only</strong> - never type your
            real account password.</p></div> `);
			Badge($$renderer, {
				variant: analysis().strength === "Very Strong" || analysis().strength === "Strong" ? "success" : analysis().strength === "Moderate" ? "warning" : "neutral",
				children: ($$renderer) => {
					$$renderer.push(`<!---->${escape_html(analysis().strength)} • ${escape_html(analysis().entropyBits)} bits`);
				},
				$$slots: { default: true }
			});
			$$renderer.push(`<!----></div> <div class="space-y-2"><label for="sample-password-input" class="block text-xs font-semibold text-slate-700">Sample Password / Passphrase</label> <input id="sample-password-input" type="text"${attr("value", samplePassword)} placeholder="Try typing a sample password..." class="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-2.5 font-mono text-sm text-slate-900 focus:border-amber-500 focus:bg-white focus:outline-none"/> <div class="flex flex-wrap gap-2 pt-1"><!--[-->`);
			const each_array = ensure_array_like([
				"lagos123",
				"P@ss123!",
				"river-mango-orbit-74",
				"Copper-Baobab-Lantern-92!"
			]);
			for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
				let ex = each_array[$$index];
				$$renderer.push(`<button type="button" class="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-[11px] text-slate-700 hover:bg-amber-50">Try: ${escape_html(ex)}</button>`);
			}
			$$renderer.push(`<!--]--></div></div> <div class="grid grid-cols-2 gap-3 sm:grid-cols-4"><div class="rounded-xl border border-slate-100 bg-slate-50 p-3"><p class="text-[10px] font-semibold text-slate-500 uppercase">Length</p> <p class="mt-0.5 font-mono text-lg font-extrabold text-slate-900">${escape_html(analysis().length)}</p></div> <div class="rounded-xl border border-slate-100 bg-slate-50 p-3"><p class="text-[10px] font-semibold text-slate-500 uppercase">Char Pool</p> <p class="mt-0.5 font-mono text-lg font-extrabold text-slate-900">${escape_html(analysis().poolSize)}</p></div> <div class="rounded-xl border border-slate-100 bg-slate-50 p-3"><p class="text-[10px] font-semibold text-slate-500 uppercase">Entropy</p> <p class="mt-0.5 font-mono text-lg font-extrabold text-amber-700">${escape_html(analysis().entropyBits)} bits</p></div> <div class="rounded-xl border border-slate-100 bg-slate-50 p-3"><p class="text-[10px] font-semibold text-slate-500 uppercase">Rating</p> <p class="mt-0.5 text-sm font-extrabold text-slate-900">${escape_html(analysis().strength)}</p></div></div> <ul class="space-y-1.5 rounded-xl bg-amber-50/60 p-4 text-xs text-slate-800"><!--[-->`);
			const each_array_1 = ensure_array_like(analysis().feedback);
			for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
				let tip = each_array_1[$$index_1];
				$$renderer.push(`<li class="flex items-start gap-2">`);
				Shield_check($$renderer, { class: "mt-0.5 h-4 w-4 shrink-0 text-amber-700" });
				$$renderer.push(`<!----> <span>${escape_html(tip)}</span></li>`);
			}
			$$renderer.push(`<!--]--></ul></section>`);
		} else if (activeTool() === "phishing") {
			$$renderer.push(`<!--[1--><section class="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs"><div class="flex flex-wrap items-center justify-between gap-2"><div><h3 class="text-base font-bold text-slate-900">Phishing Detective</h3> <p class="text-xs text-slate-600">Inspect the mock message below. Decide whether it is a legitimate notice or a phishing
            attempt.</p></div> <div class="flex items-center gap-1.5"><!--[-->`);
			const each_array_2 = ensure_array_like(PHISHING_SCENARIOS);
			for (let idx = 0, $$length = each_array_2.length; idx < $$length; idx++) {
				let sc = each_array_2[idx];
				$$renderer.push(`<button type="button"${attr_class(`h-7 w-7 rounded-full text-xs font-bold transition-colors ${idx === scenarioIdx ? "bg-slate-900 text-white" : phishingAnswers[sc.id] !== void 0 ? "bg-emerald-100 text-emerald-800" : "bg-slate-100 text-slate-600 hover:bg-slate-200"}`)}>${escape_html(idx + 1)}</button>`);
			}
			$$renderer.push(`<!--]--></div></div> <div class="space-y-2.5 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-xs"><div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2"><span class="font-semibold text-slate-900">From: <code class="font-mono">${escape_html(currentScenario().sender)}</code></span> `);
			Badge($$renderer, {
				variant: "neutral",
				children: ($$renderer) => {
					$$renderer.push(`<!---->${escape_html(currentScenario().channel)}`);
				},
				$$slots: { default: true }
			});
			$$renderer.push(`<!----></div> <p class="text-sm font-bold text-slate-900">${escape_html(currentScenario().subject)}</p> <p class="leading-relaxed text-slate-700">${escape_html(currentScenario().body)}</p> <div class="rounded-lg border border-slate-200 bg-white px-3 py-2 font-mono text-[11px] text-slate-600"><strong>Link / Action Preview:</strong> ${escape_html(currentScenario().linkPreview)}</div></div> <div class="flex flex-wrap items-center gap-3">`);
			Button($$renderer, {
				variant: "danger",
				size: "sm",
				onclick: () => submitPhishingGuess(true),
				children: ($$renderer) => {
					$$renderer.push(`<span>Flag as Phishing</span>`);
				},
				$$slots: { default: true }
			});
			$$renderer.push(`<!----> `);
			Button($$renderer, {
				variant: "outline",
				size: "sm",
				onclick: () => submitPhishingGuess(false),
				children: ($$renderer) => {
					$$renderer.push(`<span>Mark as Legitimate</span>`);
				},
				$$slots: { default: true }
			});
			$$renderer.push(`<!----></div> `);
			if (userChoice() !== void 0) {
				$$renderer.push(`<!--[0--><div role="status" aria-live="polite"${attr_class(`space-y-2 rounded-xl border p-4 text-xs ${answeredCorrectly() ? "border-emerald-200 bg-emerald-50 text-emerald-950" : "border-amber-200 bg-amber-50 text-amber-950"}`)}><div class="flex items-center gap-2 font-bold">`);
				if (answeredCorrectly()) {
					$$renderer.push("<!--[0-->");
					Circle_check($$renderer, { class: "h-4 w-4 text-emerald-600" });
					$$renderer.push(`<!----> <span>Spot on!</span>`);
				} else {
					$$renderer.push("<!--[-1-->");
					Circle_x($$renderer, { class: "h-4 w-4 text-amber-700" });
					$$renderer.push(`<!----> <span>Look closely at the clues:</span>`);
				}
				$$renderer.push(`<!--]--></div> <p>${escape_html(currentScenario().explanation)}</p> <ul class="list-disc space-y-1 pl-5"><!--[-->`);
				const each_array_3 = ensure_array_like(currentScenario().clues);
				for (let $$index_3 = 0, $$length = each_array_3.length; $$index_3 < $$length; $$index_3++) {
					let clue = each_array_3[$$index_3];
					$$renderer.push(`<li>${escape_html(clue)}</li>`);
				}
				$$renderer.push(`<!--]--></ul></div>`);
			} else $$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]--></section>`);
		} else {
			$$renderer.push(`<!--[-1--><section class="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs"><div class="flex flex-wrap items-center justify-between gap-2"><div><h3 class="text-base font-bold text-slate-900">Interactive Caesar Cipher Lab</h3> <p class="text-xs text-slate-600">Explore how an encryption key shifts letters into unreadable ciphertext - and restores
            them when decrypted with the matching key.</p></div> <div class="flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 p-1"><button type="button"${attr_class(`rounded-lg px-3 py-1 text-xs font-semibold ${cipherMode === "encrypt" ? "bg-slate-900 text-white" : "text-slate-600"}`)}>Encrypt (+${escape_html(shiftKey)})</button> <button type="button"${attr_class(`rounded-lg px-3 py-1 text-xs font-semibold ${cipherMode === "decrypt" ? "bg-slate-900 text-white" : "text-slate-600"}`)}>Decrypt (−${escape_html(shiftKey)})</button></div></div> <div class="grid grid-cols-1 gap-4 md:grid-cols-2"><div class="space-y-2"><label for="cipher-input" class="block text-xs font-semibold text-slate-700">Input Message (${escape_html(cipherMode === "encrypt" ? "Plaintext" : "Ciphertext")})</label> <textarea id="cipher-input" rows="3" class="w-full rounded-xl border border-slate-300 bg-slate-50 p-3 font-mono text-sm text-slate-900 focus:border-amber-500 focus:bg-white focus:outline-none">`);
			const $$body = escape_html(cipherInput);
			if ($$body) $$renderer.push(`${$$body}`);
			$$renderer.push(`</textarea></div> <div class="space-y-2"><span class="block text-xs font-semibold text-slate-700">Output (${escape_html(cipherMode === "encrypt" ? "Ciphertext" : "Recovered Plaintext")})</span> <div class="min-h-22 rounded-xl border border-amber-200 bg-amber-50/50 p-3 font-mono text-sm font-bold text-slate-900">${escape_html(cipherOutput())}</div> `);
			Button($$renderer, {
				variant: "ghost",
				size: "sm",
				onclick: () => {
					cipherInput = cipherOutput();
					cipherMode = cipherMode === "encrypt" ? "decrypt" : "encrypt";
				},
				children: ($$renderer) => {
					$$renderer.push(`<span>Swap output into input &amp; toggle mode</span>`);
				},
				$$slots: { default: true }
			});
			$$renderer.push(`<!----></div></div> <div class="rounded-xl border border-slate-100 bg-slate-50 px-4 py-3"><div class="flex items-center justify-between text-xs"><label for="caesar-shift-slider" class="font-semibold text-slate-700">Secret Shift Key (1–25)</label> <span class="font-mono font-bold text-amber-700">Key = ${escape_html(shiftKey)}</span></div> <input id="caesar-shift-slider" type="range" min="1" max="25" step="1"${attr("value", shiftKey)} class="mt-2 w-full accent-amber-600"/></div></section>`);
		}
		$$renderer.push(`<!--]--></div>`);
	});
}
export { CyberLabWidget as t };

//# sourceMappingURL=CyberLabWidget.js.map