import test from 'node:test';
import { chromium } from 'playwright';
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { briefings } from '../src/data.js';
import { validateEdition } from '../src/publish.js';
import { renderTacticDiagram } from '../src/tactic-visuals.js';
const kind = 'heavy-to-empty-matchup';
test('heavy-to-empty renders three mobile-width concept panels, not invented routes', () => {
  const html = renderTacticDiagram({title:'Kelce <test>', diagram:{kind}});
  assert.equal((html.match(/<svg /g)||[]).length, 3);
  assert.match(html, /Kelce &lt;test&gt;/);
  assert.match(html, /Bailey/);
  assert.match(html, /3TE/);
  assert.match(html, /8야드/);
  assert.match(html, /실제 좌표 재현 아님/);
  assert.equal((html.match(/viewBox="0 0 320 190"/g)||[]).length, 3);
  assert.equal((html.match(/width:100%;max-width:100%/g)||[]).length, 3);
  assert.doesNotMatch(html, /diagram-fallback/);
});
test('publication validator accepts heavy-to-empty kind with fully formed tactic', () => {
  const edition = structuredClone(briefings.find(e => e.sample === false && e.tactics.length));
  edition.tactics[0].diagram.kind = kind;
  assert.doesNotThrow(() => validateEdition(edition));
});
for (const width of [320, 390]) test(`heavy-to-empty SVG labels fit ${width}px without overlap`, async () => {
  const browser = await chromium.launch({headless:true});
  try {
    const page = await browser.newPage({viewport:{width,height:1000}});
    await page.setContent(`<style>${readFileSync(new URL('../styles.css',import.meta.url),'utf8')}</style>${renderTacticDiagram({title:'Kelce 매치업',diagram:{kind}})}`);
    const failures = await page.evaluate(() => {
      const errors=[];
      if(document.documentElement.scrollWidth > innerWidth) errors.push('page overflow');
      for(const svg of document.querySelectorAll('svg')) {
        const s=svg.getBoundingClientRect();
        const labels=[...svg.querySelectorAll('text')].map(t=>({text:t.textContent,r:t.getBoundingClientRect()}));
        for(const {text,r} of labels) if(r.left < s.left-1 || r.right > s.right+1 || r.top < s.top-1 || r.bottom > s.bottom+1) errors.push('outside: '+text);
        labels.forEach((a,i)=>labels.slice(i+1).forEach(b=>{if(a.r.left<b.r.right && b.r.left<a.r.right && a.r.top<b.r.bottom && b.r.top<a.r.bottom) errors.push('overlap: '+a.text+' / '+b.text);}));
      }
      return errors;
    });
    assert.deepEqual(failures,[]);
  } finally { await browser.close(); }
});
