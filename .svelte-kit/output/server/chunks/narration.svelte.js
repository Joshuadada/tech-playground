import { l as spread_props, p as snapshot } from "./server.js";
import { t as Icon } from "./Icon.js";
import { n as safeStorage } from "./progress.svelte.js";
// node_modules/@lucide/svelte/dist/icons/square.svelte
var __iconData = {
	"name": "square",
	"size": 24,
	"node": [["rect", {
		"width": "18",
		"height": "18",
		"x": "3",
		"y": "3",
		"rx": "2"
	}]]
};
__iconData.node;
function Square($$renderer, $$props) {
	let { $$slots, $$events, ...props } = $$props;
	Icon($$renderer, spread_props([props, { icon: __iconData }]));
}
// src/lib/features/voice/narration.svelte.ts
var PREFS_STORAGE_KEY = "tech_playground_audio_prefs_v1";
var DEFAULT_AUDIO_PREFS = {
	muted: false,
	rate: 1,
	showCaptions: true
};
var CHARACTER_VOICE_PROFILES = {
	byte: {
		characterId: "byte",
		label: "BYTE (Clear & Energetic)",
		basePitch: .96,
		baseRate: 1,
		preferredVoiceHints: [
			"daniel",
			"david",
			"google uk english male",
			"male"
		]
	},
	aida: {
		characterId: "aida",
		label: "AIDA (Warm & Thoughtful)",
		basePitch: 1.1,
		baseRate: .98,
		preferredVoiceHints: [
			"samantha",
			"zira",
			"google uk english female",
			"female"
		]
	},
	pixel: {
		characterId: "pixel",
		label: "PIXEL (Bright & Curious)",
		basePitch: 1.16,
		baseRate: 1.04,
		preferredVoiceHints: [
			"victoria",
			"aria",
			"google us english",
			"female"
		]
	},
	shield: {
		characterId: "shield",
		label: "SHIELD (Calm & Steady)",
		basePitch: .88,
		baseRate: .94,
		preferredVoiceHints: [
			"alex",
			"george",
			"mark",
			"male"
		]
	},
	pip: {
		characterId: "pip",
		label: "Pip (Playful Companion)",
		basePitch: 1.24,
		baseRate: 1.06,
		preferredVoiceHints: [
			"google us english",
			"samantha",
			"zira"
		]
	}
};
function getVoiceProfileForDomain(domainId) {
	if (domainId === "programming") return CHARACTER_VOICE_PROFILES.byte;
	if (domainId === "ai-ml") return CHARACTER_VOICE_PROFILES.aida;
	if (domainId === "data-science") return CHARACTER_VOICE_PROFILES.pixel;
	if (domainId === "cybersecurity") return CHARACTER_VOICE_PROFILES.shield;
	return CHARACTER_VOICE_PROFILES.pip;
}
var NarrationService = class {
	status = "idle";
	activeText = "";
	activeCharacterId = "pip";
	isSupported = false;
	prefs = { ...DEFAULT_AUDIO_PREFS };
	constructor() {
		if (typeof window !== "undefined") {
			this.isSupported = "speechSynthesis" in window && typeof SpeechSynthesisUtterance !== "undefined";
			this.prefs = safeStorage.get({
				key: PREFS_STORAGE_KEY,
				version: 1,
				fallback: DEFAULT_AUDIO_PREFS
			});
		}
	}
	persistPrefs() {
		safeStorage.set(PREFS_STORAGE_KEY, snapshot(this.prefs), 1);
	}
	pickVoice(profile) {
		if (!this.isSupported || typeof window === "undefined") return null;
		const voices = window.speechSynthesis.getVoices();
		if (!voices || voices.length === 0) return null;
		const englishVoices = voices.filter((v) => v.lang.toLowerCase().startsWith("en"));
		const pool = englishVoices.length > 0 ? englishVoices : voices;
		for (const hint of profile.preferredVoiceHints) {
			const match = pool.find((v) => v.name.toLowerCase().includes(hint));
			if (match) return match;
		}
		return pool[0] ?? null;
	}
	speak(text, characterId = "pip") {
		this.activeText = text;
		this.activeCharacterId = characterId;
		if (this.prefs.muted) {
			this.status = "idle";
			return;
		}
		if (!this.isSupported || typeof window === "undefined") {
			this.status = "idle";
			return;
		}
		try {
			window.speechSynthesis.cancel();
			const profile = CHARACTER_VOICE_PROFILES[characterId] ?? CHARACTER_VOICE_PROFILES.pip;
			const utterance = new SpeechSynthesisUtterance(text);
			utterance.pitch = profile.basePitch;
			utterance.rate = Math.max(.6, Math.min(1.6, profile.baseRate * this.prefs.rate));
			const voice = this.pickVoice(profile);
			if (voice) utterance.voice = voice;
			utterance.onstart = () => {
				this.status = "speaking";
			};
			utterance.onpause = () => {
				this.status = "paused";
			};
			utterance.onresume = () => {
				this.status = "speaking";
			};
			utterance.onend = () => {
				this.status = "idle";
			};
			utterance.onerror = () => {
				this.status = "idle";
			};
			this.status = "speaking";
			window.speechSynthesis.speak(utterance);
		} catch {
			this.status = "idle";
		}
	}
	pause() {
		if (this.isSupported && typeof window !== "undefined" && this.status === "speaking") {
			window.speechSynthesis.pause();
			this.status = "paused";
		}
	}
	resume() {
		if (this.isSupported && typeof window !== "undefined" && this.status === "paused") {
			window.speechSynthesis.resume();
			this.status = "speaking";
		}
	}
	stop() {
		if (this.isSupported && typeof window !== "undefined") window.speechSynthesis.cancel();
		this.status = "idle";
	}
	toggleMute() {
		this.prefs = {
			...this.prefs,
			muted: !this.prefs.muted
		};
		if (this.prefs.muted) this.stop();
		this.persistPrefs();
	}
	setRate(rate) {
		this.prefs = {
			...this.prefs,
			rate
		};
		this.persistPrefs();
	}
	toggleCaptions() {
		this.prefs = {
			...this.prefs,
			showCaptions: !this.prefs.showCaptions
		};
		this.persistPrefs();
	}
};
var narrationService = new NarrationService();
export { narrationService as n, Square as r, getVoiceProfileForDomain as t };

//# sourceMappingURL=narration.svelte.js.map