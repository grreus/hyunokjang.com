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
| Environment file | empty |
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

### `old-addresses`: the WordPress addresses

The old site's addresses (lessons, the Classroom, sign-up and log-in pages)
are linked from YouTube descriptions. They go permanently to the home page,
which lists the same lessons; the old contact page goes to the contact page on
koreanischkurs.com. `/about/` keeps its address and needs no rule.

```
location ~ ^/(lesson|classroom|media|community-post|community-content|community-forum|portal|portal-group|join|login|team-dashboard|team-registration|wp-login\.php|wp-admin)(/|$) {
    return 301 /;
}

location ~ ^/contact/?$ {
    return 301 https://koreanischkurs.com/en/contact/;
}
```

## The switch, in order

1. Fresh full backup of the WordPress site in xCloud, and the member export
   (done 4 December 2026, kept outside git and the vault).
2. The new site runs on its staging name, behind Basic Authentication, and
   every page is checked there.
3. The WordPress site gets a new name (for example `old.hyunokjang.com`) and
   Basic Authentication: parked, not deleted.
4. The new site takes the domain `hyunokjang.com` (and `www`), SSL issued,
   Basic Authentication off.
5. Check from outside: every page 200, an old lesson address 301 to `/`, an
   unknown address 404, no cookie, no third-party request.

## Later

- The signup form, when Portal's English newsletter door works (owner,
  2 December 2026). Change `src/pages/privacy/index.astro` in the same commit.
- If Cloudflare Web Analytics is ever switched on for this hostname, the
  privacy page must say so first; today it promises no measurement.
