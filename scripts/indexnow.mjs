#!/usr/bin/env node
/* Tell Bing (and every IndexNow engine) which pages exist, after a deploy.
 * ChatGPT search leans on Bing's index, so a changed lesson should reach it
 * in hours, not weeks (owner, 4 December 2026).
 *
 * Runs at the end of scripts/deploy-build.mjs only when the environment
 * variable INDEXNOW is "on", which the owner sets in xCloud for the real
 * domain at the switch, never for the staging name (IndexNow only accepts
 * URLs of the host that serves the key file). The key is public by design:
 * it sits at /{KEY}.txt so the engines can verify the site.
 *
 * Never fails a deploy: every problem is logged and the script exits 0. */
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const HOST = 'hyunokjang.com';
const KEY = '32e5f3cfa30a034adbf462433dce3c88';
const dist = join(process.cwd(), 'dist');

try {
  const urls = readdirSync(dist)
    .filter((f) => /^sitemap-\d+\.xml$/.test(f))
    .flatMap((f) => [...readFileSync(join(dist, f), 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]));
  const response = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList: urls }),
    signal: AbortSignal.timeout(15000),
  });
  console.log(`indexnow: ${urls.length} URLs sent, answer ${response.status}.`);
} catch (error) {
  console.log(`indexnow: not sent (${error.message}). The deploy itself is fine.`);
}
