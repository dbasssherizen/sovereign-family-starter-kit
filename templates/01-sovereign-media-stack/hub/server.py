#!/usr/bin/env python3
"""
Sovereign Family Hub — Zero-Dependency Local & Tailnet PWA Server
Configures all media service URLs via environment variables (zero hardcoded IPs).
"""
import http.server
import json
import mimetypes
import os
import socket
import socketserver
import urllib.parse
import urllib.request

HOST = os.environ.get("HUB_HOST", "127.0.0.1")
PORT = int(os.environ.get("HUB_PORT", "8080"))
MEDIA_HOST = os.environ.get("MEDIA_HOST", "127.0.0.1")
FAMILY_NAME = os.environ.get("FAMILY_NAME", "Sovereign Family")
HUB_DIR = os.path.dirname(os.path.abspath(__file__))
REPO_ROOT = os.path.abspath(os.path.join(HUB_DIR, "..", "..", ".."))
PACKS_DIR = os.path.join(REPO_ROOT, "templates", "06-theme-packs-studio")
QUEST_DIR = os.path.join(REPO_ROOT, "templates", "03-creature-quest-engine", "web")


def probe_http(url, timeout=1.2):
    try:
        req = urllib.request.Request(url, method="GET")
        with urllib.request.urlopen(req, timeout=timeout) as r:
            return 200 <= r.status < 400
    except Exception:
        return False


def probe_tcp(host, port, timeout=1.0):
    try:
        with socket.create_connection((host, port), timeout=timeout):
            return True
    except Exception:
        return False


class SovereignHubHandler(http.server.BaseHTTPRequestHandler):
    def log_message(self, fmt, *args):
        pass

    def _send_bytes(self, data, content_type, status=200):
        self.send_response(status)
        self.send_header("Content-Type", content_type)
        self.send_header("Content-Length", str(len(data)))
        self.send_header("Cache-Control", "no-cache")
        self.end_headers()
        self.wfile.write(data)

    def _serve_file(self, path):
        if not os.path.isfile(path):
            self._send_bytes(b"Not found", "text/plain", 404)
            return
        ctype, _ = mimetypes.guess_type(path)
        if path.endswith(".webmanifest"):
            ctype = "application/manifest+json"
        elif not ctype:
            ctype = "application/octet-stream"
        with open(path, "rb") as f:
            data = f.read()
        self._send_bytes(data, ctype, 200)

    def _serve_dir(self, prefix, root_dir, path):
        rel = path[len(prefix):] or "index.html"
        if rel.endswith("/"):
            rel += "index.html"
        full = os.path.realpath(os.path.join(root_dir, rel))
        root_real = os.path.realpath(root_dir)
        if not full.startswith(root_real):
            self._send_bytes(b"Forbidden", "text/plain", 403)
            return
        self._serve_file(full)

    def do_GET(self):
        parsed = urllib.parse.urlparse(self.path)
        path = urllib.parse.unquote(parsed.path)

        if path == "/api/config":
            payload = {
                "familyName": FAMILY_NAME,
                "mediaHost": MEDIA_HOST,
                "services": {
                    "audiobookshelf": f"http://{MEDIA_HOST}:13378",
                    "jellyfin": f"http://{MEDIA_HOST}:8096",
                    "calibre_web": f"http://{MEDIA_HOST}:8083",
                    "syncthing": f"http://{MEDIA_HOST}:8384",
                },
            }
            self._send_bytes(json.dumps(payload).encode(), "application/json")
            return

        if path == "/api/health":
            payload = {
                "audiobookshelf": probe_http(f"http://{MEDIA_HOST}:13378/ping"),
                "jellyfin": probe_http(f"http://{MEDIA_HOST}:8096/health"),
                "calibre_web": probe_http(f"http://{MEDIA_HOST}:8083/login"),
                "syncthing": probe_http(f"http://{MEDIA_HOST}:8384/"),
                "syncplay": probe_tcp(MEDIA_HOST, 8999),
            }
            self._send_bytes(json.dumps(payload).encode(), "application/json")
            return

        if path in ("/", "/index.html"):
            self._serve_file(os.path.join(HUB_DIR, "index.html"))
            return
        if path == "/manifest.webmanifest":
            self._serve_file(os.path.join(HUB_DIR, "manifest.webmanifest"))
            return
        if path == "/packs":
            self.send_response(302)
            self.send_header("Location", "/packs/")
            self.end_headers()
            return
        if path.startswith("/packs/"):
            self._serve_dir("/packs/", PACKS_DIR, path)
            return
        if path == "/quest":
            self.send_response(302)
            self.send_header("Location", "/quest/")
            self.end_headers()
            return
        if path.startswith("/quest/"):
            self._serve_dir("/quest/", QUEST_DIR, path)
            return

        self._send_bytes(b"Not found", "text/plain", 404)


class ThreadingServer(socketserver.ThreadingMixIn, http.server.HTTPServer):
    daemon_threads = True
    allow_reuse_address = True


if __name__ == "__main__":
    srv = ThreadingServer((HOST, PORT), SovereignHubHandler)
    print(f"Sovereign Family Hub listening on http://{HOST}:{PORT} (MEDIA_HOST={MEDIA_HOST})", flush=True)
    srv.serve_forever()
