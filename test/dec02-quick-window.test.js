import test from 'node:test';
import assert from 'node:assert/strict';
import { briefings } from '../src/data.js';
import { validateEdition } from '../src/publish.js';
import { renderTacticDiagram } from '../src/tactic-visuals.js';
const tactic = { ...briefings.find(e=>e.tactics?.length)?.tactics[0], diagram:{kind:'quick-pass-window-decision',caption:'일반 개념도 · 실제 선수 정렬의 재현이 아닙니다.'}};
test('quick window diagram is supported by publication validator',()=>{
 const edition=structuredClone(briefings.find(e=>e.sample===false)); edition.tactics=[tactic];
 assert.doesNotThrow(()=>validateEdition(edition));
});
test('quick window shows three accessible responsive panels without invented pass or clock',()=>{
 const html=renderTacticDiagram(tactic);
 assert.equal((html.match(/data-panel=/g)||[]).length,3);
 assert.equal((html.match(/role="img"/g)||[]).length,3);
 for(const token of ['공격 ↑','5야드','스크리미지','window-open','window-narrow','qb-hold','실제 정렬 재현 아님','width:100%;max-width:100%;height:auto']) assert.ok(html.includes(token),token);
 assert.doesNotMatch(html,/data-action="(?:completed-pass|interception|sack)"|[?&]t=|\d초/);
});
