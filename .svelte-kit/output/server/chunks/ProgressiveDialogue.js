import { i as derived, l as spread_props, m as attr, o as ensure_array_like, p as snapshot, t as attr_class, y as escape_html } from "./server.js";
import { t as safeStorage } from "./storage.js";
import { i as narrationService, n as Volume_2, t as Volume_x } from "./volume-x.js";
import { t as Icon } from "./Icon.js";
import { t as Pause } from "./pause.js";
import { t as Play } from "./play.js";
import { t as Rotate_ccw } from "./rotate-ccw.js";
// src/lib/features/audio/soundtrack-themes.ts
/**
* 100% original procedural Web Audio compositions for Tech Playground.
* Central musical identity: The Nexus Theme.
*/
var SOUNDTRACK_THEMES = {
	nexus: {
		id: "nexus",
		title: "The Nexus Theme",
		subtitle: "Uplifting sci-fi anime adventure",
		stepMs: 310,
		cutoffHz: 980,
		melodyWave: "triangle",
		padChord: [
			130.81,
			196,
			246.94
		],
		bassNotes: [
			130.81,
			null,
			130.81,
			null,
			146.83,
			null,
			164.81,
			null,
			174.61,
			null,
			174.61,
			null,
			196,
			null,
			164.81,
			null
		],
		melodyNotes: [
			523.25,
			659.25,
			783.99,
			null,
			659.25,
			null,
			587.33,
			523.25,
			698.46,
			null,
			659.25,
			587.33,
			523.25,
			null,
			392,
			null
		],
		sparkleNotes: [
			null,
			null,
			1046.5,
			null,
			null,
			null,
			987.77,
			null,
			null,
			null,
			1046.5,
			null,
			null,
			783.99,
			null,
			null
		]
	},
	"adventure-map": {
		id: "adventure-map",
		title: "Adventure Pathways",
		subtitle: "Calm world-map exploration",
		stepMs: 350,
		cutoffHz: 860,
		melodyWave: "sine",
		padChord: [
			146.83,
			220,
			261.63
		],
		bassNotes: [
			146.83,
			null,
			null,
			null,
			164.81,
			null,
			null,
			null,
			174.61,
			null,
			null,
			null,
			196,
			null,
			null,
			null
		],
		melodyNotes: [
			587.33,
			null,
			659.25,
			null,
			783.99,
			null,
			659.25,
			null,
			698.46,
			null,
			659.25,
			null,
			587.33,
			null,
			523.25,
			null
		],
		sparkleNotes: [
			null,
			null,
			null,
			1174.66,
			null,
			null,
			null,
			null,
			null,
			null,
			null,
			1046.5,
			null,
			null,
			null,
			null
		]
	},
	programming: {
		id: "programming",
		title: "Programming Workshop",
		subtitle: "Playful rhythmic logic groove",
		stepMs: 280,
		cutoffHz: 1020,
		melodyWave: "triangle",
		padChord: [
			164.81,
			246.94,
			329.63
		],
		bassNotes: [
			164.81,
			null,
			164.81,
			null,
			196,
			null,
			164.81,
			null,
			146.83,
			null,
			146.83,
			null,
			196,
			null,
			146.83,
			null
		],
		melodyNotes: [
			659.25,
			783.99,
			null,
			659.25,
			587.33,
			null,
			523.25,
			587.33,
			659.25,
			null,
			783.99,
			880,
			783.99,
			null,
			659.25,
			null
		],
		sparkleNotes: [
			null,
			1318.51,
			null,
			null,
			null,
			1174.66,
			null,
			null,
			null,
			1318.51,
			null,
			null,
			1046.5,
			null,
			null,
			null
		]
	},
	"ai-lab": {
		id: "ai-lab",
		title: "AI Neural Laboratory",
		subtitle: "Curious futuristic synth ambience",
		stepMs: 340,
		cutoffHz: 840,
		melodyWave: "sine",
		padChord: [
			110,
			164.81,
			220
		],
		bassNotes: [
			110,
			null,
			null,
			110,
			123.47,
			null,
			null,
			123.47,
			146.83,
			null,
			null,
			146.83,
			130.81,
			null,
			123.47,
			null
		],
		melodyNotes: [
			440,
			null,
			554.37,
			659.25,
			null,
			739.99,
			659.25,
			null,
			587.33,
			659.25,
			null,
			880,
			739.99,
			null,
			659.25,
			null
		],
		sparkleNotes: [
			null,
			null,
			null,
			1108.73,
			null,
			null,
			1318.51,
			null,
			null,
			null,
			null,
			1174.66,
			null,
			null,
			987.77,
			null
		]
	},
	"data-observatory": {
		id: "data-observatory",
		title: "Data Discovery Observatory",
		subtitle: "Bright crystalline analytics pulse",
		stepMs: 320,
		cutoffHz: 940,
		melodyWave: "sine",
		padChord: [
			174.61,
			220,
			261.63
		],
		bassNotes: [
			174.61,
			null,
			null,
			174.61,
			196,
			null,
			null,
			196,
			164.81,
			null,
			null,
			164.81,
			146.83,
			null,
			196,
			null
		],
		melodyNotes: [
			698.46,
			880,
			null,
			783.99,
			659.25,
			null,
			587.33,
			659.25,
			698.46,
			null,
			659.25,
			523.25,
			587.33,
			null,
			659.25,
			null
		],
		sparkleNotes: [
			null,
			null,
			1396.91,
			null,
			null,
			null,
			1174.66,
			null,
			null,
			null,
			1318.51,
			null,
			null,
			null,
			1046.5,
			null
		]
	},
	"cyber-command": {
		id: "cyber-command",
		title: "Cyber Defence Command",
		subtitle: "Midnight-navy strategic electronic pulse",
		stepMs: 285,
		cutoffHz: 760,
		melodyWave: "triangle",
		padChord: [
			146.83,
			174.61,
			220
		],
		bassNotes: [
			146.83,
			null,
			146.83,
			null,
			130.81,
			null,
			130.81,
			null,
			116.54,
			null,
			116.54,
			null,
			130.81,
			null,
			146.83,
			null
		],
		melodyNotes: [
			587.33,
			null,
			523.25,
			440,
			null,
			523.25,
			null,
			349.23,
			440,
			null,
			523.25,
			null,
			659.25,
			587.33,
			null,
			440
		],
		sparkleNotes: [
			null,
			null,
			null,
			880,
			null,
			null,
			null,
			698.46,
			null,
			null,
			null,
			1046.5,
			null,
			null,
			880,
			null
		]
	},
	"creator-hq": {
		id: "creator-hq",
		title: "Creator’s Headquarters",
		subtitle: "Warm studio atmosphere for building & reflection",
		stepMs: 360,
		cutoffHz: 820,
		melodyWave: "sine",
		padChord: [
			130.81,
			164.81,
			196
		],
		bassNotes: [
			130.81,
			null,
			null,
			null,
			164.81,
			null,
			null,
			null,
			174.61,
			null,
			null,
			null,
			146.83,
			null,
			null,
			null
		],
		melodyNotes: [
			523.25,
			null,
			659.25,
			null,
			587.33,
			null,
			523.25,
			null,
			698.46,
			null,
			659.25,
			null,
			587.33,
			null,
			523.25,
			null
		],
		sparkleNotes: [
			null,
			null,
			null,
			null,
			1046.5,
			null,
			null,
			null,
			null,
			null,
			null,
			null,
			987.77,
			null,
			null,
			null
		]
	},
	challenge: {
		id: "challenge",
		title: "Challenge Arena",
		subtitle: "Energetic focus rhythm for missions & boss battles",
		stepMs: 240,
		cutoffHz: 1120,
		melodyWave: "triangle",
		padChord: [
			146.83,
			220,
			293.66
		],
		bassNotes: [
			146.83,
			146.83,
			null,
			146.83,
			164.81,
			null,
			174.61,
			null,
			196,
			196,
			null,
			174.61,
			164.81,
			null,
			146.83,
			null
		],
		melodyNotes: [
			587.33,
			659.25,
			783.99,
			null,
			880,
			783.99,
			659.25,
			null,
			783.99,
			880,
			1046.5,
			null,
			880,
			783.99,
			659.25,
			null
		],
		sparkleNotes: [
			1174.66,
			null,
			1318.51,
			null,
			1567.98,
			null,
			1318.51,
			null,
			1567.98,
			null,
			1760,
			null,
			1567.98,
			null,
			1318.51,
			null
		]
	}
};
/**
* Maps any SvelteKit route pathname to its intended environment soundtrack.
* Navigating between routes within the same environment returns the identical theme ID
* so the AudioManager never restarts the track unnecessarily.
*/
function resolveThemeForPathname(pathname) {
	const clean = pathname.replace(/\/+$/, "") || "/";
	if (clean === "/" || clean === "/explore") return "nexus";
	if (clean === "/learn") return "adventure-map";
	if (clean.startsWith("/learn/programming") || clean === "/playground/programming") return "programming";
	if (clean.startsWith("/learn/artificial-intelligence") || clean.startsWith("/playground/ai")) return "ai-lab";
	if (clean.startsWith("/learn/data-science") || clean === "/playground/data") return "data-observatory";
	if (clean.startsWith("/learn/cybersecurity") || clean === "/playground/cybersecurity") return "cyber-command";
	if (clean === "/playground") return "adventure-map";
	if (clean.startsWith("/projects") || clean.startsWith("/dashboard")) return "creator-hq";
	return "nexus";
}
// src/lib/features/audio/audio-manager.svelte.ts
var AUDIO_PREFS_KEY = "tech_playground_game_audio_v3";
var DEFAULT_AUDIO_SETTINGS = {
	masterVolume: .75,
	masterMuted: false,
	sfxVolume: .7,
	sfxMuted: false,
	musicVolume: .3,
	musicMuted: false,
	musicTheme: "nexus",
	autoTheme: true,
	intensity: "active",
	voiceVolume: .9,
	voiceMuted: false
};
var AudioManager = class {
	settings = { ...DEFAULT_AUDIO_SETTINGS };
	activeTheme = "nexus";
	isAmbientPlaying = false;
	ctx = null;
	musicBusGain = null;
	loopTimer = null;
	crossfadeTimer = null;
	stepIndex = 0;
	lastPlayedAt = {};
	hasUserGesture = false;
	hydrate() {
		if (typeof window === "undefined") return;
		const saved = safeStorage.get({
			key: AUDIO_PREFS_KEY,
			version: 1,
			fallback: DEFAULT_AUDIO_SETTINGS
		});
		const merged = {
			...DEFAULT_AUDIO_SETTINGS,
			...saved
		};
		if (!SOUNDTRACK_THEMES[merged.musicTheme]) merged.musicTheme = "nexus";
		this.settings = merged;
		if (!merged.autoTheme) this.activeTheme = merged.musicTheme;
		this.syncVoiceSettings();
	}
	unlockOnUserGesture() {
		this.hasUserGesture = true;
		if (!this.settings.masterMuted && !this.settings.musicMuted && !this.isAmbientPlaying) this.startAmbientLoop();
	}
	getActiveThemeDefinition() {
		return SOUNDTRACK_THEMES[this.activeTheme] ?? SOUNDTRACK_THEMES.nexus;
	}
	getEffectiveVoiceVolume() {
		if (this.settings.masterMuted || this.settings.voiceMuted) return 0;
		return Math.max(0, Math.min(1, this.settings.masterVolume * this.settings.voiceVolume));
	}
	persist() {
		safeStorage.set(AUDIO_PREFS_KEY, snapshot(this.settings), 1);
	}
	syncVoiceSettings() {
		const shouldMuteVoice = this.settings.masterMuted || this.settings.voiceMuted;
		if (narrationService.prefs.muted !== shouldMuteVoice) {
			narrationService.prefs = {
				...narrationService.prefs,
				muted: shouldMuteVoice
			};
			if (shouldMuteVoice) narrationService.stop();
		}
		narrationService.setVolume(this.getEffectiveVoiceVolume());
	}
	ensureContext() {
		if (typeof window === "undefined") return null;
		const AudioCtx = window.AudioContext || window.webkitAudioContext;
		if (!AudioCtx) return null;
		try {
			if (!this.ctx) this.ctx = new AudioCtx();
			if (!this.musicBusGain) {
				this.musicBusGain = this.ctx.createGain();
				this.musicBusGain.gain.setValueAtTime(1, this.ctx.currentTime);
				this.musicBusGain.connect(this.ctx.destination);
			}
			if (this.ctx.state === "suspended") this.ctx.resume();
			return this.ctx;
		} catch {
			return null;
		}
	}
	getEffectiveSfxGain() {
		if (this.settings.masterMuted || this.settings.sfxMuted) return 0;
		return Math.max(0, Math.min(1, this.settings.masterVolume * this.settings.sfxVolume));
	}
	getEffectiveMusicGain() {
		if (this.settings.masterMuted || this.settings.musicMuted) return 0;
		const duckFactor = narrationService.status === "speaking" ? .3 : 1;
		return Math.max(0, Math.min(.14, this.settings.masterVolume * this.settings.musicVolume * .14 * duckFactor));
	}
	playTone(ctx, freq, startOffset, duration, gainLevel, wave = "sine", slideToFreq, cutoffHz, destination) {
		const now = ctx.currentTime + startOffset;
		const osc = ctx.createOscillator();
		const gain = ctx.createGain();
		osc.type = wave;
		osc.frequency.setValueAtTime(freq, now);
		if (slideToFreq) osc.frequency.exponentialRampToValueAtTime(slideToFreq, now + duration);
		gain.gain.setValueAtTime(1e-4, now);
		gain.gain.linearRampToValueAtTime(gainLevel, now + .018);
		gain.gain.exponentialRampToValueAtTime(1e-4, now + duration);
		const target = destination ?? ctx.destination;
		if (cutoffHz) {
			const filter = ctx.createBiquadFilter();
			filter.type = "lowpass";
			filter.frequency.setValueAtTime(cutoffHz, now);
			osc.connect(filter);
			filter.connect(gain);
		} else osc.connect(gain);
		gain.connect(target);
		osc.start(now);
		osc.stop(now + duration + .025);
	}
	playSfx(effect) {
		const gain = this.getEffectiveSfxGain();
		if (gain <= .001) return;
		const nowMs = Date.now();
		if (nowMs - (this.lastPlayedAt[effect] ?? 0) < 90) return;
		this.lastPlayedAt[effect] = nowMs;
		const ctx = this.ensureContext();
		if (!ctx) return;
		const level = gain * .22;
		switch (effect) {
			case "click":
				this.playTone(ctx, 560, 0, .055, level * .5, "triangle", 640);
				break;
			case "transition":
				this.playTone(ctx, 392, 0, .09, level * .58, "sine", 523.25);
				break;
			case "hint":
				this.playTone(ctx, 440, 0, .1, level * .68, "sine");
				this.playTone(ctx, 587.33, .08, .14, level * .72, "sine");
				break;
			case "run":
				this.playTone(ctx, 330, 0, .07, level * .58, "triangle");
				this.playTone(ctx, 440, .06, .09, level * .64, "triangle");
				break;
			case "correct":
				this.playTone(ctx, 523.25, 0, .1, level * .78, "sine");
				this.playTone(ctx, 659.25, .08, .16, level * .84, "sine");
				break;
			case "incorrect":
				this.playTone(ctx, 311.13, 0, .12, level * .52, "sine", 277.18);
				break;
			case "xp":
				this.playTone(ctx, 587.33, 0, .08, level * .72, "triangle");
				this.playTone(ctx, 783.99, .07, .12, level * .78, "triangle");
				this.playTone(ctx, 1046.5, .14, .18, level * .84, "sine");
				break;
			case "pip_hello":
			case "character_react":
				this.playTone(ctx, 659.25, 0, .07, level * .62, "sine", 783.99);
				this.playTone(ctx, 880, .07, .12, level * .68, "sine");
				break;
			case "territory_unlock":
			case "bridge_complete":
				this.playTone(ctx, 392, 0, .12, level * .75, "sine");
				this.playTone(ctx, 523.25, .1, .12, level * .8, "triangle");
				this.playTone(ctx, 659.25, .2, .2, level * .85, "sine");
				break;
			case "build_complete":
			case "mission_complete":
				this.playTone(ctx, 440, 0, .09, level * .75, "triangle");
				this.playTone(ctx, 554.37, .08, .1, level * .8, "triangle");
				this.playTone(ctx, 659.25, .16, .12, level * .85, "triangle");
				this.playTone(ctx, 880, .24, .24, level * .9, "sine");
				break;
			case "celebrate":
			case "level_up":
				this.playTone(ctx, 523.25, 0, .11, level * .82, "triangle");
				this.playTone(ctx, 659.25, .09, .11, level * .85, "triangle");
				this.playTone(ctx, 783.99, .18, .14, level * .9, "triangle");
				this.playTone(ctx, 1046.5, .28, .28, level, "sine");
		}
	}
	playMusicStep() {
		const level = this.getEffectiveMusicGain();
		if (level <= 5e-4) {
			this.stopAmbient();
			return;
		}
		const ctx = this.ensureContext();
		if (!ctx || ctx.state !== "running" || !this.musicBusGain) return;
		const pattern = this.getActiveThemeDefinition();
		const idx = this.stepIndex % pattern.bassNotes.length;
		this.stepIndex += 1;
		if (idx === 0 || idx === 8) for (const note of pattern.padChord) this.playTone(ctx, note, 0, 1.4, level * .24, "sine", void 0, 520, this.musicBusGain);
		const bass = pattern.bassNotes[idx];
		if (bass) this.playTone(ctx, bass, 0, .28, level * .82, "sine", void 0, 340, this.musicBusGain);
		if (this.settings.intensity !== "calm") {
			const melody = pattern.melodyNotes[idx];
			if (melody) this.playTone(ctx, melody, .01, .24, level * .58, pattern.melodyWave, void 0, pattern.cutoffHz, this.musicBusGain);
		}
		if (this.settings.intensity === "intense" || this.activeTheme === "challenge") {
			const sparkle = pattern.sparkleNotes[idx];
			if (sparkle) this.playTone(ctx, sparkle, .02, .18, level * .34, "sine", void 0, 1400, this.musicBusGain);
		}
	}
	startAmbientLoop() {
		if (typeof window === "undefined") return;
		if (this.getEffectiveMusicGain() <= 5e-4) {
			this.stopAmbient();
			return;
		}
		const ctx = this.ensureContext();
		if (!ctx || !this.musicBusGain) return;
		this.clearLoopOnly();
		const pattern = this.getActiveThemeDefinition();
		this.musicBusGain.gain.setValueAtTime(.01, ctx.currentTime);
		this.musicBusGain.gain.linearRampToValueAtTime(1, ctx.currentTime + .45);
		this.isAmbientPlaying = true;
		this.playMusicStep();
		this.loopTimer = setInterval(() => {
			this.playMusicStep();
		}, pattern.stepMs);
	}
	crossfadeToTheme(nextTheme) {
		if (nextTheme === this.activeTheme) return;
		if (!this.isAmbientPlaying || !this.ctx || !this.musicBusGain) {
			this.activeTheme = nextTheme;
			return;
		}
		if (this.crossfadeTimer) clearTimeout(this.crossfadeTimer);
		const now = this.ctx.currentTime;
		this.musicBusGain.gain.cancelScheduledValues(now);
		this.musicBusGain.gain.setValueAtTime(Math.max(.01, this.musicBusGain.gain.value), now);
		this.musicBusGain.gain.linearRampToValueAtTime(.01, now + .3);
		this.crossfadeTimer = setTimeout(() => {
			this.crossfadeTimer = null;
			this.activeTheme = nextTheme;
			this.stepIndex = 0;
			if (!this.settings.masterMuted && !this.settings.musicMuted) this.startAmbientLoop();
		}, 310);
	}
	/**
	* Synchronises background music with the current SvelteKit route when autoTheme is enabled.
	* Never restarts the track if the new route stays in the same musical environment.
	*/
	syncThemeForPathname(pathname) {
		if (!this.settings.autoTheme) return;
		const targetTheme = resolveThemeForPathname(pathname);
		if (targetTheme !== this.activeTheme) this.crossfadeToTheme(targetTheme);
	}
	clearLoopOnly() {
		if (this.loopTimer) {
			clearInterval(this.loopTimer);
			this.loopTimer = null;
		}
	}
	updateAmbientState() {
		if (this.settings.masterMuted || this.settings.musicMuted) {
			this.stopAmbient();
			return;
		}
		if (this.hasUserGesture && !this.isAmbientPlaying) this.startAmbientLoop();
	}
	stopAmbient() {
		this.clearLoopOnly();
		if (this.crossfadeTimer) {
			clearTimeout(this.crossfadeTimer);
			this.crossfadeTimer = null;
		}
		this.isAmbientPlaying = false;
	}
	updateSettings(partial) {
		this.settings = {
			...this.settings,
			...partial
		};
		this.syncVoiceSettings();
		this.updateAmbientState();
		this.persist();
	}
	setMusicTheme(theme) {
		this.hasUserGesture = true;
		this.settings = {
			...this.settings,
			musicTheme: theme,
			autoTheme: false,
			musicMuted: false,
			masterMuted: false
		};
		this.syncVoiceSettings();
		this.crossfadeToTheme(theme);
		if (!this.isAmbientPlaying) this.startAmbientLoop();
		this.persist();
	}
	setAutoTheme(enabled, currentPathname) {
		this.settings = {
			...this.settings,
			autoTheme: enabled
		};
		if (enabled && currentPathname) this.syncThemeForPathname(currentPathname);
		this.persist();
	}
	setIntensity(intensity) {
		this.updateSettings({ intensity });
	}
	restoreDefaults(currentPathname) {
		this.settings = { ...DEFAULT_AUDIO_SETTINGS };
		this.syncVoiceSettings();
		if (currentPathname) this.syncThemeForPathname(currentPathname);
		else this.crossfadeToTheme("nexus");
		this.updateAmbientState();
		this.persist();
	}
	toggleMasterMute() {
		this.hasUserGesture = true;
		this.updateSettings({ masterMuted: !this.settings.masterMuted });
	}
	toggleSfxMute() {
		this.hasUserGesture = true;
		this.updateSettings({ sfxMuted: !this.settings.sfxMuted });
	}
	toggleMusicMute() {
		this.hasUserGesture = true;
		this.updateSettings({ musicMuted: !this.settings.musicMuted });
	}
	toggleVoiceMute() {
		this.hasUserGesture = true;
		this.updateSettings({ voiceMuted: !this.settings.voiceMuted });
	}
};
var audioManager = new AudioManager();
// node_modules/@lucide/svelte/dist/icons/chevron-down.svelte
var __iconData$1 = {
	"name": "chevron-down",
	"size": 24,
	"node": [["path", { "d": "m6 9 6 6 6-6" }]]
};
__iconData$1.node;
function Chevron_down($$renderer, $$props) {
	let { $$slots, $$events, ...props } = $$props;
	Icon($$renderer, spread_props([props, { icon: __iconData$1 }]));
}
// node_modules/@lucide/svelte/dist/icons/fast-forward.svelte
var __iconData = {
	"name": "fast-forward",
	"size": 24,
	"node": [["path", { "d": "M12 6a2 2 0 0 1 3.414-1.414l6 6a2 2 0 0 1 0 2.828l-6 6A2 2 0 0 1 12 18z" }], ["path", { "d": "M2 6a2 2 0 0 1 3.414-1.414l6 6a2 2 0 0 1 0 2.828l-6 6A2 2 0 0 1 2 18z" }]]
};
__iconData.node;
function Fast_forward($$renderer, $$props) {
	let { $$slots, $$events, ...props } = $$props;
	Icon($$renderer, spread_props([props, { icon: __iconData }]));
}
// src/lib/features/voice/ProgressiveDialogue.svelte
function ProgressiveDialogue($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const { segments, characterId = "pip", speakerName = "Pip", autoSpeak = false, dark = true, onSpeakingChange } = $$props;
		let revealedCount = 1;
		const fullText = derived(() => segments.join(" "));
		const isAllRevealed = derived(() => revealedCount >= segments.length);
		const isThisSpeaking = derived(() => narrationService.status === "speaking" && narrationService.activeText === fullText());
		const isThisPaused = derived(() => narrationService.status === "paused" && narrationService.activeText === fullText());
		$$renderer.push(`<div class="space-y-3"><div aria-live="polite"${attr_class(`space-y-2 rounded-2xl border p-4 text-sm leading-relaxed ${dark ? "border-slate-700/80 bg-slate-900/90 text-slate-100" : "border-slate-200 bg-slate-50 text-slate-800"}`)}><!--[-->`);
		const each_array = ensure_array_like(segments.slice(0, revealedCount));
		for (let idx = 0, $$length = each_array.length; idx < $$length; idx++) {
			let line = each_array[idx];
			$$renderer.push(`<p${attr_class(`transition-opacity duration-300 motion-reduce:transition-none ${idx === 0 ? "font-semibold" : ""}`)}>`);
			if (idx === 0) $$renderer.push(`<!--[0--><span${attr_class(`mr-1 font-extrabold ${dark ? "text-cyan-300" : "text-blue-600"}`)}>${escape_html(speakerName)}:</span>`);
			else $$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]--> ${escape_html(line)}</p>`);
		}
		$$renderer.push(`<!--]--></div> `);
		$$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--> <div class="flex flex-wrap items-center gap-2"><button type="button"${attr("aria-label", isThisSpeaking() ? `Pause ${speakerName}` : isThisPaused() ? `Resume ${speakerName}` : `Play ${speakerName} narration`)}${attr_class(`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors ${dark ? "bg-white/10 text-cyan-200 hover:bg-white/20" : "bg-blue-50 text-blue-700 hover:bg-blue-100"}`)}>`);
		if (isThisSpeaking()) {
			$$renderer.push("<!--[0-->");
			Pause($$renderer, { class: "h-3 w-3" });
			$$renderer.push(`<!----> <span>Pause</span>`);
		} else if (isThisPaused()) {
			$$renderer.push("<!--[1-->");
			Play($$renderer, { class: "h-3 w-3" });
			$$renderer.push(`<!----> <span>Resume</span>`);
		} else {
			$$renderer.push("<!--[-1-->");
			Play($$renderer, { class: "h-3 w-3" });
			$$renderer.push(`<!----> <span>Hear ${escape_html(speakerName)}</span>`);
		}
		$$renderer.push(`<!--]--></button> <button type="button"${attr("aria-label", `Replay ${speakerName} dialogue`)}${attr_class(`inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium transition-colors ${dark ? "text-slate-300 hover:bg-white/10 hover:text-white" : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"}`)}>`);
		Rotate_ccw($$renderer, { class: "h-3 w-3" });
		$$renderer.push(`<!----> <span>Replay</span></button> <button type="button"${attr("aria-label", narrationService.prefs.muted ? "Unmute narration" : "Mute narration")}${attr_class(`inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium transition-colors ${dark ? "text-slate-300 hover:bg-white/10 hover:text-white" : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"}`)}>`);
		if (narrationService.prefs.muted) {
			$$renderer.push("<!--[0-->");
			Volume_x($$renderer, { class: "h-3.5 w-3.5 text-amber-400" });
			$$renderer.push(`<!----> <span>Muted</span>`);
		} else {
			$$renderer.push("<!--[-1-->");
			Volume_2($$renderer, { class: "h-3.5 w-3.5 text-cyan-400" });
			$$renderer.push(`<!----> <span>Voice On</span>`);
		}
		$$renderer.push(`<!--]--></button> `);
		if (!isAllRevealed()) {
			$$renderer.push(`<!--[0--><button type="button"${attr_class(`ml-auto inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium transition-colors ${dark ? "text-slate-400 hover:bg-white/10 hover:text-white" : "text-slate-500 hover:bg-slate-100 hover:text-slate-800"}`)}>`);
			Fast_forward($$renderer, { class: "h-3 w-3" });
			$$renderer.push(`<!----> <span>Show all</span></button>`);
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--></div></div>`);
	});
}
export { Chevron_down as n, audioManager as r, ProgressiveDialogue as t };

//# sourceMappingURL=ProgressiveDialogue.js.map