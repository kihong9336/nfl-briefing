import test from 'node:test';
import assert from 'node:assert/strict';
import { renderTacticDiagram } from '../src/tactic-visuals.js';
import { validateEdition } from '../src/publish.js';
import { briefings } from '../src/data.js';
const kinds=['cover-zero-seven-v-six-go','redzone-zone-passoff-receiver-bait'];
for(const kind of kinds) test(`December 14 diagram ${kind}`,()=>{
 const html=renderTacticDiagram({title:'전술 관계 개념도',diagram:{kind}});
 assert.match(html,/viewBox="0 0 720 430"/);
 assert.match(html,/width:100%/);
 assert.doesNotMatch(html,/diagram-fallback/);
 assert.match(html,/data-action=/);
 assert.match(html,/개념도/);
 const edition=structuredClone(briefings.find(e=>e.tactics?.length));
 edition.tactics[0].diagram.kind=kind;
 assert.doesNotThrow(()=>validateEdition(edition));
});
test('Cover zero distinguishes seven rushers and six protectors',()=>{
 const html=renderTacticDiagram({diagram:{kind:kinds[0]}});
 assert.equal((html.match(/data-role="rusher"/g)||[]).length,7);
 assert.equal((html.match(/data-role="protector"/g)||[]).length,6);
 assert.match(html,/깊은 도움 없음/);
 assert.match(html,/data-action="go-return"/);
});
test('Passoff keeps Cook in zone rather than tracking Rice',()=>{
 const html=renderTacticDiagram({diagram:{kind:kinds[1]}});
 for(const action of ['rice-through','zone-handoff','cook-stay','qb-retreat','mafe-pressure']) assert.ok(html.includes(`data-action="${action}"`));
});
