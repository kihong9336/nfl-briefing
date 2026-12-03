import test from 'node:test';
import assert from 'node:assert/strict';
import { briefings } from '../src/data.js';
import { renderTacticDiagram } from '../src/tactic-visuals.js';
import { validateEdition } from '../src/publish.js';
const item = {title:'20 personnel 패스 선택',diagram:{kind:'two-back-shotgun-pass-options'}};
test('20 personnel shows eleven offensive players and no TE',()=>{
 const html=renderTacticDiagram(item);
 assert.equal((html.match(/diagram-player offense/g)||[]).length,11);
 assert.equal((html.match(/>RB</g)||[]).length,2);
 assert.equal((html.match(/>WR</g)||[]).length,3);
 assert.equal((html.match(/>TE</g)||[]).length,0);
 assert.match(html,/샷건/);
});
test('protection and release are separate keyboard-accessible choices',()=>{
 const html=renderTacticDiagram(item);
 assert.match(html,/<details[^>]*><summary>.*보호/);
 assert.match(html,/<details[^>]*><summary>.*릴리스/);
 assert.match(html,/서로 다른 선택/);
 assert.match(html,/수비.*인계/);
 assert.match(html,/width:100%;max-width:100%;height:auto/);
 assert.doesNotMatch(html,/diagram-fallback/);
});
test('publication accepts new two-back diagram',()=>{
 const edition=structuredClone(briefings.find(e=>e.sample===false && e.tactics.length));
 edition.tactics[0].diagram.kind=item.diagram.kind;
 assert.doesNotThrow(()=>validateEdition(edition));
});
