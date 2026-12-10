import test from 'node:test';
import assert from 'node:assert/strict';
import {renderTacticDiagram} from '../src/tactic-visuals.js';
import {validateEdition} from '../src/publish.js';
import {briefings} from '../src/data.js';
const tactic={id:'zone-test',team:'patriots',label:'전술 교실',title:'위장 압박을 상대로 짧은 패스 창을 찾는 원리',concept:'압박을 보여준 수비가 짧은 패스 길목으로 물러나는 원리다.',easy:'하나의 출구가 닫히면 다른 출구를 찾아 공을 연결한다.',gameUse:'실제 기록은 3rd-and-4에서 연결한 8야드 패스다.',whyItWorks:'짧은 수비 둘을 상대로 세 리시버가 선택지를 만든다.',defenseCounter:'수비는 드롭 위치와 실제 압박 인원을 바꿀 수 있다.',diagram:{kind:'three-underneath-vs-zone-dropper',caption:'일반 개념도이며 실제 선수 좌표를 재현하지 않는다.'},breakdown:[1,2,3].map(n=>({label:String(n),text:'수비 움직임을 확인하고 열린 짧은 창으로 공을 연결한다.'})),watchOrder:['실제 압박 인원 확인','물러나는 수비 방향 확인','두 번째 패스 창 확인'],source:{label:'구단 분석',url:'https://www.patriots.com/'}};
test('three underneath diagram is accepted without changing game distances',()=>{const e=structuredClone(briefings[0]);e.tactics=[tactic];assert.doesNotThrow(()=>validateEdition(e));});
test('three underneath diagram separates threat rush drop and pass in responsive panels',()=>{const h=renderTacticDiagram(tactic);assert.equal((h.match(/data-panel=/g)||[]).length,3);for(const x of ['pressure-threat','actual-rush','zone-drop','receiver-one','receiver-two','receiver-three','short-pass','공격 ↑','3 대 2'])assert.ok(h.includes(x),x);assert.match(h,/stroke-dasharray/);assert.match(h,/viewBox="0 0 340 340"/);assert.match(h,/width:100%/);assert.doesNotMatch(h,/5야드|5yd|해당 장면 바로/);});
