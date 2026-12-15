import test from 'node:test';
import assert from 'node:assert/strict';
import { renderTacticDiagram } from '../src/tactic-visuals.js';
import { validateEdition } from '../src/publish.js';
import { briefings } from '../src/data.js';
import { chromium } from 'playwright';
const kind = 'rb-direct-snap-left-guard';
test('RB direct snap diagram distinguishes snap and run without inventing formation', () => {
 const html = renderTacticDiagram({title:'Tuten 직접 스냅',diagram:{kind}});
 assert.doesNotMatch(html,/diagram-fallback/);
 assert.match(html,/viewBox="0 0 320 300"/);
 assert.match(html,/width:100%;max-width:100%;height:auto/);
 assert.match(html,/data-action="direct-snap"[^>]*stroke-dasharray=/);
 assert.match(html,/data-action="left-guard-run"/);
 assert.match(html,/3rd-and-1/);
 assert.match(html,/PIT 5/);
 assert.match(html,/Q2 1:10/);
 assert.doesNotMatch(html,/data-role="(?:QB|defender|blocker)"/);
});
test('RB direct snap kind passes publication validation', () => {
 const edition = structuredClone(briefings.find(e=>e.tactics?.length));
 edition.tactics[0].diagram.kind = kind;
 assert.doesNotThrow(()=>validateEdition(edition));
});
for (const width of [320,390]) test(`RB direct snap fits ${width}px with all labels inside SVG`, async () => {
 const browser = await chromium.launch({headless:true});
 try {
  const page = await browser.newPage({viewport:{width,height:700}});
  await page.setContent(renderTacticDiagram({title:'Tuten 직접 스냅',diagram:{kind}}));
  const result = await page.evaluate(() => {
   const svg=document.querySelector('svg'), rect=svg.getBoundingClientRect();
   return {overflow:document.documentElement.scrollWidth>innerWidth,
    labelsInside:[...svg.querySelectorAll('text')].every(t=>{const b=t.getBoundingClientRect();return b.left>=rect.left && b.right<=rect.right && b.top>=rect.top && b.bottom<=rect.bottom;})};
  });
  assert.equal(result.overflow,false);
  assert.equal(result.labelsInside,true);
 } finally {await browser.close();}
});
