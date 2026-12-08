import test from 'node:test';
import assert from 'node:assert/strict';
import {briefings} from '../src/data.js';
import {renderTacticDiagram} from '../src/tactic-visuals.js';
import {validateEdition} from '../src/publish.js';
for (const kind of ['te-direct-snap-double-push','spill-overlap-run-fit']) {
 test(`${kind}: distinct three-step responsive concept diagram`,()=>{
  const html=renderTacticDiagram({title:'<unsafe>',diagram:{kind}});
  assert.equal((html.match(/<svg /g)||[]).length,3);
  assert.equal((html.match(/viewBox="0 0 320 210"/g)||[]).length,3);
  assert.equal((html.match(/width:100%;max-width:100%;height:auto/g)||[]).length,3);
  assert.match(html,/일반 개념도/);
  assert.doesNotMatch(html,/<unsafe>|diagram-fallback|Giants|Skattebo|3:56/);
  if(kind==='te-direct-snap-double-push') for(const term of ['TE','OL1','OL2','직접 스냅','전방 블록','구령']) assert.ok(html.includes(term),term);
  else for(const term of ['EDGE','S','RB','안쪽 압축','바깥 지원','stroke-dasharray','marker-end']) assert.ok(html.includes(term),term);
 });
 test(`${kind}: publication accepts supported concept`,()=>{
  const ed=structuredClone(briefings.find(e=>e.sample===false&&e.tactics.length));
  ed.tactics[0].diagram.kind=kind;
  assert.doesNotThrow(()=>validateEdition(ed));
 });
}
