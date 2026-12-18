# Admin panel setup (one time, about 15 minutes)

The admin panel is at `/admin` on the site. You can also open it by tapping the logo 7 times within 3 seconds.
Before anyone can log in, the GitHub login helper needs to be set up once. Everything below is free.

## 1. Create the Cloudflare Worker

1. Sign up at https://dash.cloudflare.com (free plan).
2. Go to **Workers & Pages** > **Create** > **Create Worker**. Name it, for example, `wedmanthra-auth`, then **Deploy**.
3. Click **Edit code**, delete what is there, paste in everything from `admin-auth/worker.js`, then **Deploy**.
4. Copy the Worker's address, for example `https://wedmanthra-auth.yourname.workers.dev`.

## 2. Create the GitHub login app

1. On GitHub, go to **Settings** > **Developer settings** > **OAuth Apps** > **New OAuth App**.
2. Fill in:
   - Application name: `Wedmanthra admin`
   - Homepage URL: `https://faisaln-source.github.io/wedmanthra-demo/`
   - Authorization callback URL: your Worker address + `/callback`, for example `https://wedmanthra-auth.yourname.workers.dev/callback`
3. Click **Register application**. Copy the **Client ID**.
4. Click **Generate a new client secret** and copy it. GitHub shows it only once.

## 3. Give the Worker its settings

In Cloudflare, open the Worker > **Settings** > **Variables and Secrets**, and add:

| Name | Type | Value |
|---|---|---|
| `GITHUB_CLIENT_ID` | Text | the Client ID |
| `GITHUB_CLIENT_SECRET` | Secret | the client secret |
| `SITE_ORIGIN` | Text | `https://faisaln-source.github.io` |

Click **Deploy** (or **Save and deploy**).

## 4. Point the admin panel at the Worker

In `admin/config.yml`, replace `https://REPLACE-WITH-YOUR-WORKER.workers.dev` with your Worker address, then commit and push.

## 5. Add the admins

Each admin needs a free GitHub account. On the repository, go to **Settings** > **Collaborators** > **Add people**.
Only people added here (and you) can save changes. Anyone else who opens `/admin` cannot log in to save.

## Using it

- Open the admin panel, click **Login with GitHub**, then **Shop catalogue** > **Collections and outfits**.
- Under Groom, Bride, Friends, Wedding cars or Ornaments: **Add collection**, then **Add outfit** inside it, and upload photos.
- Click **Publish**. The live site updates in about a minute; uploaded photos are shrunk automatically a minute or two later.

## When you move to your own domain

- `SITE_ORIGIN` in the Worker becomes your domain, for example `https://www.wedmanthra.com`.
- In the GitHub OAuth App, change the Homepage URL to the new domain (the callback URL stays the same).
- In `admin/config.yml`, change `site_url` and `display_url`.
