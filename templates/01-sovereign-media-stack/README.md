# Template 01: Sovereign Family Media & Travel Stack

A private, zero-egress family media suite bound strictly to your Tailscale VPN IP (`BIND_IP`), keeping adult content and kid-safe libraries completely separated.

## Included Services
- **Audiobookshelf (`:13378`):** Separate `Audiobooks`, `Podcasts`, `Kids Books`, and `Kids Podcasts` mounts — create a restricted `kids` login scoped strictly to the kids libraries.
- **Jellyfin (`:8096`):** Direct-Play HEVC/H.264 TV & movies with Trickplay scrubbing thumbnails (pair with **Findroid** on Android for 1-tap offline flight downloads).
- **Calibre-Web (`:8083`):** Visual bookshelf + OPDS feed mounted **read-only** over your Calibre library (pair with **KOReader** or **Readest**).

## Quick Start
```bash
cp .env.example .env
# Edit .env to set BIND_IP to your Tailscale IP (e.g. 100.x.y.z) and media paths
docker compose up -d
```
