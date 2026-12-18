#!/usr/bin/env python3
"""
sovereign-family-starter-kit/templates/07-family-life-concierge/server.py
================================================================================
MIT License · Zero External Dependencies · Python 3 Standard Library Only
100% Local-First Offline Family Life Concierge (127.0.0.1:5080, P(Egress)=0.00)

Helps any household anywhere in the world:
  1. Quiet noisy school/parent group chats into real dates, playdates & .ics holds
  2. Beat 9:00 AM camp & swim-lesson sellouts with a 4-Pillar Copy Sheet + 8:45 AM alarm
  3. Draft warm playdate & carpool notes in 3 gentle lengths (zero unsupervised sending)
  4. Keep a printable 1-page Babysitter / Caregiver Handoff Card & offline Anti-Scam Checker
================================================================================
"""

from __future__ import annotations

import argparse
import base64
import datetime as dt
import hashlib
import io
import json
import mimetypes
import posixpath
import re
import sqlite3
import urllib.parse
import zipfile
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from typing import Any, Dict, List, Optional, Tuple

HERE = Path(__file__).resolve().parent
WEB_DIR = (HERE / "web").resolve()
SAMPLE_FILE = HERE / "sample_activities.json"

WA_LINE_RE = re.compile(
    r"^\[?(\d{1,2}/\d{1,2}/\d{2,4},?\s+\d{1,2}:\d{2}(?::\d{2})?\s*(?:AM|PM|am|pm)?)\]?\s*(?:-\s*)?([^:\n]{1,48}):\s*(.+)$"
)
PHONE_RE = re.compile(r"\b(?:\+?1[-.\s]?)?(?:\(?\d{3}\)?[-.\s]?)\d{3}[-.\s]?\d{4}\b")
EMAIL_RE = re.compile(r"\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b")
URL_RE = re.compile(r"https?://[^\s<>\"')]+", re.I)

NOISE_ONLY_RE = re.compile(
    r"^(?:thanks!?|thank you!?|thx!?|ty!?|ok(?:ay)?!?|sounds good!?|so cute!?|adorable!?|"
    r"happy birthday!?|congrats!?|awesome!?|great!?|lol|haha|yes!?|no!?|will do!?|"
    r"see you(?: there| soon)?!?|love (?:it|this)!?|count us in!?|<media omitted>|"
    r"image omitted|sticker omitted|this message was deleted|\W)+$",
    re.I,
)

ACTION_RE = re.compile(
    r"\b(dismissal|early dismissal|half day|no school|pickup|pick up|drop ?off|carpool|ride|"
    r"deadline|due|sign|waiver|permission|form|camp|register|registration|sell ?out|waitlist|"
    r"opens? at|am|pm|noon|soccer|swim|practice|game|rehearsal|concert|picture day|field trip|"
    r"pack|bring|snack|cleats|uniform|sneakers|conference|rsvp)\b",
    re.I,
)

PLAYDATE_RE = re.compile(
    r"\b(playdate|play date|playground|park|birthday|party|meetup|meet ?up|coffee|gathering|hangout)\b",
    re.I,
)

TIME_HINT_RE = re.compile(
    r"\b(today|tomorrow|monday|tuesday|wednesday|thursday|friday|saturday|sunday|"
    r"mon|tue|wed|thu|fri|sat|sun|jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec|"
    r"\d{1,2}(?::\d{2})?\s*(?:am|pm)|noon)\b",
    re.I,
)

