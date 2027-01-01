// Shared checks for the Quick add services.
const REPO = "bukola2005/portfolio";

// Only someone logged into the admin with a GitHub account that can edit the portfolio may use these.
async function requireOwner(req, res) {
  const auth = req.headers.authorization || "";
  const token = auth.replace(/^(Bearer|token)\s+/i, "");
  if (!token) { res.status(401).json({ error: "Log in to the admin first." }); return false; }
  const r = await fetch(`https://api.github.com/repos/${REPO}`, {
    headers: { Authorization: `Bearer ${token}`, Accept: "application/vnd.github+json", "User-Agent": "portfolio-quick-add" },
  });
  const repo = r.ok ? await r.json() : null;
  if (!repo || !repo.permissions || !repo.permissions.push) {
    res.status(403).json({ error: "This GitHub account can't edit the portfolio." });
    return false;
  }
  return true;
}

// Accept only normal public web addresses.
function publicUrl(value) {
  let u;
  try { u = new URL(String(value || "").trim()); } catch { return null; }
  if (!/^https?:$/.test(u.protocol)) return null;
  const h = u.hostname.toLowerCase();
  if (h === "localhost" || h.endsWith(".local") || h.endsWith(".internal") || /^[\d.]+$/.test(h) || h.includes(":")) return null;
  return u;
}

module.exports = { requireOwner, publicUrl, REPO };
