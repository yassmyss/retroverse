import {createRequire} from 'node:module'; const {chromium}=createRequire(import.meta.url)('playwright');
import assert from 'node:assert/strict';
import path from 'node:path';
import os from 'node:os';
import {fileURLToPath,pathToFileURL} from 'node:url';
const here=path.dirname(fileURLToPath(import.meta.url));
const browser=await chromium.launch({...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{}),headless:true,args:['--no-sandbox']});
const page=await browser.newPage({viewport:{width:1440,height:1000}}); const errors=[];
page.on('pageerror',e=>errors.push(String(e)));
await page.goto(pathToFileURL(path.join(here,'index.html')).href);
await page.locator('.game-card').first().waitFor();
assert.equal(await page.locator('.game-card').count(),8);
await page.screenshot({path:path.join(os.tmpdir(),'retroverse-home.png'),fullPage:true});
for(let era of ['70','80','90','all']){await page.locator('[data-era="'+era+'"]').click();assert.equal(await page.locator('.game-card').count(),({70:2,80:4,90:2,all:8})[era])}
for(let i=0;i<8;i++){if(i===5)await page.locator('#credits').click();await page.locator('.game-card').nth(i).click();await page.locator('#start-game').click();await page.keyboard.down('ArrowRight');await page.keyboard.down('Space');await page.waitForTimeout(300);await page.keyboard.up('ArrowRight');await page.keyboard.up('Space');await page.locator('#pause').click();assert.equal(await page.locator('#resume').count(),1);await page.locator('#resume').click();await page.waitForTimeout(100);if(i===6)await page.screenshot({path:path.join(os.tmpdir(),'retroverse-fight.png')});await page.locator('#back-home').click();assert.equal(await page.locator('.game-card').count(),8)}
await page.locator('[data-nav="trophies"]').first().click();assert.equal(await page.locator('.badge-card').count(),12);assert.ok(await page.locator('.unlocked').count()>=2);
const saved=await page.evaluate(()=>JSON.parse(localStorage.getItem('retroverse-v1')));assert.equal(saved.plays,8);assert.equal(Object.keys(saved.stats).length,8);
await page.reload();assert.equal(await page.locator('#stat-plays').textContent(),'08');
assert.deepEqual(errors,[]);
await page.setViewportSize({width:390,height:844});await page.screenshot({path:path.join(os.tmpdir(),'retroverse-mobile.png'),fullPage:true});assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),390);
console.log('PASS: 8 games launch, move, pause, resume, return; filter, medals, local save, mobile layout and no runtime errors.');
await browser.close();
