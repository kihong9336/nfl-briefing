import test from 'node:test';
import assert from 'node:assert/strict';
import { renderTacticDiagram } from '../src/tactic-visuals.js';
import { validateEdition } from '../src/publish.js';
import { briefings } from '../src/data.js';
const tactic = {...briefings.find(e=>e.tactics.length).tactics[0], title:'칩 지연과 불러시로 보호 공간 축소',diagram:{kind:'chip-delay-bull-rush-pocket-collapse',caption:'기자 분석에 따른 일반 역할 개념도입니다.'}};
test('Dec31 chip bull rush shows three distinct accessible frames and only four actors',()=>{
 const html=renderTacticDiagram(tactic);
 for(const s of ['data-panel="1"','data-panel="2"','data-panel="3"','chip-contact','delayed-release','bull-rush','pocket-collapse','Gillotte','Kittle','Williams','Purdy','일반 개념도']) assert.ok(html.includes(s),s);
 assert.equal((html.match(/<summary/g)||[]).length,3);
 assert.equal((html.match(/<svg/g)||[]).length,3);
 assert.ok(!html.includes('diagram-fallback'));
 assert.ok(!html.includes('LB'));
});
test('Dec31 validator accepts dedicated kind',()=>{const e=structuredClone(briefings.find(e=>e.sample===false));e.tactics=[tactic];assert.doesNotThrow(()=>validateEdition(e));});
test('Dec31 title is escaped',()=>assert.ok(renderTacticDiagram({...tactic,title:'<unsafe>'}).includes('&lt;unsafe&gt;')));
