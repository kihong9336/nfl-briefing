import test from 'node:test';
import assert from 'node:assert/strict';
import { renderTacticDiagram } from '../src/tactic-visuals.js';
import { validateEdition } from '../src/publish.js';
import { briefings } from '../src/data.js';
const tactic = { ...briefings.find(e => e.tactics.length)?.tactics[0], title:'맨 위장에서 존으로 전환하는 수비', diagram:{kind:'disguised-man-to-cover3-double-slants',caption:'구단 기자 설명에 따른 일반 개념도입니다.'} };
test('Dec30 diagram keeps safety on Douglas and nickel on Doubs',()=>{
 const svg=renderTacticDiagram(tactic);
 for(const token of ['<svg','viewBox="0 0 320 760"','data-phase="motion"','data-phase="zone"','data-phase="sack"','data-action="safety-douglas"','data-action="nickel-doubs"','깊은 3구역','DeVito','Douglas','Doubs']) assert.ok(svg.includes(token),token);
 assert.ok(!svg.includes('diagram-fallback'));
});
test('Dec30 dedicated diagram is accepted by edition validation',()=>{
 const edition=structuredClone(briefings.find(e=>e.sample===false));
 edition.tactics=[tactic];
 assert.doesNotThrow(()=>validateEdition(edition));
});
test('Dec30 diagram escapes user-visible title',()=>{
 assert.ok(renderTacticDiagram({...tactic,title:'<unsafe>'}).includes('&lt;unsafe&gt;'));
});
