# Deploying hyunokjang.com

The site is a static Astro build served by xCloud from `dist/`, set up like
koreanischkurs.com (its `docs/deploy.md` holds the full reasoning). Pushing to
`main` deploys. The build server needs no credential: the chassis is the
committed tarball in `vendor/`.

## xCloud site settings

xCloud, the k-jang team's server, **+ New Site, Deploy via Git, GitHub,**
`grreus/hyunokjang.com`.

| Setting | Value |
|---|---|
| App Type | Node.js |
| Branch | `main` |
| Serving mode | Static build |
| Web root | `dist` |
| Site name at first | a staging name (for example `new.hyunokjang.com`); the real domain moves at the switch |
| Auto-deploy on push | on, with "add the webhook automatically" |
| Node.js Version | 22.12.0 or newer (Astro 7 needs it) |
| Database | No Database |
| Environment file | empty on the staging name; `INDEXNOW=on` once the site has the real domain (see below) |
| Deployment Script | two lines: `$XCLOUD_NPM ci --no-audit --no-fund` and `$XCLOUD_NPM run build:deploy` |
| Git Pull Script | leave empty |

`npm run build:deploy` (`scripts/deploy-build.mjs`) builds and checks in a
copy in the temp folder and swaps the new `dist/` in only when the build and
`npm run check` pass, so the site never goes blank and a failing check never
publishes. Its lock and build folder are named `hj-` so they never collide
with koreanischkurs.com's on the same server.

## Two custom nginx configs

Both go in under the site, **Nginx Customization**, each as its own entry.
Run the config test xCloud offers before saving.

### `mpa-404`: show the real 404 page

Without it, xCloud answers every unknown address with the home page.

```
error_page 404 /404.html;

location = /index.html {
    if ($request_uri !~ "^/(index\.html)?(\?.*)?$") {
        return 404;
    }
}
```

### `old-addresses`: every WordPress address keeps answering

Paste the whole of `deploy/nginx/old-addresses.conf` as one entry. Lessons
keep their address (`/lesson/{slug}/` is a built page), so they need no rule,
except the 27 renamed on 8 December 2026 because their slug had Hangul
(`src/data/renamed-lessons.json`): their old lesson, video and drill
addresses get one exact 301 each. Whenever the file changes, replace the
whole entry in xCloud with it.
Every other old address gets a 301: a video page to its lesson, the
Classroom's course pages to their part of `/course/`, the login, community
and portal pages to `/course/`, the old contact page to koreanischkurs.com.

The rules live in `scripts/old-addresses.mjs`, which also generates that
file (`npm run gen:nginx`). `npm run check` resolves every address in
`docs/old-urls.txt` (the old sitemap, 172 addresses) with the same rules and
fails if one lands on nothing, or if the committed config differs from the
rules.

## The switch, in order

Owner's decision of 5 December 2026: no staging name and no parked
WordPress. The old site is deleted and the new one deployed straight on the
domain. Every deploy builds and checks before it swaps, so a broken build
never goes live; the local build was checked before the push.

1. A fresh full backup of the WordPress site: the database export and the
   file zip, both checked complete, kept offline in two places. The export
   must be taken right before the deletion (the one of 4 December 14:43 missed
   one registration).
   **What happened (recorded 6 December 2026):** no fresh export was found.
   The only database export on this PC is the one of 4 December 14:43, with
   the file zip, both in the Downloads folder, one copy only; a second copy
   was never confirmed. The registration of 4 December 19:06 is not in it,
   but is in the member export, so the notice still reaches that person. The
   privacy page's "kept offline until we delete it" has no date yet. Open
   steps: `docs/open-after-launch.md`, section 3.
2. Delete the WordPress site in xCloud.
3. Create the new site with the domain `hyunokjang.com` (and `www`), the
   settings above, SSL issued; then the two nginx entries.
4. Check from outside: every address in `docs/old-urls.txt` answers 200 or
   301 to a 200 (the ChatGPT landing paths first), an unknown address 404, no
   cookie, no third-party request on a page nobody touches.

## Search engines and AI assistants (after the switch)

ChatGPT search leans on Bing, so Bing matters most (owner, 4 December 2026).
`robots.txt` allows every crawler, the AI ones named, and points at the
sitemap; `/llms.txt` summarises the course.

**IndexNow, automatic.** The key file is `public/32e5f3cfa30a034adbf462433dce3c88.txt`.
When the xCloud environment has `INDEXNOW=on`, every successful deploy sends
all sitemap addresses to IndexNow (Bing, Yandex, Seznam, Naver), through
`scripts/indexnow.mjs`. It never fails a deploy. Never set it on the staging
name: IndexNow rejects addresses of another host.

**Owner click list, once hyunokjang.com serves the new site:**

1. xCloud, the hyunokjang.com site, **Environment**: add the line
   `INDEXNOW=on`, save. Then deploy once (push or the Deploy button) and
   tell Claude, who checks the log for `indexnow: ... answer 200` or `202`.
2. **Bing Webmaster Tools** (bing.com/webmasters), sign in with the
   Microsoft account you want to own it.
3. **Add a site**, choose **Import from Google Search Console** if
   hyunokjang.com is verified there; otherwise enter
   `https://hyunokjang.com/` and verify with the **DNS** option (a TXT or
   CNAME record in Cloudflare; Claude checks it from outside).
4. **Sitemaps, Submit sitemap**: `https://hyunokjang.com/sitemap-index.xml`.
5. **URL Inspection**: check `https://hyunokjang.com/` and
   `https://hyunokjang.com/join/`; if either shows the old page, press
   **Request indexing**.
6. Optional, the same in **Google Search Console**: submit the sitemap and
   inspect `/` and `/join/`.

## Later

- The signup form appears once the Brevo form exists and its two values are
  in `src/site.ts` (`docs/brevo-signup.md`). Then one real signup end to end.
- Cloudflare Web Analytics is on for this hostname (seen at the switch on
  5 December 2026: Cloudflare injects its cookie-free beacon at the edge) and
  the privacy page describes it. If it is ever switched off, take that
  section out of the privacy page.
