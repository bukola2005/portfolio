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

## Testing the admin on your laptop (optional)
In the project folder run `npx decap-server`, then open the site with VS Code Live Server and go to `/admin/`.
Changes save straight into your local files instead of GitHub.
