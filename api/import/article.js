// Quick add: read an article link and return its title, date, summary and cover image.
const { requireOwner, publicUrl } = require("../_lib/guard");

const decode = (s = "") => s.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;|&#x27;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").trim();
const monthYear = (iso) => {
  const d = new Date(iso);
  return isNaN(d) ? "" : d.toLocaleDateString("en-GB", { month: "short", year: "numeric", timeZone: "UTC" });
};
const firstSentences = (text, max = 280) => {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max);
  const end = Math.max(cut.lastIndexOf(". "), cut.lastIndexOf("! "), cut.lastIndexOf("? "));
  return (end > 80 ? cut.slice(0, end + 1) : cut.replace(/\s+\S*$/, "") + "…");
};

function meta(html, names) {
  for (const n of names) {
    const re = new RegExp(`<meta[^>]+(?:property|name)=["']${n}["'][^>]*>`, "i");
    const tag = html.match(re);
    if (tag) { const c = tag[0].match(/content=["']([^"']*)["']/i); if (c && c[1]) return decode(c[1]); }
  }
  return "";
}

async function fromDevTo(u) {
  const [, user, slug] = u.pathname.split("/");
  if (!user || !slug) return null;
  const r = await fetch(`https://dev.to/api/articles/${user}/${slug}`, { headers: { "User-Agent": "portfolio-quick-add" } });
  if (!r.ok) return null;
  const a = await r.json();
  return { title: a.title, date: monthYear(a.published_at), platform: "dev.to", summary: a.description || "", url: a.url, cover: a.cover_image || a.social_image || "" };
}

async function fromPage(u) {
  const r = await fetch(u.toString(), { headers: { "User-Agent": "Mozilla/5.0 (portfolio-quick-add)", Accept: "text/html" }, redirect: "follow" });
  if (!r.ok) throw new Error(`The page answered ${r.status}.`);
  const html = (await r.text()).slice(0, 600000);
  const title = meta(html, ["og:title", "twitter:title"]) || decode((html.match(/<title[^>]*>([^<]*)/i) || [])[1] || "");
  const published = meta(html, ["article:published_time", "og:published_time", "datePublished"]) || ((html.match(/"datePublished"\s*:\s*"([^"]+)"/) || [])[1] || "");
  const site = meta(html, ["og:site_name"]) || u.hostname.replace(/^www\./, "");
  let cover = meta(html, ["og:image", "twitter:image", "twitter:image:src"]);
  if (cover) { try { cover = new URL(cover, u).toString(); } catch {} }
  return { title, date: monthYear(published), platform: site, summary: meta(html, ["og:description", "description", "twitter:description"]), url: meta(html, ["og:url"]) || u.toString(), cover };
}

module.exports = async (req, res) => {
  if (!(await requireOwner(req, res))) return;
  const u = publicUrl(req.query.url);
  if (!u) return res.status(400).json({ error: "That doesn't look like a web link." });
  try {
    const data = (u.hostname.replace(/^www\./, "") === "dev.to" && (await fromDevTo(u))) || (await fromPage(u));
    data.summary = firstSentences(data.summary || "");
    if (!data.title) return res.status(422).json({ error: "Couldn't find a title on that page. You can type the details in yourself." });
    res.setHeader("Cache-Control", "no-store");
    res.json(data);
  } catch (e) {
    res.status(502).json({ error: `Couldn't read that page. ${e.message || ""}`.trim() });
  }
};
module.exports._test = { meta, firstSentences, monthYear };
