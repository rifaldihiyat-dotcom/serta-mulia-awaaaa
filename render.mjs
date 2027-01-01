// node render.mjs stills 2,10.3,18.2,26.5,45.5,52.5,69,88.2,93.5,98,101.6
// node render.mjs video [workers]
import { createRequire } from 'module';
import { spawn, spawnSync } from 'child_process';
import { pathToFileURL } from 'url';
import { resolve } from 'path';
import { mkdirSync, writeFileSync, existsSync } from 'fs';
import os from 'os';

const require = createRequire('C:/Users/rifal/AppData/Roaming/npm/node_modules/hyperframes/package.json');
const puppeteer = require('puppeteer-core');

const FPS = 30, DUR = 102.0, SONG_OFFSET = 2.60, N = Math.round(FPS * DUR);
const OUT = 'out/serta_mulia_awaaaa.mp4';
const [mode = 'stills', arg = '2,10.3,18.2,26.5,36,45.5,52.5,69,73.5,88.2,95.5,101.6', arg2] = process.argv.slice(2);

async function openPage(renderMode = true) {
  const browser = await puppeteer.launch({
    executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
    headless: 'new',
    args: ['--allow-file-access-from-files', '--hide-scrollbars'],
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 1080, height: 1920 });
  const url = pathToFileURL(resolve('index.html')).href + (renderMode ? '?render=1' : '');
  await page.goto(url, { waitUntil: 'load' });
  await page.evaluate(() => window.ready);
  return { browser, page, cdp: await page.createCDPSession() };
}

if (mode === 'preshow') {
  mkdirSync('out', { recursive: true });
  const { browser, page } = await openPage(false);
  await page.screenshot({ path: 'out/still_preshow.png' });
  await browser.close();
} else if (mode === 'stills') {
  mkdirSync('out', { recursive: true });
  const { browser, page } = await openPage(true);
  const view = await page.$('#view');
  for (const t of arg.split(',').map(Number)) {
    await page.evaluate(t => window.renderAt(t), t);
    await view.screenshot({ path: `out/still_${t.toFixed(2)}.png` });
  }
  await browser.close();
} else if (mode === 'worker') {
  const [idx, count] = [+arg, +arg2];
  const { browser, page, cdp } = await openPage(true);
  for (let f = idx; f < N; f += count) {
    const file = `out/frames/f_${String(f).padStart(5, '0')}.jpg`;
    if (existsSync(file)) continue;
    await page.evaluate(t => window.renderAt(t), f / FPS);
    const { data } = await cdp.send('Page.captureScreenshot', { format: 'jpeg', quality: 93, optimizeForSpeed: true });
    writeFileSync(file, Buffer.from(data, 'base64'));
  }
  await browser.close();
} else {
  mkdirSync('out/frames', { recursive: true });
  const K = +(arg !== '2,10.3,18.2,26.5,36,45.5,52.5,69,73.5,88.2,95.5,101.6' ? arg : Math.max(2, os.cpus().length - 2));
  console.log(`rendering ${N} frames with ${K} workers`);
  const t0 = Date.now();
  await Promise.all([...Array(K)].map((_, i) => new Promise(r =>
    spawn(process.execPath, ['render.mjs', 'worker', String(i), String(K)], { stdio: 'inherit' }).on('close', r))));
  console.log(`frames done in ${((Date.now() - t0) / 1000).toFixed(0)}s, encoding`);
  spawnSync('ffmpeg', ['-v', 'error', '-y',
    '-framerate', String(FPS), '-i', 'out/frames/f_%05d.jpg',
    '-ss', String(SONG_OFFSET), '-t', String(DUR), '-i', 'assets/audio/serta-mulia.mp3',
    '-af', `afade=t=in:d=0.35,afade=t=out:st=${DUR - 2.2}:d=2.2`,
    '-map', '0:v', '-map', '1:a', '-c:v', 'libx264', '-preset', 'medium', '-crf', '20', '-pix_fmt', 'yuv420p',
    '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', OUT], { stdio: 'inherit' });
  console.log('done', OUT);
}
