# Template 04: Unified Kid-Safe Multi-World App Shell

A calm, zero-distraction multi-tab container (`index.html`) designed to bundle multiple offline HTML5 games, storybooks, phonics studios, and field kits into one PWA or Capacitor Android APK.

## Key Behaviors
- **Horizontal Scroll-Snap Tabs (`min-height: 42px`):** Never clips on narrow portrait phones.
- **Automatic Background Audio & RAF Pause:** Sends `{ type: 'HUB_VISIBILITY', visible: false }` and cancels Web Speech narration whenever a child switches tabs.
- **Bedtime Dark Mode Toggle:** Instant switch between Editorial Calm Parchment (`#FAF8F4`) and Deep Night Slate (`#0B1422`).
