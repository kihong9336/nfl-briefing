import test from 'node:test';
import assert from 'node:assert/strict';
import {renderTacticDiagram} from '../src/tactic-visuals.js';
import {validateEdition} from '../src/publish.js';
import {briefings} from '../src/data.js';
import {chromium} from 'playwright';
import {generateStaticPages} from '../src/static-pages.js';
test('December 19 published tactic includes its diagram before steps in static HTML',()=>{
 const e=briefings.find(e=>e.date==='2026-12-19');
 assert.ok(e);
 const html=generateStaticPages([e])['editions/2026-12-19/index.html'];
 assert.ok(html.includes('data-action="hurdle"'));
 assert.ok(html.indexOf('data-action="hurdle"')<html.indexOf('class="play-steps"'));
 assert.ok(html.includes(e.tactics[0].source.url));
});
const kind='pat-hurdle-block-return';
const item={title:'추가점 블록과 수비 리턴',diagram:{kind}};
test('PAT diagram separates approach, hurdle, block and return without invented distances',()=>{
 const html=renderTacticDiagram(item);
 assert.doesNotMatch(html,/diagram-fallback/);
 for(const action of ['approach','hurdle','kick-block','return','pursuit']) assert.ok(html.includes(`data-action="${action}"`));
 assert.match(html,/일반 개념도/); assert.doesNotMatch(html,/90\.17|야드선/);
});
test('PAT diagram accepted without a video',()=>{
 const e=structuredClone(briefings.find(e=>e.tactics?.length));
 e.tactics[0].diagram.kind=kind; delete e.tactics[0].video;
 assert.doesNotThrow(()=>validateEdition(e));
});
for(const width of [320,390]) test(`PAT labels fit at ${width}px`,async()=>{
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
