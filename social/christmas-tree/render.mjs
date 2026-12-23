#!/usr/bin/env node
/**
 * Renders the loop to a GIF. See README.md for usage.
 */
import { createServer } from 'node:http';
import { chmod, mkdtemp, readFile, rm, stat, writeFile } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { cpus, tmpdir } from 'node:os';
import { dirname, extname, join, normalize, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '../..');
const PRESETS = {
  // LinkedIn is reported to reject GIFs over 36,152,320 total pixels (width x height x frames).
  // Lines are heavier so they survive the smaller size.
  linkedin: { size: 536, quality: 72, file: 'kmd-christmas-tree-linkedin.gif', config: { fps: 20, lineWidth: 2.7, headRadius: 4.2, lightRadius: 6 } },
  hd: { size: 1080, quality: 60, file: 'kmd-christmas-tree-hd.gif', config: {} }
};
const LINKEDIN_MAX_PIXELS = 36_152_320;

const { values: args } = parseArgs({
  options: {
    serve: { type: 'boolean' },
    preset: { type: 'string', default: 'linkedin' },
    out: { type: 'string' },
    size: { type: 'string' }, // Output width, px
    quality: { type: 'string' }, // gifski quality, 1-100
    config: { type: 'string', default: '{}' }, // JSON overrides for config.js
    stills: { type: 'string' } // e.g. 0,0.3,0.7 - PNG frames next to --out instead of a GIF
  }
});
const preset = PRESETS[args.preset];
if (!preset) throw new Error(`Unknown preset "${args.preset}"; use ${Object.keys(PRESETS).join(' or ')}`);
const size = Number(args.size ?? preset.size);
const quality = String(args.quality ?? preset.quality);
const out = resolve(args.out ?? join(here, preset.file));
const config = JSON.stringify({ ...preset.config, ...JSON.parse(args.config) });

const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.svg': 'image/svg+xml' };
const server = createServer(async (req, res) => {
  const file = normalize(join(root, decodeURIComponent(req.url.split('?')[0])));
  try {
    if (!file.startsWith(root)) throw new Error('outside root');
    const body = await readFile(file.endsWith('/') ? join(file, 'index.html') : file);
    res.setHeader('content-type', TYPES[extname(file)] ?? (file.endsWith('/') ? 'text/html' : 'application/octet-stream'));
    res.setHeader('cache-control', 'no-store');
    res.end(body);
  } catch {
    res.writeHead(404).end();
  }
});
await new Promise((done) => server.listen(args.serve ? 4300 : 0, '127.0.0.1', done));
const url = `http://127.0.0.1:${server.address().port}/social/christmas-tree/`;

if (args.serve) {
  console.log(`Preview: ${url}`);
} else {
  const { chromium } = createRequire(import.meta.url)('playwright');
  const browser = await chromium.launch();
  const frames = await mkdtemp(join(tmpdir(), 'kmd-tree-'));
  try {
    const open = async () => {
      const page = await browser.newPage();
      page.on('pageerror', (e) => console.error(e));
      await page.goto(`${url}?headless&config=${encodeURIComponent(config)}`);
      await page.waitForFunction(() => window.renderAt);
      return page;
    };
    const shoot = async (page, t, file) => {
      const png = await page.evaluate(([t, w]) => window.renderAt(t, w), [t, size]);
      await writeFile(file, Buffer.from(png.split(',')[1], 'base64'));
    };

    const first = await open();
    if (args.stills) {
      for (const t of args.stills.split(',')) await shoot(first, Number(t), out.replace(/\.\w+$/, `-${t}.png`));
    } else {
      const { fps, durationSec, width, height } = await first.evaluate(() => window.sceneConfig);
      if (100 % fps) throw new Error(`fps ${fps} is not exact in a GIF; use 10, 20, 25 or 50`);
      const total = Math.round(fps * durationSec);
      const name = (i) => join(frames, `${String(i).padStart(4, '0')}.png`);
      const pages = [first, ...(await Promise.all(Array.from({ length: Math.min(3, cpus().length - 1) }, open)))];
      let next = 0;
      await Promise.all(pages.map(async (page) => {
        for (let i = next++; i < total; i = next++) await shoot(page, i / total, name(i));
      }));
      const files = Array.from({ length: total }, (_, i) => name(i));
      const require = createRequire(import.meta.url);
      const binary = { darwin: 'macos/gifski', linux: 'debian/gifski', win32: 'windows/gifski.exe' }[process.platform];
      const gifski = join(dirname(require.resolve('gifski/package.json')), 'bin', binary);
      if (process.platform !== 'win32') await chmod(gifski, 0o755);
      execFileSync(gifski, ['--quiet', '--fps', String(fps), '--quality', quality, '--width', String(size), '--repeat', '0', '-o', out, ...files], { stdio: 'inherit' });

      const pixels = size * Math.round((size * height) / width) * total;
      console.log(`${out}: ${total} frames, ${((await stat(out)).size / 1e6).toFixed(1)} MB, ${(pixels / 1e6).toFixed(1)}M pixels`);
      if (pixels > LINKEDIN_MAX_PIXELS) console.warn('Over the reported LinkedIn GIF limit (36.15M pixels): use --preset linkedin for posting.');
    }
  } finally {
    await rm(frames, { recursive: true, force: true });
    await browser.close();
    server.close();
  }
}
