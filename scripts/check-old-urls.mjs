#!/usr/bin/env node
/* Every old WordPress address must keep answering (owner plan of
 * 4 December 2026): the new site serves it, or a 301 takes it to a page the
 * new site serves. Run by `npm run check` after the build.
 *
 * Reads docs/old-urls.txt, resolves each address with the rules in
 * scripts/old-addresses.mjs, and checks the final page exists in dist/. Also
 * checks that deploy/nginx/old-addresses.conf is exactly what those rules
 * generate, so the config pasted into xCloud never drifts from the check. */
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { resolve, nginxConf } from './old-addresses.mjs';

const ROOT = process.cwd();
const DIST = join(ROOT, 'dist');
const problems = [];

const servedBy = (path) => {
  const clean = decodeURIComponent(path.split('#')[0]);
  if (clean.endsWith('.xml')) return existsSync(join(DIST, clean));
  return existsSync(join(DIST, clean, 'index.html'));
};

const urls = readFileSync(join(ROOT, 'docs/old-urls.txt'), 'utf8')
  .split('\n')
  .map((l) => l.trim())
  .filter((l) => l.startsWith('/'));

let redirects = 0;
for (const url of urls) {
  const r = resolve(url);
  if (r.status === 301) {
    redirects += 1;
    if (/^https?:/.test(r.to)) continue;
    if (resolve(r.to).status !== 200) problems.push(`${url}: redirect chain via ${r.to}`);
    else if (!servedBy(r.to)) problems.push(`${url}: 301 to ${r.to}, which the build does not have`);
  } else if (!servedBy(url)) {
    problems.push(`${url}: no page and no rule`);
  }
}

const confPath = join(ROOT, 'deploy/nginx/old-addresses.conf');
if (!existsSync(confPath)) problems.push('deploy/nginx/old-addresses.conf is missing');
else if (readFileSync(confPath, 'utf8').replace(/\r\n/g, '\n') !== nginxConf()) {
  problems.push('deploy/nginx/old-addresses.conf differs from scripts/old-addresses.mjs; run npm run gen:nginx');
}

if (problems.length) {
  console.error(`check-old-urls: ${problems.length} problem(s):`);
  for (const p of problems) console.error(`  ${p}`);
  process.exit(1);
}
console.log(`check-old-urls: all ${urls.length} old addresses answer (${urls.length - redirects} served, ${redirects} by 301).`);
