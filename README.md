# hyunokjang.com

Hyunok Jang's English teaching site: who she is, her free Korean course (every
lesson on its own page, in order, 44 lessons with free English worksheets),
the lesson path signup (Brevo), and the English
Imprint and Privacy pages. Hyunok speaks in the first person.

It replaced a WordPress member site (SureDash "Classroom") on the owner's
decision of 2 December 2026, after a legal audit found no imprint, no privacy
policy and a terms link that went nowhere. The WordPress site was deleted from
the server on 5 December 2026 after a verified full backup (owner's
decision; the backup is kept offline until two weeks after the Classroom
notice, then deleted). This reverses the older note in `../janghyunok.com/README.md` that
hyunokjang.com stays on WordPress.

**Strictly distinct from janghyunok.com**, Hyunok's Korean-language guide
site for Korean tourists. Different audience, different identity: this site
wears the Koreanischkurs look (Cabin and Lato, the KK palette), that one does
not.

## Owner rulings this site follows

- 18 November 2026: English at the root, German under `/de/` later; Home and
  About plus the legal pages; Hyunok in the first person; the Koreanischkurs
  look; no contact page of its own (contact goes to koreanischkurs.com).
- 2 December 2026: the Classroom closes and the home page lists the YouTube
  playlists in lesson order; the signup promises new lessons and first word
  of the English course, not "free"; English only at launch.
- 4 December 2026, the plan that replaced the static-only launch: ChatGPT
  sends people to the free course (about 15 signups a month since
  9 September 2026), so the course survives the move. Every lesson has an
  open page on its old address, with a video facade and a summary; the
  lesson path comes by email through a Brevo form on the
  Koreanischkurs English list, the koreanischkurs.com Lernpfad pattern
  (`docs/brevo-signup.md`). Login, progress tracking and community are
  dropped. Every old address answers, by the same path or a 301
  (`docs/old-urls.txt`, `scripts/old-addresses.mjs`). The old accounts
  are not imported; they get one notice email
  (`docs/classroom-closing-email.md`).
- 5 December 2026: the English worksheets are open on the lesson pages, not
  behind the signup; "Brevo form now", the Portal door parked.
- 7 December 2026: one Classroom notice through Brevo, then the list and the
  WordPress backup are deleted after two weeks; former members who sign up
  within those two weeks get the English eLearning free for life when it
  opens (early 2027). German stays on koreanischkurs.com. The open work and
  its reasons: `docs/english-funnel-concept.md` and
  `docs/open-after-launch.md`.

## Stack

- Astro 7, static output, no UI framework, no Tailwind.
- `@estate/chassis` 2.42.0 as the committed tarball in `vendor/`. Never edit
  `vendor/` or `node_modules/@estate/`; a new chassis arrives through
  `node ../chassis/ci/release-to.mjs .` from the chassis repo.
- `src/styles/brand.css` is koreanischkurs.com's brand file, copied on
  4 December 2026: the only file besides chassis `tokens/` with raw values.
  Fonts are self-hosted in `public/fonts/`.
- `src/site.ts` holds every outbound link and the two Brevo form values.
- No cookies, and no third-party request in the built pages a reader has not
  asked for (Cloudflare adds its cookie-free Web Analytics beacon at the edge,
  described on the privacy page). Nothing else loads on a page nobody
  touches: videos are facades (one youtube-nocookie player on press), and
  Turnstile loads only when someone starts the signup form.
  `scripts/check-site.mjs` enforces that on every build, together with the
  Imprint and Privacy links on every page and the no-dash rule;
  `scripts/check-old-urls.mjs` proves every old address answers.
- `src/data/course.ts` holds the course: parts, lessons, slugs, video ids.

## Checks

```
npm run build
npm run check
```

## Deploy

See `docs/deploy.md`.
