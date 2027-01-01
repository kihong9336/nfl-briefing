import test from 'node:test';
import assert from 'node:assert/strict';
import {renderTacticDiagram} from '../src/tactic-visuals.js';
import {validateEdition} from '../src/publish.js';
import {briefings} from '../src/data.js';
const tactic={title:'오른쪽 스크린 뒤 왼쪽으로 방향 전환',diagram:{kind:'wr-screen-cutback-lead-block'}};
test('WR screen cutback has three responsive steps and no RB substitution',()=>{
 const html=renderTacticDiagram(tactic);
 assert.equal((html.match(/data-panel=/g)||[]).length,3);
 assert.equal((html.match(/viewBox="0 0 320 340"/g)||[]).length,3);
 for(const action of ['short-right-pass','left-cutback','lead-block','pursuit-lane']) assert.ok(html.includes(`data-action="${action}"`));
 assert.match(html,/>WR</); assert.doesNotMatch(html,/>RB</);
 assert.match(html,/M250 195 Q280 220 230 235 Q155 260 85 190 L85 125/);
 assert.match(html,/실제 정렬·거리 재현 아님/);
 assert.match(html,/max-width:100%/);
});
test('publication accepts dedicated WR screen diagram without disabling other checks',()=>{
 const edition=structuredClone(briefings.find(e=>e.tactics.length));
 edition.tactics[0].diagram.kind=tactic.diagram.kind;
 assert.doesNotThrow(()=>validateEdition(edition));
 edition.tactics[0].diagram.kind='unknown-screen';
 assert.throws(()=>validateEdition(edition),/unsupported/);
});
