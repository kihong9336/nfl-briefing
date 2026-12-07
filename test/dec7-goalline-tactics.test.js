import test from 'node:test';
import assert from 'node:assert/strict';
import {briefings} from '../src/data.js';
import {renderTacticDiagram} from '../src/tactic-visuals.js';
import {validateEdition} from '../src/publish.js';
const item={title:'골라인의 두 길',diagram:{kind:'goal-line-low-drive-jump-split'}};
test('goal-line split shows three steps and distinct low/high roles without unrelated game details',()=>{
 const html=renderTacticDiagram(item);
 for(const text of ['DL','LB','QB','낮은 길','점프','아래쪽 선택']) assert.ok(html.includes(text),text);
 assert.equal((html.match(/<svg /g)||[]).length,3);
 assert.doesNotMatch(html,/diagram-fallback|Giants|Skattebo|Harbaugh|3:56/);
 assert.match(html,/실제.*재현.*아님/);
});
test('goal-line split is responsive and escapes supplied titles',()=>{
 const html=renderTacticDiagram({...item,title:'<unsafe>'});
 assert.equal((html.match(/viewBox="0 0 320 210"/g)||[]).length,3);
 assert.equal((html.match(/width:100%;max-width:100%;height:auto/g)||[]).length,3);
 assert.doesNotMatch(html,/<unsafe>/);
});
test('publication validates the dedicated goal-line split diagram',()=>{
 const edition=structuredClone(briefings.find(e=>e.sample===false&&e.tactics.length));
 edition.tactics[0].diagram.kind=item.diagram.kind;
 assert.doesNotThrow(()=>validateEdition(edition));
});
