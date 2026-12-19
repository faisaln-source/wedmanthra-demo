# Admin panel setup (one time, about 15 minutes)

Open the admin panel by tapping the logo 7 times within 3 seconds. After that, `/admin` also opens directly on that device (so it can be bookmarked). On any other device `/admin` goes to the homepage.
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

In `admin/index.html`, set `AUTH` to your Worker address (already done for `wedmanthra-auth.makewisedigitalsolution.workers.dev`).

## 5. Add the admins

Each admin needs a free GitHub account. On the repository, go to **Settings** > **Collaborators** > **Add people**.
Only people added here (and you) can save changes. Anyone else who opens `/admin` cannot log in to save.

## Using it

- Open the admin panel and click **Log in with GitHub**.
- Pick a group (Groom, Bride, Friends, Wedding cars, Ornaments). Click **New collection**, or a collection to edit it.
- Inside a collection, click **Add outfit**, give it a name, add photos (phone photos are shrunk automatically), then **Done**.
- Reorder collections, outfits and photos with the arrow buttons, or by dragging on a computer. The first photo is the cover.
- Click **Publish**. Everything is saved in one go, and the live site updates in about a minute.

## When you move to your own domain

- `SITE_ORIGIN` in the Worker becomes your domain, for example `https://www.wedmanthra.com`.
- In the GitHub OAuth App, change the Homepage URL to the new domain (the callback URL stays the same).
