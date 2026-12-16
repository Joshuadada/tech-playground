import { l as spread_props, p as snapshot } from "./server.js";
import { t as safeStorage } from "./storage.js";
import { t as Icon } from "./Icon.js";
// src/lib/features/voice/narration.svelte.ts
var PREFS_STORAGE_KEY = "tech_playground_audio_prefs_v1";
var DEFAULT_AUDIO_PREFS = {
	muted: false,
	rate: 1,
	volume: .9,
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
	notice = null;
	prefs = { ...DEFAULT_AUDIO_PREFS };
	currentUtterance = null;
	constructor() {
		if (typeof window !== "undefined") {
			this.isSupported = "speechSynthesis" in window && typeof SpeechSynthesisUtterance !== "undefined";
			this.prefs = safeStorage.get({
				key: PREFS_STORAGE_KEY,
				version: 1,
				fallback: DEFAULT_AUDIO_PREFS
			});
			if (this.isSupported) window.speechSynthesis.getVoices();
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
		this.notice = null;
		if (this.prefs.muted) {
			this.status = "idle";
			this.notice = "Audio is muted. Click Unmute to hear voice narration - captions remain visible.";
			return;
		}
		if (!this.isSupported || typeof window === "undefined") {
			this.status = "idle";
			this.notice = "Voice playback is unavailable in this browser - written captions stay visible.";
			return;
		}
		try {
			window.speechSynthesis.cancel();
			const profile = CHARACTER_VOICE_PROFILES[characterId] ?? CHARACTER_VOICE_PROFILES.pip;
			const utterance = new SpeechSynthesisUtterance(text);
			utterance.pitch = profile.basePitch;
			utterance.rate = Math.max(.6, Math.min(1.6, profile.baseRate * this.prefs.rate));
			utterance.volume = Math.max(0, Math.min(1, this.prefs.volume ?? .9));
			const voice = this.pickVoice(profile);
			if (voice) utterance.voice = voice;
			utterance.onstart = () => {
				this.status = "speaking";
				this.notice = null;
			};
			utterance.onpause = () => {
				this.status = "paused";
			};
			utterance.onresume = () => {
				this.status = "speaking";
			};
			utterance.onend = () => {
				this.status = "idle";
				this.currentUtterance = null;
			};
			utterance.onerror = (event) => {
				this.status = "idle";
				this.currentUtterance = null;
				if (event.error && event.error !== "interrupted" && event.error !== "canceled") this.notice = "Could not play browser audio right now - written captions remain visible.";
			};
			this.currentUtterance = utterance;
			this.status = "speaking";
			window.speechSynthesis.speak(utterance);
		} catch {
			this.status = "idle";
			this.currentUtterance = null;
			this.notice = "Voice playback failed - written captions remain visible.";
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
		this.currentUtterance = null;
		this.status = "idle";
	}
	toggleMute() {
		this.prefs = {
			...this.prefs,
			muted: !this.prefs.muted
		};
		if (this.prefs.muted) this.stop();
		else this.notice = null;
		this.persistPrefs();
	}
	setRate(rate) {
		this.prefs = {
			...this.prefs,
			rate
		};
		this.persistPrefs();
	}
	setVolume(volume) {
		this.prefs = {
			...this.prefs,
			volume: Math.max(0, Math.min(1, volume))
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
// node_modules/@lucide/svelte/dist/icons/volume-2.svelte
var __iconData$1 = {
	"name": "volume-2",
	"size": 24,
	"node": [
		["path", { "d": "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z" }],
		["path", { "d": "M16 9a5 5 0 0 1 0 6" }],
		["path", { "d": "M19.364 18.364a9 9 0 0 0 0-12.728" }]
	]
};
__iconData$1.node;
function Volume_2($$renderer, $$props) {
	let { $$slots, $$events, ...props } = $$props;
	Icon($$renderer, spread_props([props, { icon: __iconData$1 }]));
}
// node_modules/@lucide/svelte/dist/icons/volume-x.svelte
var __iconData = {
	"name": "volume-x",
	"size": 24,
	"node": [
		["path", { "d": "M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z" }],
		["path", { "d": "m16.5 14.5 5-5" }],
		["path", { "d": "m16.5 9.5 5 5" }]
	]
};
__iconData.node;
function Volume_x($$renderer, $$props) {
	let { $$slots, $$events, ...props } = $$props;
	Icon($$renderer, spread_props([props, { icon: __iconData }]));
}
export { narrationService as i, Volume_2 as n, getVoiceProfileForDomain as r, Volume_x as t };

//# sourceMappingURL=volume-x.js.map