import test from 'node:test';
import assert from 'node:assert/strict';
import {renderTacticDiagram} from '../src/tactic-visuals.js';
import {validateEdition} from '../src/publish.js';
import {briefings} from '../src/data.js';
import {chromium} from 'playwright';
import fs from 'node:fs';
const kind='cross-dog-creeper-rb-center';
for (const width of [320,390]) test(`cross dog fits ${width}px with separated player labels`,async()=>{
 const browser=await chromium.launch({headless:true});
 try {
 const page=await browser.newPage({viewport:{width,height:900}});
 const css=fs.readFileSync(new URL('../styles.css',import.meta.url),'utf8');
 await page.setContent(`<style>${css}</style>${renderTacticDiagram({title:'교차 압박',diagram:{kind}})}`);
 const result=await page.evaluate(()=>({overflow:document.documentElement.scrollWidth>innerWidth,panels:[...document.querySelectorAll('svg')].map(svg=>{
 const texts=[...svg.querySelectorAll('text')].map(e=>e.getBoundingClientRect());
 return texts.every((a,i)=>texts.slice(i+1).every(b=>a.right<=b.left||b.right<=a.left||a.bottom<=b.top||b.bottom<=a.top));
 })}));
 assert.equal(result.overflow,false); assert.deepEqual(result.panels,[true,true,true]);
 } finally {await browser.close();}
});
test('cross dog preserves RB center and two LB roles in three responsive panels',()=>{
 const h=renderTacticDiagram({title:'교차 압박',diagram:{kind}});
 assert.equal((h.match(/data-panel=/g)||[]).length,3);
 for(const s of ['Cashman','Eric Wilson','Jared Wilson','Stevenson','cross-cashman','cross-wilson','center-protection','rb-protection','left-edge-drop','right-edge-drop','실제 정렬 재현 아님']) assert.ok(h.includes(s),s);
 assert.equal((h.match(/viewBox="0 0 320 360"/g)||[]).length,3);
 assert.match(h,/width:100%/); assert.doesNotMatch(h,/해당 장면 바로|[?&]t=/);
});
test('cross dog diagram passes edition validation',()=>{
 const e=structuredClone(briefings.find(e=>e.tactics.length));
 e.tactics[0].diagram={kind,caption:'일반 개념도이며 실제 정렬의 재현이 아니다.'};
 assert.doesNotThrow(()=>validateEdition(e));
});
