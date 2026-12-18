import test from 'node:test';
import assert from 'node:assert/strict';
import {renderTacticDiagram} from '../src/tactic-visuals.js';
import {validateEdition} from '../src/publish.js';
import {briefings} from '../src/data.js';
import {chromium} from 'playwright';
const kind='motion-away-outside-zone-exchange';
const item={title:'모션과 반대편 아웃사이드 존',diagram:{kind}};
test('motion-away diagram distinguishes opposite directions, exchange and gap',()=>{
 const html=renderTacticDiagram(item);
 assert.doesNotMatch(html,/diagram-fallback/);
 for(const action of ['motion-right','run-left','safety-down','defender-replace','open-gap']) assert.ok(html.includes(`data-action="${action}"`));
 assert.match(html,/일반 개념도/);
 assert.match(html,/M70 140H250/);
 assert.match(html,/M180 470H65/);
});
test('motion-away diagram allowed by publication validation',()=>{
 const edition=structuredClone(briefings.find(e=>e.tactics?.length));
 edition.tactics[0].diagram.kind=kind;
 assert.doesNotThrow(()=>validateEdition(edition));
});
for(const width of [320,390]) test(`motion-away labels fit without overlaps at ${width}px`,async()=>{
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
