// Quick add: take a screenshot of a live website (laptop or phone size).
// Uses the free Microlink screenshot service (about 50 screenshots a day without a key).
// For more, create a Microlink key and add it in Vercel as MICROLINK_API_KEY.
const { requireOwner, publicUrl } = require("../_lib/guard");

const SIZES = {
  desktop: { width: 1440, height: 900, isMobile: false, deviceScaleFactor: 1 },
  phone: { width: 390, height: 844, isMobile: true, deviceScaleFactor: 2 },
};

module.exports = async (req, res) => {
  if (!(await requireOwner(req, res))) return;
  const u = publicUrl(req.query.url);
  if (!u) return res.status(400).json({ error: "That doesn't look like a web link." });
  const size = SIZES[req.query.device] || SIZES.desktop;
  const key = process.env.MICROLINK_API_KEY;
  const api = new URL(key ? "https://pro.microlink.io/" : "https://api.microlink.io/");
  api.searchParams.set("url", u.toString());
  api.searchParams.set("screenshot", "true");
  api.searchParams.set("meta", "false");
  api.searchParams.set("screenshot.type", "jpeg");
  api.searchParams.set("waitUntil", "networkidle2");
  for (const [k, v] of Object.entries(size)) api.searchParams.set(`viewport.${k}`, String(v));
  try {
    const r = await fetch(api, { headers: key ? { "x-api-key": key } : {} });
    const body = await r.json();
    const shot = body && body.data && body.data.screenshot && body.data.screenshot.url;
    if (!r.ok || !shot) {
      const why = r.status === 429 ? "The free screenshot limit for today is used up. Try again tomorrow or upload a screenshot yourself." : (body && body.message) || "The screenshot service couldn't capture that site.";
      return res.status(502).json({ error: why });
    }
    const img = await fetch(shot);
    if (!img.ok) return res.status(502).json({ error: "Couldn't download the screenshot." });
    const buf = Buffer.from(await img.arrayBuffer());
    res.setHeader("Cache-Control", "no-store");
    res.json({ mime: img.headers.get("content-type") || "image/jpeg", base64: buf.toString("base64") });
  } catch (e) {
    res.status(502).json({ error: "The screenshot service didn't answer. Try again in a minute." });
  }
};
