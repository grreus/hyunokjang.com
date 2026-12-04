# hyunokjang.com

Hyunok Jang's English teaching site: who she is, her English YouTube lessons
in the order to take them, the free worksheets on koreanischkurs.com, and the
English Imprint and Privacy pages. Hyunok speaks in the first person.

It replaced a WordPress member site (SureDash "Classroom") on the owner's
decision of 2 December 2026, after a legal audit found no imprint, no privacy
policy and a terms link that went nowhere. The WordPress site is parked, not
deleted. This reverses the older note in `../janghyunok.com/README.md` that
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
- 2 and 4 December 2026: the signup goes to Brevo through Portal, on the
  Koreanischkurs English list. The site launches without a form and gets it
  the day Portal's English door works. The 63 old WordPress accounts are not
  imported anywhere; they were exported once as a kept record.

## Stack

- Astro 7, static output, no UI framework, no Tailwind.
- `@estate/chassis` 2.42.0 as the committed tarball in `vendor/`. Never edit
  `vendor/` or `node_modules/@estate/`; a new chassis arrives through
  `node ../chassis/ci/release-to.mjs .` from the chassis repo.
- `src/styles/brand.css` is koreanischkurs.com's brand file, copied on
  4 December 2026: the only file besides chassis `tokens/` with raw values.
  Fonts are self-hosted in `public/fonts/`.
- `src/site.ts` holds every outbound link and the playlist order.
- No cookies, no analytics, no embeds, no third-party request of any kind.
  `scripts/check-site.mjs` enforces that on every build, together with the
  Imprint and Privacy links on every page and the no-dash rule.

## Checks

```
npm run build
npm run check
```

## Deploy

See `docs/deploy.md`.
