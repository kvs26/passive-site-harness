#!/usr/bin/env python3
"""YouTube Data API v3 research helper for social-studio (text output, no login).

Usage:
  python3 yt-research.py search "how to play codenames" [--days 30] [--short] [--max 15] [--order viewCount]
  python3 yt-research.py stats <videoId> [<videoId> ...]

Reads YOUTUBE_API_KEY from the environment or the repo .env (never printed).
Cost: search = 100 quota units, stats = 1 unit; the free quota is 10,000 a day, so keep
to ~20 searches a day. --short keeps videos of 3 minutes or less (YouTube's Shorts are
up to 3 minutes; the API cannot filter Shorts exactly).
Output: one line per video: views | likes | comments | duration | channel | published | id | title
"""
import json, os, re, sys, urllib.parse, urllib.request
from datetime import datetime, timedelta, timezone
from pathlib import Path


def key():
    k = os.environ.get("YOUTUBE_API_KEY")
    if k:
        return k
    for p in [Path(__file__).resolve().parents[3] / ".env", Path.cwd() / ".env"]:
        if p.exists():
            for line in p.read_text().splitlines():
                if line.startswith("YOUTUBE_API_KEY="):
                    return line.split("=", 1)[1].strip().strip('"')
    sys.exit("YOUTUBE_API_KEY not found")


def get(path, **params):
    params["key"] = key()
    url = "https://www.googleapis.com/youtube/v3/" + path + "?" + urllib.parse.urlencode(params)
    try:
        with urllib.request.urlopen(url, timeout=30) as r:
            return json.load(r)
    except urllib.error.HTTPError as e:
        sys.exit(f"HTTP {e.code}: {e.read().decode()[:300]}")


def secs(iso):
    m = re.match(r"PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?", iso or "")
    h, mi, s = (int(x or 0) for x in m.groups())
    return h * 3600 + mi * 60 + s


def show(ids, short_only=False):
    data = get("videos", part="snippet,statistics,contentDetails", id=",".join(ids))
    rows = []
    for v in data.get("items", []):
        d = secs(v["contentDetails"]["duration"])
        if short_only and d > 180:
            continue
        st = v.get("statistics", {})
        rows.append((int(st.get("viewCount", 0)), st.get("likeCount", "-"), st.get("commentCount", "-"), d,
                     v["snippet"]["channelTitle"], v["snippet"]["publishedAt"][:10], v["id"], v["snippet"]["title"]))
    for r in sorted(rows, reverse=True):
        print(f"{r[0]} | {r[1]} | {r[2]} | {r[3]}s | {r[4]} | {r[5]} | {r[6]} | {r[7]}")


def main():
    a = sys.argv[1:]
    if not a:
        sys.exit(__doc__)
    if a[0] == "stats":
        show(a[1:])
    elif a[0] == "search":
        q, days, mx, order, short = a[1], None, 15, "viewCount", "--short" in a
        for i, x in enumerate(a):
            if x == "--days": days = int(a[i + 1])
            if x == "--max": mx = int(a[i + 1])
            if x == "--order": order = a[i + 1]
        p = dict(part="snippet", q=q, type="video", maxResults=min(mx * (2 if short else 1), 50), order=order)
        if short: p["videoDuration"] = "short"
        if days: p["publishedAfter"] = (datetime.now(timezone.utc) - timedelta(days=days)).strftime("%Y-%m-%dT%H:%M:%SZ")
        ids = [i["id"]["videoId"] for i in get("search", **p).get("items", [])]
        show(ids, short_only=short)
    else:
        sys.exit(__doc__)


main()
