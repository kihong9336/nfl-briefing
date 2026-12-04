import test from 'node:test';
import assert from 'node:assert/strict';
import {briefings} from '../src/data.js';
import {renderTacticDiagram} from '../src/tactic-visuals.js';
import {validateEdition} from '../src/publish.js';
const item={title:'토스와 선행 블록',diagram:{kind:'toss-pull-lead-hurdle'}};
test('toss diagram has three sequential panels and sourced roles',()=>{
 const html=renderTacticDiagram(item);
 for(const label of ['Mahomes','Walker','Benson','McDuffie','피치','선행 블록','마무리','5-yard TD']) assert.ok(html.includes(label),label);
 assert.equal((html.match(/<svg /g)||[]).length,3);
 assert.doesNotMatch(html,/diagram-fallback|4:53|9-yard/);
 assert.match(html,/실제.*재현.*아님/);
});
test('toss diagram uses responsive viewboxes and escaped title',()=>{
 const html=renderTacticDiagram({...item,title:'<unsafe>'});
 assert.equal((html.match(/viewBox="0 0 320 190"/g)||[]).length,3);
 assert.equal((html.match(/width:100%;max-width:100%;height:auto/g)||[]).length,3);
 assert.doesNotMatch(html,/<unsafe>/);
});
test('publication accepts dedicated toss diagram',()=>{
 const edition=structuredClone(briefings.find(e=>e.sample===false&&e.tactics.length));
 edition.tactics[0].diagram.kind=item.diagram.kind;
 assert.doesNotThrow(()=>validateEdition(edition));
});
