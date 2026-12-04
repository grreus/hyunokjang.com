#!/usr/bin/env node
/* The build xCloud runs on every deploy. Copied from koreanischkurs.com
 * (its owner decision 10, 7 October 2026) on 4 December 2026, with its own
 * build folder prefix and lock name.
 *
 * xCloud serves dist/ directly and its deploy script owns install and build.
 * Until 26 November 2026 this wrapper built straight into dist/, so the live
 * site was empty for the 30 to 40 seconds Astro needs to rewrite it, and
 * visitors got 403 or 404 during every deploy.
 *
 * Now the live dist/ is never touched until the end:
 * 1. The sources are copied to a build folder in the system temp folder,
 *    its packages are installed there with `npm ci` from the npm cache the
 *    deploy has just filled, and the build and the check chain run there.
 *    (A linked node_modules worked on Windows but not on the Linux server:
 *    Astro resolved the chassis through the link to a path outside the build
 *    folder and failed, 26 November 2026.)
 * 2. Only if both pass, the checked dist/ is copied next to the live one and
 *    swapped in with two renames, a gap of microseconds.
 * 3. If anything fails, nothing is swapped: the site keeps serving the last
 *    build that passed, and the deploy shows as failed in xCloud.
 *
 * A lock in the temp folder makes a second deploy wait for the first (two
 * builds at once ran the server out of memory on 15 November 2026).
 *
 * The build folder is outside the repository on purpose: the token gate walks
 * the working tree, and a second copy of the built CSS inside it reads as raw
 * values out of place. It needs about 500 MB of free space in the temp
 * folder (sources, packages, the built site).
 *
 * Usage: node scripts/deploy-build.mjs [check-script]
 * The check script defaults to `check`; the production site uses
 * `check:release` (docs/deploy.md). */
import { spawnSync } from 'node:child_process';
import {
  cpSync, existsSync, mkdirSync, readFileSync, readdirSync, renameSync, rmSync, writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const ROOT = process.cwd();
const DIST = join(ROOT, 'dist');
const NEXT = join(ROOT, 'dist.next');
const OLD = join(ROOT, 'dist.old');
const BUILD = join(tmpdir(), `hj-build-${process.pid}`);
const LOCK = join(tmpdir(), 'hj-deploy.lock');
const LOCK_WAIT_MS = 20 * 60 * 1000;

/* Not copied into the build folder: installed or generated, or never part of a
 * build. Everything else (src, public, scripts, tests, docs, config files, the
 * .env xCloud writes) goes along. */
const SKIP = new Set([
  'node_modules', 'dist', 'dist.next', 'dist.old', 'dist-pack', '.git', '.astro',
  'output', '.claude', '.playwright-mcp',
]);

const checkScript = process.argv[2] ?? 'check';
if (!/^check(:[a-z-]+)?$/.test(checkScript)) {
  console.error(`deploy-build: refusing unexpected check script "${checkScript}".`);
  process.exit(2);
}

const sleep = (ms) => Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);
const alive = (pid) => {
  try {
    process.kill(pid, 0);
    return true;
  } catch (error) {
    return error.code === 'EPERM';
  }
};

function takeLock() {
  const started = Date.now();
  for (;;) {
    try {
      writeFileSync(LOCK, String(process.pid), { flag: 'wx' });
      return true;
    } catch {
      const holder = Number(readFileSync(LOCK, 'utf8')) || 0;
      if (!holder || !alive(holder)) {
        // A deploy that died left its lock behind: take it over.
        rmSync(LOCK, { force: true });
        continue;
      }
      if (Date.now() - started > LOCK_WAIT_MS) return false;
      console.log(`deploy-build: another deploy (process ${holder}) is still running; waiting.`);
      sleep(15000);
    }
  }
}

/* Run npm scripts with the same npm and Node that started this one: xCloud
 * starts it through $XCLOUD_NPM, the npm of the site's selected Node, which
 * a bare 'npm' on the PATH need not be. */
const npmCli = process.env.npm_execpath;
const npm = (...args) => (npmCli
  ? spawnSync(process.execPath, [npmCli, ...args], { stdio: 'inherit', cwd: BUILD })
  : spawnSync('npm', args, { stdio: 'inherit', shell: true, cwd: BUILD })).status === 0;
const run = (script) => npm('run', script);

function prepareBuildFolder() {
  rmSync(BUILD, { recursive: true, force: true });
  mkdirSync(BUILD, { recursive: true });
  for (const name of readdirSync(ROOT)) {
    if (SKIP.has(name)) continue;
    cpSync(join(ROOT, name), join(BUILD, name), { recursive: true });
  }
  return npm('ci', '--prefer-offline', '--no-audit', '--no-fund');
}

function swapIntoPlace() {
  rmSync(NEXT, { recursive: true, force: true });
  rmSync(OLD, { recursive: true, force: true });
  cpSync(join(BUILD, 'dist'), NEXT, { recursive: true });
  if (existsSync(DIST)) renameSync(DIST, OLD);
  renameSync(NEXT, DIST);
  rmSync(OLD, { recursive: true, force: true });
}

if (!takeLock()) {
  console.error('deploy-build: another deploy held the lock for 20 minutes. Nothing was changed; deploy again.');
  process.exit(1);
}

let ok = false;
try {
  if (prepareBuildFolder() && run('build') && run(checkScript)) {
    swapIntoPlace();
    ok = true;
  }
} catch (error) {
  console.error(`deploy-build: ${error.message}`);
} finally {
  rmSync(BUILD, { recursive: true, force: true });
  rmSync(LOCK, { force: true });
}

if (ok) {
  console.log(`deploy-build: build and ${checkScript} passed.`);
  // Bing and the other IndexNow engines, on the real domain only
  // (scripts/indexnow.mjs; the owner sets INDEXNOW=on in xCloud at the switch).
  if (process.env.INDEXNOW === 'on') spawnSync(process.execPath, ['scripts/indexnow.mjs'], { stdio: 'inherit' });
  process.exit(0);
}
console.error(`deploy-build: build or ${checkScript} failed. The live dist/ was not touched; the site keeps serving the last build that passed.`);
process.exit(1);
