// Admin health check: open /api/status to see whether login is set up.
// Shows only yes/no, never the secret values.
module.exports = (req, res) => {
  res.setHeader("Content-Type", "application/json");
  res.setHeader("Cache-Control", "no-store");
  res.end(JSON.stringify({
    functionsRunning: true,
    githubClientIdSet: Boolean(process.env.GITHUB_CLIENT_ID),
    githubClientSecretSet: Boolean(process.env.GITHUB_CLIENT_SECRET),
    addressYouUsed: req.headers["x-forwarded-host"] || req.headers.host,
    callbackUrlInUse: process.env.GITHUB_CALLBACK_URL || "https://www.owosenibukola.name.ng/api/callback",
  }, null, 2));
};
