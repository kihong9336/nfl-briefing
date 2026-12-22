import test from 'node:test';
import assert from 'node:assert/strict';
import { briefings } from '../src/data.js';
import { validateEdition } from '../src/publish.js';
import { renderTacticDiagram } from '../src/tactic-visuals.js';
import { renderIntegratedTactic } from '../src/tactic-reading-flow.js';
const tactic = {id:'sidecar-regression',team:'patriots',label:'전술 교실',title:'짧은 거리에서 러닝을 보여 준 뒤 TE 패스',concept:'러닝처럼 출발해 수비 뒤 공간을 이용하는 플레이액션이다.',easy:'공을 건네는 척하지만 QB가 공을 계속 들고 있다.',gameUse:'구단 기자는 오른쪽 스트레치와 뒤쪽 블록 동작을 설명했다.',whyItWorks:'러닝을 막으려는 수비의 첫 발 뒤에 패스 공간이 생긴다.',defenseCounter:'러닝 책임과 뒤쪽 패스 책임을 나누어 유지한다.',diagram:{kind:'sidecar-stretch-backside-te-release',caption:'일반 역할 개념도이며 실제 선수 배치 재현이 아니다.'},breakdown:[1,2,3].map(n=>({label:String(n),text:'러닝 동작과 공 보유자 및 패스 책임을 함께 확인한다.'})),watchOrder:['오른쪽 러닝 동작','뒤쪽 블록과 릴리스','열린 패스 공간 확인'],source:{label:'Patriots',url:'https://www.patriots.com/'}};
test('sidecar diagram is accepted without substituting I formation',()=>{
 const edition=structuredClone(briefings.find(e=>e.sample===false)); edition.tactics=[tactic];
 assert.doesNotThrow(()=>validateEdition(edition));
});
test('sidecar shows three phases, two backside blockers and QB possession',()=>{
 const svg=renderTacticDiagram(tactic);
 for(const tag of ['data-phase="snap"','data-phase="fake"','data-phase="release"','data-action="stretch-right"','data-action="backside-block"','data-action="te-release"','data-action="forward-pass"','data-ball-owner="QB"']) assert.ok(svg.includes(tag),tag);
 assert.match(svg,/Gilliam/); assert.match(svg,/Latu/); assert.match(svg,/Raridon/);
 assert.match(svg,/viewBox="0 0 320 720"/); assert.match(svg,/width:100%;max-width:480px/);
 assert.doesNotMatch(svg,/diagram-fallback|I-formation/);
});
test('sidecar integrated reading flow places the diagram before explained steps',()=>{
 const html=renderIntegratedTactic({...tactic,narrativeMode:'integrated'});
 assert.match(html,/data-phase="release"/);
 assert.ok(html.indexOf('<svg') < html.indexOf('PLAY, STEP BY STEP'));
 assert.doesNotMatch(html,/diagram-fallback/);
});
test('sidecar escapes accessible title and never invents defensive lineup',()=>{
 const svg=renderTacticDiagram({...tactic,title:'<unsafe>'});
 assert.match(svg,/&lt;unsafe&gt;/); assert.doesNotMatch(svg,/<unsafe>|diagram-player defense/);
 assert.match(svg,/실제 배치 재현 아님/);
});
