#!/usr/bin/env node
/**
 * 由 public/og-default.svg 渲染出 1200×630 的 public/og.png。
 *
 * 用法：node scripts/generate-og.mjs
 *
 * 使用 ~/.dsh/bin/headless-chrome（Playwright 缓存的 Chromium headless shell），
 * 不启动日常 Chrome，也不覆盖 HOME。
 */
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { homedir, tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const svgPath = join(root, 'public', 'og-default.svg');
const outPath = join(root, 'public', 'og.png');
const chrome = join(homedir(), '.dsh', 'bin', 'headless-chrome');

const svg = readFileSync(svgPath, 'utf8');
const html = `<!doctype html>
<html>
  <head>
    <meta charset="utf-8" />
    <style>
      html, body { margin: 0; padding: 0; background: #FAF8F4; }
      svg { display: block; width: 1200px; height: 630px; }
    </style>
  </head>
  <body>
${svg}
  </body>
</html>
`;

const tmp = mkdtempSync(join(tmpdir(), 'asanshi-og-'));
const htmlPath = join(tmp, 'og.html');
try {
  writeFileSync(htmlPath, html);
  execFileSync(
    chrome,
    [
      '--window-size=1200,630',
      '--hide-scrollbars',
      '--default-background-color=FAF8F4FF',
      `--screenshot=${outPath}`,
      `file://${htmlPath}`,
    ],
    { stdio: 'inherit' }
  );
} finally {
  rmSync(tmp, { recursive: true, force: true });
}

console.log(`wrote ${outPath}`);
