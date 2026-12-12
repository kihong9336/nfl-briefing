import test from 'node:test';
import assert from 'node:assert/strict';
import {briefings} from '../src/data.js';
import {validateEdition} from '../src/publish.js';
import {renderTacticDiagram} from '../src/tactic-visuals.js';
const kind='zero-threat-quarters-screen-bait';
const tactic={...briefings.find(e=>e.tactics?.length).tactics[0],diagram:{kind,caption:'일반 개념도: 압박과 후퇴를 구분한다.'}};
test('zero threat diagram is accepted by publication validator',()=>{
 const edition=structuredClone(briefings.find(e=>e.sample===false)); edition.tactics=[tactic]; assert.doesNotThrow(()=>validateEdition(edition));
});
test('zero threat has three panels with eleven defenders each and separate rush/drop paths',()=>{
 const html=renderTacticDiagram(tactic); const panels=[...html.matchAll(/<svg[\s\S]*?<\/svg>/g)].map(m=>m[0]);
 assert.equal(panels.length,3);
 for(const panel of panels){assert.equal((panel.match(/diagram-player defense/g)||[]).length,11);assert.match(panel,/viewBox="0 0 320 320"/);assert.match(panel,/width:100%/);}
 assert.equal((panels[0].match(/data-action="rush"/g)||[]).length,7);
 assert.equal((panels[1].match(/data-action="rush"/g)||[]).length,5);
 assert.equal((panels[1].match(/data-action="drop"/g)||[]).length,2);
 assert.equal((panels[1].match(/data-zone="deep"/g)||[]).length,4);
 assert.equal((panels[2].match(/data-zone="deep"/g)||[]).length,2);
 assert.match(html,/Ponder/);assert.match(html,/Spillane/);assert.match(html,/Byard/);
 assert.match(html,/#ff5b68/);assert.match(html,/#78c8ff/);assert.match(html,/실제 좌표 재현 아님/);
 assert.match(html,/Cover-2/);assert.match(html,/스크린/);
});
