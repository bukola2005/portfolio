# Your portfolio admin

Go to **https://www.owosenibukola.name.ng/admin**, log in with GitHub, edit, then click **Publish**.
Your site updates by itself about a minute later.

## How it works (in plain words)

- Everything on the site (text, projects, timeline, articles, awards, CV) lives in the `content/` folder as JSON files.
- The admin page is a form editor for those files. When you click Publish, it saves the change to GitHub.
- Vercel notices the change on GitHub and redeploys your site.
- The public site never needs a login. Only the `/admin` page does, and **only GitHub accounts that can edit
  this repository can save anything**. Visitors can open `/admin`, but they can't log in or change anything.
- Your colours and layout are in code (`assets/theme.css`, `assets/site.js`) on purpose, so they stay fixed.

## One-time setup (about 10 minutes, can be done on your phone)

### 1. Create a GitHub "OAuth App" (this is what lets the admin log you in)
1. Open https://github.com/settings/developers → **OAuth Apps** → **New OAuth App**.
2. Fill in:
   - **Application name:** `Portfolio admin`
   - **Homepage URL:** `https://www.owosenibukola.name.ng`
   - **Authorization callback URL:** `https://www.owosenibukola.name.ng/api/callback`
3. Click **Register application**.
4. Copy the **Client ID**. Then click **Generate a new client secret** and copy the secret.
   Keep the secret private: don't paste it in chats or commit it to GitHub.

### 2. Give those two values to Vercel
1. Open your project on https://vercel.com → **Settings** → **Environment Variables**.
2. Add `GITHUB_CLIENT_ID` = the Client ID.
3. Add `GITHUB_CLIENT_SECRET` = the client secret.
4. Redeploy once (Deployments → ⋯ → Redeploy) so the new values are picked up.

### 3. Try it
Open `/admin`, click **Login with GitHub**, approve, and you're in.

## Everyday tasks

| I want to… | In the admin go to… |
|---|---|
| Change my job title (e.g. add "Mobile Developer") | Profile & Home page → Job titles → Add |
| Upload a new CV | Profile & Home page → CV (PDF) → choose file |
| Add / remove / reorder a project | Projects → Add project, ✕ to remove, drag ☰ to reorder |
| Show a project on the home page | Projects → open it → tick "Show on home page" |
| Add an article | Articles → Add article (paste the LinkedIn/Medium link) |
| Add a new job or role | Experience & Education → Add role (put newest first) |
| Add an award | Awards & Recognition → Add award |

## ⚡ Quick add: paste a link, it fills everything in

In the admin, tap **⚡ Quick add from link** (bottom-right), or open `/admin/quick-add.html`.
You must be logged into the admin first.

**Article:** paste the link (dev.to, Medium, Hashnode, LinkedIn…) → **Fetch details**. The title, date,
site, summary and cover image fill in. Rewrite the summary if it's weak, then **Add to my site**.
Adding the same link again updates that article instead of duplicating it.

**Project:** paste the GitHub link and/or the live website → **Fetch details**. It reads the repo's
description, README and topics, and takes a laptop and a phone screenshot of the live site.
If the project is already on your site, saving updates it and keeps its place.

Screenshots come from the free Microlink service (about 50 a day). If it says the limit is used up,
try the next day, or upload a screenshot yourself in Projects. For more, create a key at microlink.io
and add it in Vercel as `MICROLINK_API_KEY`.

## If the admin doesn't work

1. Open `https://www.owosenibukola.name.ng/api/status`. Both `githubClientIdSet` and
   `githubClientSecretSet` should say `true`.
2. Open the admin **directly in Chrome or Safari**, not from a link inside WhatsApp, Instagram or
   LinkedIn: their built-in browsers block the login pop-up.
3. If nothing happens when you tap Login, allow pop-ups for the site.
4. If GitHub shows "redirect_uri is not associated", the OAuth App's callback URL must be exactly
   `https://www.owosenibukola.name.ng/api/callback`.

## Testing the admin on your laptop (optional)
In the project folder run `npx decap-server`, then open the site with VS Code Live Server and go to `/admin/`.
Changes save straight into your local files instead of GitHub.
