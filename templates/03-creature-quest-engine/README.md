# Template 03: Creature Quest JSON-Driven Educational Game Engine

A 120Hz-interpolated HTML5 Canvas 2D action-platformer & physics-puzzle engine driven entirely by `brand_config.json` and `content_packs.json`.

- **Live Demo:** https://wild-explorers-quest.web.app
- **Features:** 3 Seasons (8 Biomes), 8 Real-Science Creature Power Discs, 3-Star Explorer Passport, Spoken Audio Narration, 1P Tag-Team & 2P Local Co-Op, Touch / Keyboard / Bluetooth Gamepad support, and in-browser **Customize Explorer Names**.

## Spin Out a New Theme in 10 Minutes
1. Edit `web/brand_config.json` (`gameTitle`, `teamName`, `hero1Name`, `hero2Name`, `allowNameCustomization`).
2. Edit or append missions in `web/content_packs.json` (e.g., *Solar System Explorers*, *Great Lakes Naturalists*, or *Phonics Bridge Builders*).
3. Serve `web/` from any static host (`python3 -m http.server 8000` or Firebase Hosting / GitHub Pages).
