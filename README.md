# Christian Mullin — Digital Athlete Headquarters

Staging address: https://christianmullin.automate2generate.com

Static HTML, CSS and JavaScript. The complete deployable site is in `dist/`.
No login, backend, environment secrets or build step is required.

## Cloudflare Workers Builds

1. Connect this GitHub repository to a new Cloudflare Worker.
2. Use Worker name `christian-mullin-staging` and production branch `main`.
3. Leave the build command empty. Deploy command: `npx wrangler deploy`.
4. Verify the deployment at the returned workers.dev address.
5. Only after validation, migrate the staging hostname from ChatGPT Sites to this Worker using Cloudflare's Custom Domain settings. The existing hostname currently points to ChatGPT Sites; the DNS cutover has not been performed by this package.

The Wrangler configuration intentionally omits custom domain routes to prevent an unverified deployment from changing the live hostname.

## Editing

Edit `dist/index.html`, `dist/style.css`, and `dist/app.js` directly. The Python generator retained in the original Sites checkout is not needed in this repository. A successful push to the connected branch will deploy through Workers Builds after the integration is configured.

## Content status

- Wrestling is the default tab; Football is a separate tab awaiting verified football data.
- FloWrestling figures were checked December 14, 2026; these are a dated snapshot, not an automatic live feed.
- 15 archived video cards link to FloWrestling; playback may require its subscription.
- The supplied wrestling photo retains Doug Hood / Asbury Park Press attribution. Confirm publication rights before any broader use.
- The Rumson individual bout attribution differs between sources and is marked for confirmation.
- Instagram is verified by the site owner. Other social icons display a message pending verified URLs.
- Staging remains noindex via robots.txt and the HTML robots tag.
