import json, os
from datetime import datetime, timezone
from pathlib import Path

path = Path("public/linkedin-posts.json")
feed = json.loads(path.read_text(encoding="utf-8")) if path.exists() else {"posts": []}
title = os.environ["POST_TITLE"].strip()
summary = os.environ["POST_TEXT"].strip()
url = os.environ["POST_URL"].strip()
category = os.environ["POST_CATEGORY"].strip()
if not title or not summary or not url.startswith("https://www.linkedin.com/"):
    raise SystemExit("Please provide a title, post text, and a valid LinkedIn post URL.")
posts = feed.get("posts", [])
post = {
    "id": url, "title": title, "summary": summary[:280] + ("…" if len(summary) > 280 else ""),
    "url": url, "publishedAt": os.environ.get("POST_DATE", "").strip() or datetime.now(timezone.utc).isoformat(),
    "category": category, "tags": [tag.strip() for tag in os.environ.get("POST_TAGS", "").split(",") if tag.strip()][:5],
}
posts = [post] + [item for item in posts if item.get("url") != url]
feed = {"updatedAt": datetime.now(timezone.utc).isoformat(), "source": "Manual LinkedIn publisher", "posts": posts[:30]}
path.write_text(json.dumps(feed, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
print(f"Published update to portfolio feed. Total posts: {len(feed['posts'])}")
