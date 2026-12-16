import test from 'node:test';
import assert from 'node:assert/strict';
import {renderTacticDiagram} from '../src/tactic-visuals.js';
import {validateEdition} from '../src/publish.js';
import {briefings} from '../src/data.js';
import {chromium} from 'playwright';
import {generateStaticPages} from '../src/static-pages.js';
test('published clock-control lesson renders diagram before explained steps',()=>{
 const edition=briefings.find(e=>e.date==='2026-12-16');
 assert.ok(edition);
 const html=generateStaticPages([edition])['editions/2026-12-16/index.html'];
 assert.ok(html.includes('data-action="stop-before-goal"'));
 assert.ok(html.indexOf('data-action="stop-before-goal"')<html.indexOf('PLAY, STEP BY STEP'));
 assert.match(html,/전체 경기 하이라이트/);
 assert.doesNotMatch(edition.tactics[0].video.url,/[?&]t=/);
});
const kind='first-down-before-goal-clock-control';
const item={title:'퍼스트다운과 시간 관리',diagram:{kind}};
test('clock control separates LOS, gain line, stop area and goal',()=>{
 const html=renderTacticDiagram(item);
 assert.doesNotMatch(html,/diagram-fallback/);
 for(const key of ['scrimmage','line-to-gain','stop-before-goal','goal-line','next-sneak']) assert.ok(html.includes(`data-action="${key}"`));
 assert.match(html,/일반 개념도/);
});
test('clock control publication kind supported',()=>{
 const edition=structuredClone(briefings.find(e=>e.tactics?.length));
 edition.tactics[0].diagram.kind=kind;
 assert.doesNotThrow(()=>validateEdition(edition));
});
for(const width of [320,390]) test(`clock control readable within ${width}px`,async()=>{
 const browser=await chromium.launch({headless:true});
 try{
 const page=await browser.newPage({viewport:{width,height:700}});
 await page.setContent(renderTacticDiagram(item));
 const result=await page.evaluate(()=>{
 const svg=document.querySelector('svg'),r=svg.getBoundingClientRect();
 return {overflow:document.documentElement.scrollWidth>innerWidth,labels:[...svg.querySelectorAll('text')].every(t=>{const b=t.getBoundingClientRect();return b.left>=r.left&&b.right<=r.right&&b.top>=r.top&&b.bottom<=r.bottom;})};
 });
 assert.equal(result.overflow,false);assert.equal(result.labels,true);
 }finally{await browser.close();}
});