SCAM_RULES: Tuple[Tuple[str, str], ...] = (
    (r"\b(account (?:will be |is )?suspended|locked|terminated|deactivated)\b", "Threatens sudden account suspension to rush a click"),
    (r"\b(act now|immediately|within 24 hours|final notice|urgent action required)\b", "Uses artificial countdown pressure"),
    (r"\b(gift card|apple card|steam card|wire transfer|crypto wallet)\b", "Requests untraceable payment such as gift cards or wire transfers"),
    (r"\b(usps|fedex|ups|dhl).{0,50}(incomplete address|customs fee|redelivery|warehouse|package on hold)\b", "Matches a widespread fake package-delivery text scam"),
    (r"\b(unpaid toll|ez-?pass|i-?pass|fastrak|sunpass).{0,50}(fee|fine|suspend|license)\b", "Matches the widespread fake highway-toll text scam"),
    (r"\b(one-?time (?:code|passcode)|6-?digit code|send me the code|confirm your identity number)\b", "Asks for a secret one-time login code or private ID number"),
    (r"\b(grandma|grandpa|mom|dad).{0,40}(new number|lost my phone|need money|bail|emergency cash)\b", "Matches the 'lost phone / emergency cash' family impersonation scam"),
)
SUSPICIOUS_TLD_RE = re.compile(r"https?://[^/\s]+\.(?:top|xyz|click|gq|tk|ml|cf|buzz|loan|icu|shop|vip)(?:/|$|\?)", re.I)
SHORTENER_RE = re.compile(r"https?://(?:bit\.ly|tinyurl\.com|t\.co|rb\.gy|cutt\.ly|shorturl\.at)/", re.I)
RAW_IP_RE = re.compile(r"https?://\d{1,3}(?:\.\d{1,3}){3}(?::\d+)?(?:/|$)", re.I)


def redact_contacts(text: str) -> str:
    return EMAIL_RE.sub("[email hidden]", PHONE_RE.sub("[phone hidden]", str(text or "")))


def extract_export_text(*, filename: str = "", b64_payload: str = "") -> str:
    """Safely extracts chat text from a WhatsApp Export Chat .txt or .zip file in memory."""
    clean_b64 = str(b64_payload or "").strip()
    if not clean_b64:
        return ""
    if "," in clean_b64 and clean_b64.lower().startswith("data:"):
        clean_b64 = clean_b64.split(",", 1)[1]
    if len(clean_b64) > 7 * 1024 * 1024:
        raise ValueError("Uploaded file exceeds the 5 MB safety limit. Export 'Without Media'.")
    raw = base64.b64decode(clean_b64, validate=False)
    if len(raw) > 5 * 1024 * 1024:
        raise ValueError("Uploaded file exceeds the 5 MB safety limit. Export 'Without Media'.")
    low = str(filename or "").strip().lower()
    if low.endswith(".zip") or raw[:4] == b"PK\x03\x04":
        chunks: List[str] = []
        total = 0
        try:
            with zipfile.ZipFile(io.BytesIO(raw), "r") as zf:
                infos = [
                    i for i in zf.infolist()
                    if not i.is_dir() and Path(i.filename).name.lower().endswith(".txt")
                    and not Path(i.filename).name.startswith("._") and "__MACOSX" not in i.filename
                ]
                infos.sort(key=lambda i: (0 if Path(i.filename).name.lower() == "_chat.txt" else 1, i.filename))
                for info in infos[:5]:
                    if info.file_size > 4 * 1024 * 1024:
                        raise ValueError("Text inside .zip exceeds 4 MB safety limit.")
                    chunk = zf.read(info.filename)[: (4 * 1024 * 1024) - total]
                    total += len(chunk)
                    txt = chunk.decode("utf-8", errors="replace").lstrip("\ufeff")
                    if txt.strip():
                        chunks.append(txt)
                    if total >= 4 * 1024 * 1024:
                        break
        except zipfile.BadZipFile as exc:
            raise ValueError("Uploaded .zip file is not a valid chat export.") from exc
        if not chunks:
            raise ValueError("No chat .txt file found inside that .zip archive.")
        return "\n".join(chunks)
    if low and not low.endswith(".txt"):
        raise ValueError("Please upload a .txt or .zip chat export.")
    return raw[: 4 * 1024 * 1024].decode("utf-8", errors="replace").lstrip("\ufeff")


