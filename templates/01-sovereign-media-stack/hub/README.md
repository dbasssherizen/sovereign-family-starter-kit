# Sovereign Family Hub PWA (Generic Template)

Zero-dependency Python 3 server + installable PWA launcher that unites your self-hosted media services (`Audiobookshelf`, `Jellyfin`, `Calibre-Web`, `Syncthing`) with the **12 Illustrated Theme Packs Studio**, **Cosmic Explorers**, and **Wild Explorers**.

## Quick Start
```bash
FAMILY_NAME="Your Family" MEDIA_HOST=127.0.0.1 python3 server.py
```
Then open `http://127.0.0.1:8080/` (or expose privately to your devices via `tailscale serve --bg --https=8443 http://127.0.0.1:8080`).
