import test from 'node:test';
import assert from 'node:assert/strict';
import {renderTacticDiagram} from '../src/tactic-visuals.js';
import {validateEdition} from '../src/publish.js';
import {briefings} from '../src/data.js';
import {chromium} from 'playwright';
const kind='cover-zero-quick-release-yac';
const item={title:'Cover 0 빠른 패스와 추격',diagram:{kind}};
test('Cover zero shows pressure, quick release and pursuit without a deep safety',()=>{
 const html=renderTacticDiagram(item);
 assert.doesNotMatch(html,/diagram-fallback/);
 for(const action of ['pressure','quick-release','advance','pursuit']) assert.ok(html.includes(`data-action="${action}"`));
 assert.match(html,/깊은 도움 수비 없음/);
 assert.match(html,/일반 개념도/);
 assert.doesNotMatch(html,/>S<|73.*YAC/);
});
test('Cover zero publication validation accepts supported diagram',()=>{
 const edition=structuredClone(briefings.find(e=>e.tactics?.length));
 edition.tactics[0].diagram.kind=kind;
 assert.doesNotThrow(()=>validateEdition(edition));
});
for(const width of [320,390]) test(`Cover zero labels fit at ${width}px`,async()=>{
 const browser=await chromium.launch({headless:true});
 try {
 const page=await browser.newPage({viewport:{width,height:800}});
 await page.setContent(renderTacticDiagram(item));
 const result=await page.evaluate(()=>{
 const svg=document.querySelector('svg'); if(!svg)return null;
 const r=svg.getBoundingClientRect(),boxes=[...svg.querySelectorAll('text')].map(t=>t.getBoundingClientRect());
 return {overflow:document.documentElement.scrollWidth>innerWidth,bounds:boxes.every(b=>b.left>=r.left&&b.right<=r.right&&b.top>=r.top&&b.bottom<=r.bottom),overlap:boxes.some((a,i)=>boxes.slice(i+1).some(b=>a.left<b.right&&a.right>b.left&&a.top<b.bottom&&a.bottom>b.top))};
 });
 assert.deepEqual(result,{overflow:false,bounds:true,overlap:false});
 } finally {await browser.close();}
});
