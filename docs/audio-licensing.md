# Tech Playground Audio Assets & Licensing

## Original Procedural Audio Identity
All background music themes and sound effects currently shipped in Tech Playground are **100% original procedural compositions** synthesised in real time using the browser's built-in **Web Audio API** (`src/lib/features/audio/audio-manager.svelte.ts` and `src/lib/features/audio/soundtrack-themes.ts`).

### Included Original Works
- **The Nexus Theme (`nexus`)** - Central Tech Playground sci-fi anime adventure motif.
- **Pixel Quest (`arcade-quest`)** - Original bouncy retro-arcade platformer groove (inspired by classic 8-bit/16-bit adventures without copying any copyrighted Nintendo/Super Mario melodies or assets).
- **Adventure Pathways (`adventure-map`)** - Calm world-map exploration theme.
- **Programming Workshop (`programming`)** - Playful electronic logic groove.
- **AI Neural Laboratory (`ai-lab`)** - Atmospheric Lydian sci-fi synth pulse.
- **Data Discovery Observatory (`data-observatory`)** - Crystalline analytics pulse.
- **Cyber Defence Command (`cyber-command`)** - Midnight-navy strategic pulse.
- **Creator's Headquarters (`creator-hq`)** - Warm studio theme for projects, avatar, and progress.
- **Challenge Arena (`challenge`)** - High-energy rhythmic variation for boss and challenge moments.
- **Original Sound Effects Suite** - UI clicks, scene transitions, hints, code/pipeline execution, correct/encouraging incorrect tones, XP chimes, territory discovery, mission completion, and achievement fanfares.

### Licence & Attribution
- **Author:** Tech Playground Engineering & Audio Design
- **Licence:** First-party project code (commercial and educational use permitted with zero third-party copyright restrictions or external attribution requirements).
- **Bundle Footprint:** Zero external audio files loaded on initial page load; audio synthesis initializes lazily on the learner's first interaction.

## Policy for Future Pre-Recorded Audio Assets
If pre-recorded `.opus`, `.ogg`, or `.mp3` music or voice clips are added in future milestones:
1. Only use original commissions, CC0 / Public Domain works, or assets with explicitly verified commercial licences.
2. Document every file's source URL, creator, licence type, and attribution text in this file before merging.
3. Lazy-load audio files per environment route so the homepage bundle remains lightweight.
