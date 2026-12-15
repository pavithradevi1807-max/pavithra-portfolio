import { readFile, writeFile } from "node:fs/promises";

const feedUrl = process.env.LINKEDIN_RSS_URL;
if (!feedUrl) {
  throw new Error("Missing LINKEDIN_RSS_URL. Add it as a GitHub Actions repository secret.");
}

const response = await fetch(feedUrl, {
  headers: { "user-agent": "PavithraPortfolioLinkedInSync/1.0" },
  signal: AbortSignal.timeout(20000),
});
if (!response.ok) throw new Error(`RSS request failed: HTTP ${response.status}`);
const xml = await response.text();
if (!xml.trim()) throw new Error("The RSS provider returned an empty feed.");

function decode(value = "") {
  return value
    .replace(/<!\\[CDATA\\[([\\s\\S]*?)\\]\\]>/g, "$1")
    .replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'")
    .replace(/&#(\\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)));
}
function clean(value = "") {
  return decode(value)
    .replace(/<script[\\s\\S]*?<\\/script>/gi, " ")
    .replace(/<style[\\s\\S]*?<\\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\\s+/g, " ")
    .trim();
}
function tag(block, name) {
  const escaped = name.replace(/[.*+?^${}()|[\\]\\\\]/g, "\\\\$&");
  const match = block.match(new RegExp(`<(?:[\\w.-]+:)?${escaped}\\b[^>]*>([\\s\\S]*?)<\\/(?:[\\w.-]+:)?${escaped}\\s*>`, "i"));
  return match ? decode(match[1]) : "";
}
function linkFrom(block) {
  const atom = block.match(/<link\\b[^>]*href=["']([^"']+)["'][^>]*\\/?\\s*>/i);
  if (atom) return decode(atom[1]);
  return clean(tag(block, "link"));
}
function categorize(text) {
  const value = text.toLowerCase();
  if (/certificate|certified|nptel|course completion|credential/.test(value)) return "Certifications";
  if (/award|achievement|selected|won|recognition|milestone|hackathon/.test(value)) return "Achievements";
  if (/project|built|developed|implemented|prototype|application|app /.test(value)) return "Projects";
  return "Technical Learning";
}
function tagsFor(text) {
  const terms = ["Python","Java","Machine Learning","Deep Learning","AI","Artificial Intelligence","TensorFlow","PyTorch","Computer Vision","OpenCV","CNN","NLP","GitHub","SQL","IoT","Hugging Face"];
  return terms.filter((term) => new RegExp(term.replace(/[.*+?^{}()|[\\]\\\\]/g, "\\\\$&"), "i").test(text)).slice(0, 5);
}

const blocks = [...xml.matchAll(/<(item|entry)\\b[^>]*>[\\s\\S]*?<\\/\\1>/gi)].map((m) => m[0]);
const posts = blocks.map((block) => {
  const title = clean(tag(block, "title"));
  const rawText = clean(tag(block, "content:encoded") || tag(block, "content") || tag(block, "description") || tag(block, "summary"));
  const url = linkFrom(block) || clean(tag(block, "guid") || tag(block, "id"));
  const published = clean(tag(block, "pubDate") || tag(block, "published") || tag(block, "updated") || tag(block, "dc:date"));
  const body = rawText || title;
  if (!body || !/^https?:\\/\\//i.test(url)) return null;
  const headline = title && !/^(pavithra|you) (shared|posted|commented)/i.test(title)
    ? title
    : (body.split(/[.!?]\\s/)[0].slice(0, 90) || "LinkedIn update");
  const summary = body.length > 280 ? body.slice(0, 277).trimEnd() + "…" : body;
  const date = published && !Number.isNaN(Date.parse(published)) ? new Date(published).toISOString() : null;
  return {
    id: url,
    title: headline,
    summary,
    url,
    publishedAt: date,
    category: categorize(`${headline} ${body}`),
    tags: tagsFor(`${headline} ${body}`),
  };
}).filter(Boolean);

const unique = [...new Map(posts.map((post) => [post.url, post])).values()]
  .sort((a, b) => (Date.parse(b.publishedAt || "") || 0) - (Date.parse(a.publishedAt || "") || 0))
  .slice(0, 12);

const outputPath = "public/linkedin-posts.json";
let existing = { posts: [] };
try { existing = JSON.parse(await readFile(outputPath, "utf8")); } catch {}
const existingIds = new Set((existing.posts || []).map((post) => post.url));
const merged = [...unique, ...(existing.posts || []).filter((post) => !unique.some((item) => item.url === post.url))]
  .slice(0, 30);
await writeFile(outputPath, JSON.stringify({
  updatedAt: new Date().toISOString(),
  source: "LinkedIn RSS",
  posts: merged,
}, null, 2) + "\\n");
console.log(`Processed ${unique.length} feed items; ${unique.filter((post) => !existingIds.has(post.url)).length} new posts. Saved ${merged.length} total posts.`);
