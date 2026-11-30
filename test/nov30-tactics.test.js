import test from 'node:test';
import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {briefings} from '../src/data.js';
import {validateEdition} from '../src/publish.js';
import {renderTacticDiagram} from '../src/tactic-visuals.js';
const tactic={title:'Hollins의 카운터 핫 WR 블러프 해제',diagram:{kind:'counter-hot-wr-bluff-release',caption:'일반 역할 개념도이며 실제 정렬 재현이 아니다.'}};
test('WR counter hot uses three responsive role panels, not a TE crossing',()=>{
 const html=renderTacticDiagram(tactic);
 assert.equal((html.match(/data-step=/g)||[]).length,3);
 for(const action of ['guard-pull','run-fake','wr-bluff','defense-reaction','wr-release','qb-pass']) assert.ok(html.includes(`data-action="${action}"`),action);
 assert.match(html,/WR/);assert.doesNotMatch(html,/te-cross|TE 크로싱|Cover-3/);
 assert.match(html,/실제 정렬 재현 아님/);assert.match(html,/width:100%/);
 assert.match(html,/stroke-dasharray="3 5"/);assert.match(html,/stroke-dasharray="10 7"/);
});
test('publication validation accepts WR bluff-release diagram',()=>{
 const e=structuredClone(briefings.find(e=>e.tactics.length));
 e.tactics[0].diagram=tactic.diagram;
 assert.doesNotThrow(()=>validateEdition(e));
});
test('WR role panels fit 320px with nonoverlapping labels',async()=>{
 const browser=await chromium.launch({headless:true});
 try {
  const page=await browser.newPage({viewport:{width:320,height:1000}});
  await page.setContent(renderTacticDiagram(tactic));
  const result=await page.evaluate(()=>({overflow:document.documentElement.scrollWidth>320,panels:[...document.querySelectorAll('svg[data-step]')].map(svg=>{
   const labels=[...svg.querySelectorAll('text')].map(e=>e.getBoundingClientRect());
   return labels.every((a,i)=>labels.slice(i+1).every(b=>a.right<=b.left||a.left>=b.right||a.bottom<=b.top||a.top>=b.bottom));
  })}));
  assert.equal(result.overflow,false);assert.deepEqual(result.panels,[true,true,true]);
 } finally {await browser.close();}
});
