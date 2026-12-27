#!/usr/bin/env node
/* Site gate over dist/, run by `npm run check` and so by every deploy.
 *
 * Every built page must:
 * 1. link to /imprint/ and /privacy/ (the legal reason this site exists);
 * 2. load no script, stylesheet, font, image or frame from another host
 *    (the privacy policy promises exactly that);
 * 3. contain no em-dash and no en-dash (house rule);
 * 4. link only to anchors that exist: "/#lessons" on /about/ outlived the
 *    list it pointed to (27 December 2026).
 * And the pages the privacy policy and the old-address redirects rely on
 * must exist. */
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';

const DIST = join(process.cwd(), 'dist');
if (!existsSync(DIST)) {
  console.error('check-site: dist/ is missing; run the build first.');
  process.exit(1);
}

const pages = [];
const walk = (dir) => {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (name.endsWith('.html')) pages.push(p);
  }
};
walk(DIST);

const required = ['index.html', 'about/index.html', 'imprint/index.html', 'privacy/index.html', '404.html'];
const problems = [];
for (const r of required) {
  if (!existsSync(join(DIST, r))) problems.push(`missing page: ${r}`);
}

// Attributes that make the browser fetch something on load.
const LOADS = /<(script|link|img|iframe|source|video|audio)\b[^>]*?\s(src|href|srcset)="([^"]+)"/gi;
const DASHES = /[–—]/;

for (const file of pages) {
  const rel = relative(DIST, file);
  const html = readFileSync(file, 'utf8');
  /* A redirect page of a renamed lesson (astro.config.mjs): no content of its
   * own, so it only has to point at a lesson the build has. */
  const refresh = html.match(/^<!doctype html><title>Redirecting to: (\/lesson\/[^<]+\/)<\/title>/);
  if (refresh) {
    if (!existsSync(join(DIST, refresh[1], 'index.html'))) problems.push(`${rel}: redirects to ${refresh[1]}, which the build does not have`);
    continue;
  }
  if (!html.includes('href="/imprint/"')) problems.push(`${rel}: no link to /imprint/`);
  if (!html.includes('href="/privacy/"')) problems.push(`${rel}: no link to /privacy/`);
  if (DASHES.test(html)) problems.push(`${rel}: contains an em-dash or en-dash`);
  // Every lesson page needs a written summary, not only a video: open text
  // is what search engines and AI assistants read (owner, 4 December 2026).
  if (/^lesson[\\/]/.test(rel) && !html.includes('class="summary')) problems.push(`${rel}: lesson without a summary`);
  // Astro drops the line break before a link that starts a source line, so
  // "email to\n<a ...>" renders as "email to<a>". Write {' '} before it.
  for (const m of html.matchAll(/[A-Za-z,;:]<a\s[^>]*>/g)) {
    problems.push(`${rel}: word glued to a link: ${m[0].slice(0, 60)}`);
  }
  for (const [, path, anchor] of html.matchAll(/<a\b[^>]*?\shref="(\/[^"#?]*)?#([^"]+)"/g)) {
    const target = path ? join(DIST, decodeURI(path), 'index.html') : file;
    if (!existsSync(target) || !readFileSync(target, 'utf8').includes(`id="${anchor}"`)) {
      problems.push(`${rel}: link to a missing anchor: ${path ?? ''}#${anchor}`);
    }
  }
  for (const m of html.matchAll(LOADS)) {
    const [, tag, attr, value] = m;
    // <link rel="canonical|alternate|sitemap"> and og tags are references, not loads.
    if (tag.toLowerCase() === 'link' && !/rel="(stylesheet|preload|icon|apple-touch-icon|modulepreload)"/i.test(m[0])) continue;
    for (const url of value.split(',').map((s) => s.trim().split(/\s+/)[0])) {
      if (/^(https?:)?\/\//i.test(url) && !/^https:\/\/hyunokjang\.com\//i.test(url)) {
        problems.push(`${rel}: <${tag} ${attr}> loads from another host: ${url}`);
      }
    }
  }
}

if (problems.length) {
  console.error(`check-site: ${problems.length} problem(s) in ${pages.length} page(s):`);
  for (const p of problems) console.error(`  ${p}`);
  process.exit(1);
}
console.log(`check-site: ${pages.length} page(s) clean (legal links, no third-party loads, no dashes, no dead anchors).`);
