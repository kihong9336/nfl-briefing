import test from 'node:test';
import assert from 'node:assert/strict';
import { briefings } from '../src/data.js';
import { validateEdition } from '../src/publish.js';
import { renderTacticDiagram } from '../src/tactic-visuals.js';
import { renderIntegratedTactic } from '../src/tactic-reading-flow.js';
const tactic = { ...structuredClone(briefings.find(e=>e.tactics?.length).tactics[0]), title:'Williams–Odunze 깊은 표적 연결', diagram:{kind:'scramble-right-deep-target',caption:'일반 개념도 · 실제 정렬 재현 아님'} };
test('December 13 scramble diagram is accepted by publication validator',()=>{
 const edition=structuredClone(briefings.find(e=>e.sample===false)); edition.tactics=[tactic];
 assert.doesNotThrow(()=>validateEdition(edition));
});
test('December 13 integrated lesson renders diagram before explanatory steps',()=>{
 const html=renderIntegratedTactic({...tactic,narrativeMode:'integrated'});
 assert.ok(html.indexOf('data-action="deep-target"')>=0);
 assert.ok(html.indexOf('data-action="deep-target"')<html.indexOf('class="play-steps"'));
});
test('December 13 diagram distinguishes escape, deep target and pass without invented alignment',()=>{
 const html=renderTacticDiagram(tactic);
 for(const key of ['qb-right','deep-target','deep-pass']) assert.ok(html.includes(`data-action="${key}"`));
 assert.match(html,/Odunze/); assert.match(html,/일반 개념도/);
 assert.doesNotMatch(html,/Latu|Chism|[?&]t=/);
 assert.match(html,/viewBox="0 0 720 430"/); assert.match(html,/width:100%/);
 assert.match(html,/①/); assert.match(html,/②/); assert.match(html,/③/);
});
