#!/usr/bin/env python3
"""Audit ebook, audiobook, podcast, and video formats + codecs for Direct Play readiness."""
import argparse
import json
import os
import shutil
import subprocess
from collections import Counter


def audit_dir(path: str) -> None:
    c = Counter()
    total = 0
    for r, _, fs in os.walk(path):
        for f in fs:
            if f.startswith("."):
                continue
            ext = os.path.splitext(f)[1].lower() or "(none)"
            c[ext] += 1
            try:
                total += os.path.getsize(os.path.join(r, f))
            except OSError:
                pass
    print(f"{path} ({total / (1024**3):.2f} GB): " + ", ".join(f"{k}:{v}" for k, v in c.most_common(10)))


def probe_videos(path: str, limit: int = 25) -> None:
    ffprobe = shutil.which("ffprobe")
    if not ffprobe:
        print("Install ffmpeg/ffprobe for video codec auditing.")
        return
    vc, ac, sc = Counter(), Counter(), Counter()
    vids = [
        os.path.join(r, f)
        for r, _, fs in os.walk(path)
        for f in sorted(fs)
        if os.path.splitext(f)[1].lower() in {".mkv", ".mp4", ".m4v", ".mov"}
    ][:limit]
    for v in vids:
        try:
            out = subprocess.check_output([ffprobe, "-v", "quiet", "-print_format", "json", "-show_streams", v], timeout=5)
            for s in json.loads(out).get("streams", []):
                ct, cn = s.get("codec_type"), s.get("codec_name", "?")
                if ct == "video":
                    vc[f"{cn} ({s.get('pix_fmt', '?')})"] += 1
                elif ct == "audio":
                    ac[f"{cn} ({s.get('channels', '?')}ch)"] += 1
                elif ct == "subtitle":
                    sc[cn] += 1
        except Exception:
            pass
    print(f"Sampled {len(vids)} videos | Video: {dict(vc)} | Audio: {dict(ac)} | Subtitles: {dict(sc)}")


if __name__ == "__main__":
    p = argparse.ArgumentParser()
    p.add_argument("directory", help="Media folder to audit")
    p.add_argument("--probe-videos", action="store_true", help="Run ffprobe codec inspection")
    args = p.parse_args()
    audit_dir(args.directory)
    if args.probe_videos:
        probe_videos(args.directory)
