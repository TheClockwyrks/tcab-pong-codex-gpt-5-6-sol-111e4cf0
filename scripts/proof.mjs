import { chromium } from 'playwright';
import { mkdir, rename } from 'node:fs/promises';

await mkdir('proof', { recursive: true });
const browser = await chromium.launch({ headless: true, args: ['--no-sandbox'] });
const errors = [];

const context = await browser.newContext({ viewport: { width: 1280, height: 720 } });
const page = await context.newPage();
page.on('console', msg => { if (msg.type() === 'error') errors.push(msg.text()); });
page.on('pageerror', err => errors.push(err.message));
await page.goto('http://127.0.0.1:4173', { waitUntil: 'networkidle' });
await page.screenshot({ path: 'proof/title.png' });

await page.evaluate(() => {
  __carom.reset({ seed: 20260815 });
  __carom.startMatch('versus');
  __carom.serve();
  __carom.setPaddle('left', { cy: 350, vy: 0 });
  __carom.setPaddle('right', { cy: 390, vy: 0 });
  __carom.setScore(7, 6);
  __carom.setBall(0, { x: 700, y: 330, vx: 720, vy: 135, spin: 420 });
  __carom.step(16);
});
await page.screenshot({ path: 'proof/gameplay.png' });

await page.evaluate(() => {
  __carom.reset({ seed: 9 });
  __carom.startMatch('versus');
  __carom.serve();
  __carom.setScore(10, 4);
  __carom.setBall(0, { x: 1279, y: 350, vx: 800, vy: 0, spin: 0 });
  __carom.step(1);
});
const end = await page.evaluate(() => __carom.snapshot());
if (end.screen !== 'matchover' || end.winner !== 'left') throw new Error('Match-over scenario failed');
await page.screenshot({ path: 'proof/game-over.png' });
await context.close();

const videoContext = await browser.newContext({ viewport: { width: 1280, height: 720 }, recordVideo: { dir: 'proof/.video', size: { width: 1280, height: 720 } } });
const videoPage = await videoContext.newPage();
await videoPage.goto('http://127.0.0.1:4173', { waitUntil: 'networkidle' });
await videoPage.evaluate(() => {
  __carom.reset({ seed: 42 });
  __carom.startMatch('versus');
  __carom.serve();
  __carom.setPaddle('left', { cy: 360, vy: 0 });
  __carom.setPaddle('right', { cy: 360, vy: 0 });
  __carom.setBall(0, { x: 640, y: 360, vx: 820, vy: 0, spin: 0 });
  __carom.setAutoStep(true);
});
await videoPage.waitForTimeout(6500);
const video = videoPage.video();
await videoPage.close();
await video.saveAs('proof/rally.webm');
await videoContext.close();
await browser.close();

if (errors.length) throw new Error(`Browser errors:\n${errors.join('\n')}`);
console.log(JSON.stringify({ end, errors, proof: 'complete' }, null, 2));
