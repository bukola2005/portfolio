// Step 2 of admin login: GitHub sends you back here; we swap the one-time code for a token
// and hand it to the admin window. The token only works for GitHub accounts that can edit the repo.
module.exports = async (req, res) => {
  const { code, state } = req.query;
  const cookie = (req.headers.cookie || "").match(/decap_oauth_state=([a-f0-9]+)/);
  const reply = (status, content) => {
    const msg = JSON.stringify(`authorization:github:${status}:${JSON.stringify(content)}`);
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.setHeader("Set-Cookie", "decap_oauth_state=; Path=/api; Max-Age=0");
    res.end(`<!doctype html><p>Finishing login…</p><script>
      (function () {
        function receive(e) {
          if (e.origin !== window.location.origin) return;
          window.opener.postMessage(${msg}, e.origin);
          window.removeEventListener("message", receive);
        }
        window.addEventListener("message", receive);
        window.opener.postMessage("authorizing:github", window.location.origin);
      })();
    </script>`);
  };

  if (!code || !cookie || cookie[1] !== state) return reply("error", { message: "Login check failed. Please try again." });
  try {
    const r = await fetch("https://github.com/login/oauth/access_token", {
      method: "POST",
      headers: { Accept: "application/json", "Content-Type": "application/json" },
      body: JSON.stringify({ client_id: process.env.GITHUB_CLIENT_ID, client_secret: process.env.GITHUB_CLIENT_SECRET, code }),
    });
    const data = await r.json();
    if (!data.access_token) return reply("error", { message: data.error_description || "GitHub did not return a token." });
    reply("success", { token: data.access_token, provider: "github" });
  } catch (e) {
    reply("error", { message: "Could not reach GitHub." });
  }
};
