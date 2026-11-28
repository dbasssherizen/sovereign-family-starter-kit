# Sovereign Family Starter Kit — Multi-Audience Guide

> **One suite, four lenses:** Whether you're a 6-year-old explorer, a parent or teacher who hates wrestling with settings, a weekend self-hoster, or a senior systems architect, this guide explains what we built and how to use it at your exact comfort level.

---

## 1. For Kids & Grandparents *(Plain-English Story — Zero Jargon)*

Imagine having a **giant wooden family bookshelf, a cozy movie theater, a science-adventure backpack, and a custom video game arcade** that all fit inside your home's own magic suitcase — and travel with you on airplanes without ever needing Wi-Fi!

- **No commercials, no strangers, no pop-ups:** Just like a private library room in your house, only your family has the key.
- **Kids' Corner stays Kids' Corner:** When you open the kids' tablet, you only see kids' picture books, science podcasts, and your own wildlife adventure game — never grown-up movies or news.
- **Play & Explore Together:** In **Wild Explorers: Creature Power!** (live at https://wild-explorers-quest.web.app), two explorers team up to climb vines, swim through lagoons, fly over canyons, and rescue baby animals using real animal superpowers — and you can even type in your own names!

**Why it matters:** Every book, bedtime story, podcast, and game belongs to your family forever, works on flights and road trips, and keeps screen time calm, creative, and safe.

---

## 2. For Non-Technical Parents & Progressive Educators *(Parker / Parent Pod Lens)*

Think of modern family media like renting a storage locker across town where the landlord keeps rearranging your shelves, showing ads to your kids, and locking the door whenever you lose cell signal.

The **Sovereign Family Starter Kit** replaces that with **your own private family library and learning studio**:

| What You Want to Do | What You Use | How It Feels |
| :--- | :--- | :--- |
| **Bedtime podcasts & kids' books (Zero adult mix-in)** | **Audiobookshelf** (`kids` profile) | Age-tiered shelves (PreK–K picture books vs. Grade 3+ chapter books) + built-in bedtime Sleep Timer + 1-tap offline download for flights. |
| **Hands-on screen-free travel & classroom science** | **Template 02: Progressive Field Kit** | Printable Field Notebook, cut-out Creature Power Discs for backyard play, and tabletop physics/nature observation challenges. |
| **Calm, ad-free educational play** | **Template 03: Wild Explorers** (https://wild-explorers-quest.web.app) | Real-world biology facts read aloud for pre-readers, 2-player cooperative play, 3-Star Explorer Passport, and customizable kid names. |
| **One distraction-free tablet app** | **Template 04: Kids Sanctuary Shell** | Combines games, stories, and field guides into one calm offline window with a bedtime dark-mode switch and Android App Pinning. |

**Why it matters:** It honors progressive, child-centered learning ("everything to help and nothing to hinder") while eliminating algorithmic feeds, subscription churn, and privacy anxiety.

---

## 3. For Tech-Savvy Hobbyists & Self-Hosters

You already know the pain of self-hosting media across a family fleet: juggling ports, transcoding bottlenecks on laptops, legacy `.mobi` ebooks breaking web readers, and Android Doze killing background sync. This kit packages the exact battle-tested defaults that actually work on travel Wi-Fi and 5G:

- **Zero-Exposure Tailscale Perimeter (`Template 01`):** Bind every container (`Audiobookshelf :13378`, `Jellyfin :8096`, `Calibre-Web :8083`) strictly to your Tailscale IP (`BIND_IP=100.x.y.z`) instead of `0.0.0.0`. Pair with `tailscale serve` for trusted HTTPS MagicDNS and `caffeinate -s` on macOS hosts so AC power stays awake while battery sleeps normally.
- **Direct Play Over Transcoding (`Template 05`):** Run `audit_media_formats.py --probe-videos` to verify HEVC/H.264 8-bit + AAC + SRT streams, then use native clients (**Findroid / Streamyfin** on Android, **Jellyfin Media Player / IINA** on macOS, **KOReader / Readest** over Calibre OPDS) so your host CPU stays near 0% and offline downloads work cleanly.
- **Offline Travel Queue:** Pair **Syncthing-Fork** (with Android Battery Optimization set to *Unrestricted*) with an `Offline_Queue` folder + a private self-hosted **Syncplay** server for millisecond-synced local watch parties on flights.
- **Legacy Archive Modernization (`Template 05`):** Non-destructively convert `.mobi`/`.prc`/`.azw` libraries into `.epub` companions so 100% of your Calibre catalog works in Calibre-Web, Readest, and Apple Books.

**Why it matters:** You get a quiet, resilient, zero-subscription home & travel media cloud in under an hour without fighting TLS certs, port forwarding, or browser transcoding bugs.

---

## 4. For Software Engineers & System Architects

The starter kit is structured as a **zero-dependency, privacy-by-construction monorepo** enforcing strict separation between **Tier-3 Private Local/Tailnet Surfaces ($P(\text{Egress}) = 0.00$)** and **Sanitized Public Static Templates**:

- **Zero-Egress Network Topology (`Template 01`):**
  - Loopback-bound lightweight Python `ThreadingHTTPServer` (`127.0.0.1:8080`) fronted by Tailscale TCP/HTTPS Serve (`:8080` raw TCP bypasses Android Chrome DoH/Secure-DNS NXDOMAIN on `.ts.net`; `:8443` provides trusted Let's Encrypt TLS for PWA installability).
  - Read-only container volume mounts (`:ro`) over `~/Calibre Library`, `~/Media/KidsBooks`, and `~/Media/KidsPodcasts` prevent SQLite lock contention across `calibre-server`, `calibredb`, and `calibre-web`.
  - APFS zero-copy clones (`cp -cR`) decouple canonical archival storage from service-specific folder schemas (e.g., per-book foldering for Audiobookshelf) at zero marginal disk cost.
- **Data-Driven 120Hz Game Engine (`Template 03`):**
  - **Physics / Render Decoupling:** Locked 60Hz fixed-timestep accumulator (`STEP_MS = 1000 / 60`) with sub-frame linear interpolation (`lerp(prev, curr, alpha)`) eliminates 2× speed and micro-judder on 120Hz mobile displays. Includes progressive acceleration/deceleration curves, variable jump cut, 40% apex hang-time, coyote time, and jump buffering.
  - **Runtime Config Separation:** Decouples branding (`brand_config.json`) and seasonal level manifests (`content_packs.json`) from engine logic — enabling multi-tenant static deployments (private family build with `/api/progress` Tailnet sync vs. sanitized public template with client-side name customization) from a single HTML5 Canvas bundle.
- **Lifecycle-Safe Multi-World Container (`Template 04`):**
  - Single-page iframe shell with `postMessage({ type: 'HUB_VISIBILITY' })` lifecycle hooks to pause `requestAnimationFrame` loops and cancel `window.speechSynthesis` on tab switch, preserving mobile battery and audio hygiene.

**Why it matters:** It demonstrates how modern local-first web standards (PWA, Canvas 2D, Web Audio, Web Speech, Tailscale WireGuard, APFS clones, and declarative JSON packs) can deliver console-smooth, family-safe software with zero SaaS backend overhead.