def build_ics(title: str, date_iso: str = "", start_hm: str = "08:45", duration_min: int = 25, description: str = "") -> str:
    clean_title = re.sub(r"[\r\n]+", " ", str(title or "Family Reminder")).strip()[:120]
    clean_desc = re.sub(r"[\r\n]+", " ", str(description or "")).strip()[:280]
    if re.match(r"^\d{4}-\d{2}-\d{2}$", str(date_iso or "").strip()):
        y, m, d = [int(x) for x in date_iso.strip().split("-")]
    else:
        nxt = dt.date.today() + dt.timedelta(days=1)
        y, m, d = nxt.year, nxt.month, nxt.day
    parts = str(start_hm or "08:45").split(":")
    hh = int(parts[0]) if parts and parts[0].isdigit() else 8
    mm = int(parts[1]) if len(parts) > 1 and parts[1].isdigit() else 45
    start_dt = dt.datetime(y, m, d, max(0, min(23, hh)), max(0, min(59, mm)))
    end_dt = start_dt + dt.timedelta(minutes=max(10, int(duration_min)))
    uid = hashlib.sha256(f"{clean_title}|{start_dt.isoformat()}".encode("utf-8")).hexdigest()[:16] + "@family-concierge.local"
    stamp = dt.datetime.now(dt.timezone.utc).strftime("%Y%m%dT%H%M%SZ")
    return (
        "BEGIN:VCALENDAR\r\nVERSION:2.0\r\n"
        "PRODID:-//Sovereign Family Starter Kit//Family Life Concierge//EN\r\n"
        "BEGIN:VEVENT\r\n"
        f"UID:{uid}\r\nDTSTAMP:{stamp}\r\n"
        f"DTSTART:{start_dt.strftime('%Y%m%dT%H%M%S')}\r\n"
        f"DTEND:{end_dt.strftime('%Y%m%dT%H%M%S')}\r\n"
        f"SUMMARY:{clean_title}\r\nDESCRIPTION:{clean_desc}\r\n"
        "END:VEVENT\r\nEND:VCALENDAR\r\n"
    )


def sieve_group_chat(raw_text: str) -> Dict[str, Any]:
    must_act: List[Dict[str, Any]] = []
    playdates: List[Dict[str, Any]] = []
    silenced: List[str] = []
    lines = [ln.strip() for ln in str(raw_text or "").splitlines() if ln.strip()]

    for idx, line in enumerate(lines[:500]):
        m = WA_LINE_RE.match(line)
        sender, body = (m.group(2).strip(), m.group(3).strip()) if m else ("Parent", line)
        clean = redact_contacts(body)
        if not clean or NOISE_ONLY_RE.match(clean):
            silenced.append(clean[:120])
            continue
        when_m = TIME_HINT_RE.search(clean)
        when_txt = when_m.group(0) if when_m else "Check date"
        if PLAYDATE_RE.search(clean) and not re.search(r"\b(dismissal|deadline|waiver|permission|camp opens)\b", clean, re.I):
            title = f"Playdate / Gathering ({when_txt})"
            playdates.append(
                {
                    "id": f"pd_{idx}",
                    "title": title,
                    "when": when_txt,
                    "sender": sender[:40],
                    "summary": clean[:240],
                    "ics_content": build_ics(title, description=clean[:200]),
                }
            )
        elif ACTION_RE.search(clean) and (when_m or len(clean) >= 22):
            title = "School / Activity Action Item"
            if re.search(r"dismissal|half day|no school", clean, re.I):
                title = "School Schedule / Dismissal Change"
            elif re.search(r"camp|register|registration|waitlist", clean, re.I):
                title = "Camp / Activity Registration"
            elif re.search(r"carpool|pickup|drop ?off", clean, re.I):
                title = "Carpool / Pickup Coordination"
            must_act.append(
                {
                    "id": f"act_{idx}",
                    "title": title,
                    "when": when_txt,
                    "sender": sender[:40],
                    "summary": clean[:240],
                    "suggested_reply": f"Thanks for the heads-up on {title} — we put it on our family calendar!",
                    "ics_content": build_ics(title, description=clean[:200]),
                }
            )
        else:
            silenced.append(clean[:120])

    silenced_n = len(silenced)
    noise_pct = round((silenced_n / max(1, len(lines))) * 100) if lines else 0
    return {
        "ok": True,
        "headline": f"Found {len(must_act)} must-act item(s) and {len(playdates)} playdate note(s) — quietly set aside {silenced_n} chatter message(s).",
        "must_act": must_act[:12],
        "playdates": playdates[:12],
        "silenced_count": silenced_n,
        "noise_reduction_pct": noise_pct,
        "silenced_preview": silenced[:8],
        "egress_probability": 0.0,
    }


