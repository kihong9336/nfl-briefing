import test from 'node:test';
import assert from 'node:assert/strict';
import { renderTacticDiagram } from '../src/tactic-visuals.js';
import { validateEdition } from '../src/publish.js';
import { briefings } from '../src/data.js';
import { chromium } from 'playwright';
import { readFileSync } from 'node:fs';
import { generateStaticPages } from '../src/static-pages.js';
const tactic = {...briefings.find(e=>e.tactics.length).tactics[0], title:'수직 진입 후 바깥으로 꺾는 코너 루트', diagram:{kind:'press-release-vertical-stem-corner', caption:'실제 선수 배치 재현이 아닌 코너 루트 일반 개념도'}};
test('Jan2 corner route has three mobile panels, release, stem and outside break',()=>{
 const html=renderTacticDiagram(tactic);
 for(const s of ['data-panel="1"','data-panel="2"','data-panel="3"','wr-release','vertical-stem','corner-break','forward-pass','일반 개념도','viewBox="0 0 320 340"']) assert.ok(html.includes(s),s);
 assert.equal((html.match(/<svg/g)||[]).length,3);
 assert.equal((html.match(/<summary/g)||[]).length,3);
 assert.equal((html.match(/diagram-player defense/g)||[]).length,3);
 assert.ok(!html.includes('diagram-fallback'));
 assert.ok(!html.includes('>S<'));
 assert.match(html,/data-action="forward-pass"[^>]*stroke-dasharray/);
 assert.match(html,/data-action="corner-break"[^>]*d="M170 180L270 80"/);
});
test('Jan2 validator accepts dedicated corner route kind',()=>{
 const e=structuredClone(briefings.find(e=>e.sample===false));e.tactics=[tactic];assert.doesNotThrow(()=>validateEdition(e));
});
test('Jan2 corner route escapes title',()=>assert.ok(renderTacticDiagram({...tactic,title:'<unsafe>'}).includes('&lt;unsafe&gt;')));
test('Jan2 published edition renders corner diagram before its explanation',()=>{
 const e=briefings.find(e=>e.date==='2027-01-02');
 const html=generateStaticPages([e])['editions/2027-01-02/index.html'];
 assert.ok(html.includes('data-action="corner-break"'));
 assert.ok(html.indexOf('class="tactic-figure"')<html.indexOf('class="play-steps"'));
});
for (const width of [320,390]) test(`Jan2 corner panels fit ${width}px and are keyboard operable`, async()=>{
 const browser=await chromium.launch();
 try {
  const page=await browser.newPage({viewport:{width,height:900}});
  await page.setContent(`<style>${readFileSync(new URL('../styles.css',import.meta.url),'utf8')}</style><main style="width:100%;padding:12px;box-sizing:border-box">${renderTacticDiagram(tactic)}</main>`);
  assert.equal(await page.locator('details[open]').count(),3);
  const bounds=await page.locator('svg').evaluateAll(nodes=>nodes.map(n=>({left:n.getBoundingClientRect().left,right:n.getBoundingClientRect().right})));
  assert.ok(bounds.every(b=>b.left>=0&&b.right<=width));
  const overflow=await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth);
  assert.equal(overflow,false);
  await page.locator('summary').first().focus();await page.keyboard.press('Enter');
  assert.equal(await page.locator('details[open]').count(),2);
 } finally { await browser.close(); }
});
