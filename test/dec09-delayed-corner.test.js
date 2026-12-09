import test from 'node:test';
import assert from 'node:assert/strict';
import {renderTacticDiagram} from '../src/tactic-visuals.js';
import {validateEdition} from '../src/publish.js';
import {briefings} from '../src/data.js';
const kind='delayed-corner-blitz-protection-commitment';
const item={title:'Johnson 지연 코너 블리츠',diagram:{kind}};
test('delayed corner diagram has three accessible, oriented stages and distinct actors',()=>{
 const html=renderTacticDiagram(item);
 assert.equal((html.match(/<svg /g)||[]).length,3);
 for(const action of ['tackle-chip','delayed-entry','opposite-pressure','qb-escape','corner-pursuit']) assert.ok(html.includes(`data-action="${action}"`),action);
 for(const name of ['Faalele','Sweat','Johnson','Bush','Lawrence']) assert.ok(html.includes(name),name);
 assert.equal((html.match(/<title /g)||[]).length,3);
 assert.equal((html.match(/<desc /g)||[]).length,3);
 assert.equal((html.match(/공격 ↑/g)||[]).length,3);
 assert.ok(html.includes('실제 정렬 재현 아님'));
 assert.ok(!html.includes('13:08'));
 assert.equal((html.match(/width:100%;max-width:100%;height:auto/g)||[]).length,3);
});
test('validated tactic supports the dedicated delayed corner kind without weakening unknown-kind checks',()=>{
 const edition=structuredClone(briefings.find(e=>e.tactics?.length));
 edition.tactics[0].diagram.kind=kind;
 assert.doesNotThrow(()=>validateEdition(edition));
 edition.tactics[0].diagram.kind='nonexistent-corner-kind';
 assert.throws(()=>validateEdition(edition),/unsupported/);
});
