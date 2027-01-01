// Step 1 of admin login: send you to GitHub to sign in.
// Needs GITHUB_CLIENT_ID and GITHUB_CLIENT_SECRET set in Vercel (Project → Settings → Environment Variables).
const crypto = require("crypto");

module.exports = (req, res) => {
  const clientId = process.env.GITHUB_CLIENT_ID;
  if (!clientId) return res.status(500).send("GITHUB_CLIENT_ID is not set in Vercel.");
  const state = crypto.randomBytes(16).toString("hex");
  // Must match the "Authorization callback URL" in the GitHub OAuth App exactly.
  const redirect = process.env.GITHUB_CALLBACK_URL || "https://www.owosenibukola.name.ng/api/callback";
  res.setHeader("Set-Cookie", `decap_oauth_state=${state}; Path=/api; HttpOnly; Secure; SameSite=Lax; Max-Age=600`);
  const url = new URL("https://github.com/login/oauth/authorize");
  url.searchParams.set("client_id", clientId);
  url.searchParams.set("redirect_uri", redirect);
  url.searchParams.set("scope", "repo");
  url.searchParams.set("state", state);
  res.writeHead(302, { Location: url.toString() }).end();
};