def draft_playdate_notes(title: str, when_text: str, location: str, notes: str = "") -> Dict[str, Any]:
    t = str(title or "").strip()[:120]
    if not t:
        raise ValueError("Please add a short playdate or carpool title.")
    w = str(when_text or "this weekend").strip()[:80]
    loc = str(location or "the neighborhood park").strip()[:100]
    n = str(notes or "").strip()[:240]
    return {
        "ok": True,
        "title": t,
        "when": w,
        "location": loc,
        "drafts": {
            "sms_short": f"Hi! Thinking of {t} at {loc} ({w}). Would love to see you there if your crew is free!",
            "whatsapp_pod": f"Hi friends! Putting together {t} at {loc} ({w}). {(n + ' ') if n else ''}Super relaxed — drop in whenever works, and reply if anyone wants to coordinate snacks or a quick carpool!",
            "email_full": (
                f"Subject: {t} ({w})\n\nHi everyone,\n\n"
                f"We would love to get the kids together for {t} at {loc} ({w}). "
                f"{n or 'No need to bring anything fancy — just come as you are for easy play time.'}\n\n"
                "Let us know if carpooling or timing tweaks would help your week!\n\nWarmly,\nOur Family"
            ),
        },
        "ics_content": build_ics(t, description=f"{loc} — {n}"),
        "egress_probability": 0.0,
    }


def check_scam_offline(message_text: str) -> Dict[str, Any]:
    clean = str(message_text or "").strip()[:3000]
    if not clean:
        raise ValueError("Paste a message or link to check.")
    reasons: List[str] = []
    score = 0
    for pat, msg in SCAM_RULES:
        if re.search(pat, clean, re.I):
            reasons.append(msg)
            score += 3
    for u in URL_RE.findall(clean):
        if RAW_IP_RE.search(u):
            reasons.append("Link points to a raw numeric IP address instead of a real website")
            score += 4
        if SUSPICIOUS_TLD_RE.search(u):
            reasons.append("Link uses a low-trust domain commonly seen in phishing texts")
            score += 3
        if SHORTENER_RE.search(u):
            reasons.append("Link hides its real destination behind a URL shortener")
            score += 2
    uniq = list(dict.fromkeys(reasons))
    if score >= 5:
        verdict = "HIGH_SCAM_RISK"
        headline = "Strong scam warning signs — safely ignore or delete"
        guidance = "Do not tap any links or reply. Verify directly using the official number on the back of your card or real website."
    elif score >= 2:
        verdict = "PAUSE_AND_VERIFY"
        headline = "Pause and double-check before tapping"
        guidance = "Open the real website or app yourself instead of using the link in this message."
    else:
        verdict = "SAFE_LOOKING"
        headline = "No common scam red flags spotted"
        guidance = "This looks ordinary, though it is always wise to verify any unexpected request for money or personal info by phone."
    return {
        "ok": True,
        "verdict": verdict,
        "risk_score": min(10, score),
        "headline": headline,
        "guidance": guidance,
        "reasons": uniq,
        "egress_probability": 0.0,
    }


