import { p as snapshot } from "./server.js";
import { t as safeStorage } from "./storage.js";
import { n as narrationService } from "./narration.svelte.js";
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
	"arcade-quest": {
		id: "arcade-quest",
		title: "Pixel Quest (Retro Arcade)",
		subtitle: "Original bouncy platformer adventure groove",
		stepMs: 225,
		cutoffHz: 1450,
		melodyWave: "square",
		padChord: [
			130.81,
			164.81,
			196
		],
		bassNotes: [
			130.81,
			null,
			196,
			null,
			110,
			null,
			164.81,
			null,
			174.61,
			null,
			220,
			null,
			196,
			null,
			246.94,
			null
		],
		melodyNotes: [
			523.25,
			659.25,
			null,
			783.99,
			659.25,
			null,
			587.33,
			659.25,
			698.46,
			880,
			null,
			783.99,
			659.25,
			587.33,
			523.25,
			null
		],
		sparkleNotes: [
			1046.5,
			null,
			1318.51,
			null,
			null,
			1046.5,
			null,
			null,
			1396.91,
			null,
			1567.98,
			null,
			1318.51,
			null,
			1046.5,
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
				this.playTone(ctx, 380, 0, .065, level * .45, "square", 680, 1800);
				break;
			case "transition":
				this.playTone(ctx, 440, 0, .08, level * .5, "triangle", 659.25, 1600);
				break;
			case "hint":
				this.playTone(ctx, 523.25, 0, .08, level * .6, "square", void 0, 1600);
				this.playTone(ctx, 783.99, .07, .14, level * .65, "triangle");
				break;
			case "run":
				this.playTone(ctx, 392, 0, .06, level * .52, "square", void 0, 1500);
				this.playTone(ctx, 523.25, .055, .09, level * .58, "square", void 0, 1600);
				break;
			case "correct":
				this.playTone(ctx, 523.25, 0, .07, level * .65, "square", void 0, 1700);
				this.playTone(ctx, 659.25, .065, .07, level * .68, "square", void 0, 1700);
				this.playTone(ctx, 783.99, .13, .15, level * .72, "triangle");
				break;
			case "incorrect":
				this.playTone(ctx, 280, 0, .11, level * .5, "triangle", 210, 900);
				break;
			case "xp":
				this.playTone(ctx, 987.77, 0, .075, level * .62, "square", void 0, 2200);
				this.playTone(ctx, 1318.51, .07, .22, level * .68, "square", void 0, 2200);
				break;
			case "pip_hello":
			case "character_react":
				this.playTone(ctx, 659.25, 0, .065, level * .55, "triangle", 880);
				this.playTone(ctx, 1046.5, .065, .12, level * .6, "sine");
				break;
			case "territory_unlock":
			case "bridge_complete":
				this.playTone(ctx, 523.25, 0, .08, level * .62, "square", void 0, 1700);
				this.playTone(ctx, 659.25, .075, .08, level * .66, "square", void 0, 1700);
				this.playTone(ctx, 783.99, .15, .08, level * .7, "square", void 0, 1800);
				this.playTone(ctx, 1046.5, .225, .22, level * .76, "triangle");
				break;
			case "build_complete":
			case "mission_complete":
				this.playTone(ctx, 523.25, 0, .08, level * .65, "square", void 0, 1800);
				this.playTone(ctx, 659.25, .075, .08, level * .68, "square", void 0, 1800);
				this.playTone(ctx, 783.99, .15, .08, level * .72, "square", void 0, 1800);
				this.playTone(ctx, 1046.5, .23, .26, level * .8, "triangle");
				break;
			case "celebrate":
			case "level_up":
				this.playTone(ctx, 523.25, 0, .08, level * .68, "square", void 0, 1900);
				this.playTone(ctx, 659.25, .08, .08, level * .7, "square", void 0, 1900);
				this.playTone(ctx, 783.99, .16, .08, level * .74, "square", void 0, 1900);
				this.playTone(ctx, 1046.5, .24, .12, level * .78, "square", void 0, 2e3);
				this.playTone(ctx, 783.99, .36, .08, level * .72, "square", void 0, 1900);
				this.playTone(ctx, 1046.5, .44, .32, level * .85, "triangle");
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
export { audioManager as t };

//# sourceMappingURL=audio-manager.svelte.js.map