class OpenFamilyConciergeStore:
    """Zero-dependency local SQLite WAL store for watches, registration packet, and babysitter handoff."""

    def __init__(self, db_path: Path) -> None:
        self.db_path = db_path
        self.db_path.parent.mkdir(parents=True, exist_ok=True)
        self._init_db()

    def _connect(self) -> sqlite3.Connection:
        con = sqlite3.connect(str(self.db_path), timeout=5.0)
        con.row_factory = sqlite3.Row
        con.execute("PRAGMA journal_mode=WAL;")
        return con

    def _init_db(self) -> None:
        with self._connect() as con:
            con.executescript(
                """
                CREATE TABLE IF NOT EXISTS watches (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    name TEXT NOT NULL,
                    target_date TEXT DEFAULT '',
                    notes TEXT DEFAULT '',
                    created_at TEXT NOT NULL
                );
                CREATE TABLE IF NOT EXISTS kv_cards (
                    key TEXT PRIMARY KEY,
                    value_json TEXT NOT NULL,
                    updated_at TEXT NOT NULL
                );
                """
            )

    def list_activities(self, query: str = "", kind: str = "") -> List[Dict[str, Any]]:
        raw = json.loads(SAMPLE_FILE.read_text(encoding="utf-8")) if SAMPLE_FILE.is_file() else {"items": []}
        items = list(raw.get("items") or [])
        q = str(query or "").strip().lower()
        k = str(kind or "").strip().lower()
        out = []
        for it in items:
            if k and str(it.get("kind") or "").lower() != k:
                continue
            blob = " ".join(str(it.get(f) or "") for f in ("name", "neighborhood", "why_great", "age_band", "kind")).lower()
            if q and q not in blob:
                continue
            out.append(it)
        return out

    def list_watches(self) -> List[Dict[str, Any]]:
        with self._connect() as con:
            rows = con.execute("SELECT id, name, target_date, notes, created_at FROM watches ORDER BY id DESC LIMIT 20").fetchall()
        return [dict(r) for r in rows]

    def add_watch(self, name: str, target_date: str = "", notes: str = "") -> Dict[str, Any]:
        clean = str(name or "").strip()[:140]
        if not clean:
            raise ValueError("Please enter an activity or camp name to watch.")
        now = dt.datetime.now(dt.timezone.utc).isoformat()
        with self._connect() as con:
            cur = con.execute(
                "INSERT INTO watches (name, target_date, notes, created_at) VALUES (?, ?, ?, ?)",
                (clean, str(target_date or "").strip()[:32], str(notes or "").strip()[:240], now),
            )
            wid = cur.lastrowid
        return {
            "ok": True,
            "watch": {"id": wid, "name": clean, "target_date": target_date, "notes": notes, "created_at": now},
            "alarm_ics": build_ics(
                f"8:45 AM Registration Prep: {clean}",
                date_iso=target_date,
                start_hm="08:45",
                duration_min=20,
                description=f"Open your 4-Pillar Copy Sheet before 9:00 AM registration opens for {clean}.",
            ),
            "egress_probability": 0.0,
        }

    def get_card(self, key: str, default: Dict[str, Any]) -> Dict[str, Any]:
        with self._connect() as con:
            row = con.execute("SELECT value_json FROM kv_cards WHERE key = ?", (key,)).fetchone()
        if row:
            try:
                return json.loads(row["value_json"])
            except Exception:
                pass
        return dict(default)

    def save_card(self, key: str, data: Dict[str, Any]) -> Dict[str, Any]:
        now = dt.datetime.now(dt.timezone.utc).isoformat()
        with self._connect() as con:
            con.execute(
                "INSERT INTO kv_cards (key, value_json, updated_at) VALUES (?, ?, ?) "
                "ON CONFLICT(key) DO UPDATE SET value_json=excluded.value_json, updated_at=excluded.updated_at",
                (key, json.dumps(data), now),
            )
        return {"ok": True, "key": key, "data": data, "updated_at": now, "egress_probability": 0.0}


DEFAULT_PACKET: Dict[str, Any] = {
    "parents": "Parent 1 & Parent 2 — Phone / Email (stored only on this device)",
    "children": "Child Name (Age / Grade / T-Shirt Size)",
    "medical_allergy": "Allergies, EpiPen/Inhaler location, or 'None'",
    "authorized_pickup": "Trusted Neighbor / Grandparent Name & Phone",
}

DEFAULT_SITTER_CARD: Dict[str, Any] = {
    "home_address": "123 Maple Street (Nearest Cross Street)",
    "parent_contacts": "Parent 1: (555) 010-1001 · Parent 2: (555) 010-1002",
    "bedtime_rhythm": "7:30 PM pajamas & brush teeth · 2 storybooks · nightlight on dim",
    "allergies_and_meds": "None (or list exact care instructions clearly here)",
    "emergency_steps": "1. Stay calm and stay with the kids. 2. Call local emergency services if needed. 3. Call both parents and our nearby backup contact.",
}


def build_handler(store: OpenFamilyConciergeStore):
    class Handler(BaseHTTPRequestHandler):
        def log_message(self, fmt: str, *args: Any) -> None:
            return

        def _send_json(self, obj: Dict[str, Any], status: int = 200) -> None:
            raw = json.dumps(obj).encode("utf-8")
            self.send_response(status)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.send_header("Content-Length", str(len(raw)))
            self.end_headers()
            self.wfile.write(raw)

        def do_GET(self) -> None:
            parsed = urllib.parse.urlparse(self.path)
            path = parsed.path
            qs = urllib.parse.parse_qs(parsed.query)

            if path == "/api/health":
                self._send_json(
                    {
                        "ok": True,
                        "service": "open-family-life-concierge",
                        "license": "MIT",
                        "egress_probability": 0.0,
                    }
                )
                return
            if path == "/api/activities":
                q = (qs.get("q") or [""])[0]
                k = (qs.get("kind") or [""])[0]
                self._send_json(
                    {
                        "ok": True,
                        "items": store.list_activities(query=q, kind=k),
                        "watches": store.list_watches(),
                        "packet": store.get_card("camper_packet", DEFAULT_PACKET),
                        "egress_probability": 0.0,
                    }
                )
                return
            if path == "/api/sitter-card":
                self._send_json(
                    {
                        "ok": True,
                        "card": store.get_card("sitter_card", DEFAULT_SITTER_CARD),
                        "egress_probability": 0.0,
                    }
                )
                return

            rel = "index.html" if path in ("/", "/index.html") else posixpath.normpath("/" + path).lstrip("/")
            target = (WEB_DIR / rel).resolve()
            if (target == WEB_DIR / "index.html" or WEB_DIR in target.parents) and target.is_file():
                raw = target.read_bytes()
                ctype, _ = mimetypes.guess_type(str(target))
                self.send_response(200)
                self.send_header("Content-Type", ctype or "text/html; charset=utf-8")
                self.send_header("Content-Length", str(len(raw)))
                self.end_headers()
                self.wfile.write(raw)
                return
            self._send_json({"ok": False, "error": "Not found"}, status=404)

        def do_POST(self) -> None:
            clen = int(self.headers.get("Content-Length") or 0)
            body = json.loads(self.rfile.read(clen).decode("utf-8")) if clen > 0 else {}
            try:
                if self.path == "/api/sieve":
                    pasted = str(body.get("text") or "")
                    uploaded = extract_export_text(
                        filename=str(body.get("export_filename") or ""),
                        b64_payload=str(body.get("export_file_b64") or ""),
                    )
                    combined = "\n".join(x for x in (pasted, uploaded) if x.strip())
                    self._send_json(sieve_group_chat(combined))
                    return
                if self.path == "/api/watches":
                    self._send_json(
                        store.add_watch(
                            name=str(body.get("name") or ""),
                            target_date=str(body.get("target_date") or ""),
                            notes=str(body.get("notes") or ""),
                        )
                    )
                    return
                if self.path == "/api/packet":
                    self._send_json(
                        store.save_card(
                            "camper_packet",
                            {
                                "parents": str(body.get("parents") or "")[:300],
                                "children": str(body.get("children") or "")[:300],
                                "medical_allergy": str(body.get("medical_allergy") or "")[:300],
                                "authorized_pickup": str(body.get("authorized_pickup") or "")[:300],
                            },
                        )
                    )
                    return
                if self.path == "/api/playdate":
                    self._send_json(
                        draft_playdate_notes(
                            title=str(body.get("title") or ""),
                            when_text=str(body.get("when") or ""),
                            location=str(body.get("location") or ""),
                            notes=str(body.get("notes") or ""),
                        )
                    )
                    return
                if self.path == "/api/sitter-card":
                    self._send_json(
                        store.save_card(
                            "sitter_card",
                            {
                                "home_address": str(body.get("home_address") or "")[:300],
                                "parent_contacts": str(body.get("parent_contacts") or "")[:300],
                                "bedtime_rhythm": str(body.get("bedtime_rhythm") or "")[:400],
                                "allergies_and_meds": str(body.get("allergies_and_meds") or "")[:400],
                                "emergency_steps": str(body.get("emergency_steps") or "")[:500],
                            },
                        )
                    )
                    return
                if self.path == "/api/scam-check":
                    self._send_json(check_scam_offline(str(body.get("message") or body.get("text") or "")))
                    return
                self._send_json({"ok": False, "error": "Not found"}, status=404)
            except ValueError as exc:
                self._send_json({"ok": False, "error": str(exc), "egress_probability": 0.0}, status=400)

    return Handler


def main() -> None:
    ap = argparse.ArgumentParser(description="Offline Family Life Concierge (Zero-Egress MIT Template)")
    ap.add_argument("--host", default="127.0.0.1", help="Bind host (default 127.0.0.1)")
    ap.add_argument("--port", type=int, default=5080, help="Bind port (default 5080)")
    ap.add_argument("--db", default=str(HERE / ".local_family_concierge.sqlite"), help="Local database file path")
    args = ap.parse_args()

    store = OpenFamilyConciergeStore(Path(args.db))
    srv = ThreadingHTTPServer((args.host, args.port), build_handler(store))
    print(f"Family Life Concierge running privately at http://{args.host}:{args.port} (zero external network traffic)")
    try:
        srv.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        srv.server_close()


if __name__ == "__main__":
    main()
