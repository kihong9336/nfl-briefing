function escapeXml(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function player(x, y, label, side = 'offense', size = 22) {
  return `<g class="diagram-player ${side}" transform="translate(${x} ${y})"><circle r="${size}"/><text text-anchor="middle" dominant-baseline="central">${label}</text></g>`;
}

function blitzHotRead(item) {
  return `
    <svg class="play-diagram" viewBox="0 0 720 430" role="img" aria-labelledby="blitz-title blitz-desc">
      <title id="blitz-title">${escapeXml(item.title)}</title>
      <desc id="blitz-desc">라인배커의 블리츠로 비워진 왼쪽 훅 지역에 슬롯 리시버가 핫 리드로 들어가고 쿼터백이 빠르게 던지는 장면</desc>
      <defs>
        <marker id="arrow-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path fill="#ff5b68" d="M 0 0 L 10 5 L 0 10 z"/></marker>
        <marker id="arrow-yellow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path fill="#ffd54a" d="M 0 0 L 10 5 L 0 10 z"/></marker>
        <marker id="arrow-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path fill="#78c8ff" d="M 0 0 L 10 5 L 0 10 z"/></marker>
      </defs>
      <rect class="field-bg" x="0" y="0" width="720" height="430" rx="12"/>
      <g class="yard-lines"><path d="M0 80H720M0 155H720M0 230H720M0 305H720M120 0V430M240 0V430M360 0V430M480 0V430M600 0V430"/></g>
      <path class="line-scrimmage" d="M18 230H702"/><text class="field-label" x="24" y="220">LINE OF SCRIMMAGE</text>
      <ellipse class="vacated-zone" cx="195" cy="205" rx="76" ry="55"/><text class="callout light" x="128" y="132">② 비는 공간</text>

      ${player(80, 305, 'WR')}${player(180, 292, 'SL')}${player(270, 270, 'OL', 'offense', 18)}${player(315, 270, 'OL', 'offense', 18)}${player(360, 270, 'C', 'offense', 18)}${player(405, 270, 'OL', 'offense', 18)}${player(450, 270, 'OL', 'offense', 18)}${player(520, 270, 'TE')}${player(640, 305, 'WR')}${player(360, 345, 'QB')}${player(445, 350, 'RB')}

      ${player(292, 196, 'D', 'defense', 18)}${player(337, 196, 'D', 'defense', 18)}${player(382, 196, 'D', 'defense', 18)}${player(427, 196, 'D', 'defense', 18)}${player(215, 150, 'LB', 'defense')}${player(500, 150, 'LB', 'defense')}${player(105, 190, 'CB', 'defense', 19)}${player(610, 190, 'CB', 'defense', 19)}${player(175, 210, 'N', 'defense', 18)}${player(285, 75, 'S', 'defense', 19)}${player(455, 75, 'S', 'defense', 19)}

      <path class="pressure-path" d="M215 174 C235 205 275 230 315 292" marker-end="url(#arrow-red)"/><text class="callout danger" x="112" y="96">① 추가 러셔 블리츠</text>
      <path class="drop-path" d="M500 128 C520 105 540 98 570 100" marker-end="url(#arrow-blue)"/><text class="mini-label" x="455" y="83">위장 후 커버 드롭</text>
      <path class="route-path" d="M180 268 C190 245 212 222 242 205" marker-end="url(#arrow-yellow)"/>
      <path class="pass-path" d="M350 330 Q290 255 242 205" marker-end="url(#arrow-yellow)"/>
      <text class="callout accent" x="250" y="175">③ 핫 리드</text>
      <g class="diagram-legend" transform="translate(24 390)"><text>빨강: 압박</text><text x="130">노랑: 리시버·패스</text><text x="315">점선 영역: 압박으로 비는 공간</text></g>
    </svg>`;
}

function backShoulder(item) {
  return `
    <svg class="play-diagram" viewBox="0 0 720 430" role="img" aria-labelledby="shoulder-title shoulder-desc">
      <title id="shoulder-title">${escapeXml(item.title)}</title>
      <desc id="shoulder-desc">사이드라인을 따라 깊게 달리는 리시버와 코너백의 진행 방향 반대편에 쿼터백이 공을 배치하고 리시버가 급정지해 잡는 장면</desc>
      <defs>
        <marker id="arrow-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path fill="#ff5b68" d="M 0 0 L 10 5 L 0 10 z"/></marker>
        <marker id="arrow-yellow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path fill="#ffd54a" d="M 0 0 L 10 5 L 0 10 z"/></marker>
        <marker id="arrow-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path fill="#78c8ff" d="M 0 0 L 10 5 L 0 10 z"/></marker>
      </defs>
      <rect class="field-bg" x="0" y="0" width="720" height="430" rx="12"/>
      <g class="yard-lines"><path d="M0 80H720M0 155H720M0 230H720M0 305H720M120 0V430M240 0V430M360 0V430M480 0V430M600 0V430"/></g>
      <path class="sideline" d="M662 15V415"/><text class="field-label vertical" x="652" y="232">사이드라인</text>
      <path class="line-scrimmage" d="M18 318H662"/><text class="field-label" x="24" y="308">LINE OF SCRIMMAGE</text>

      ${player(265, 372, 'QB')}${player(340, 338, 'RB', 'offense', 18)}${player(180, 332, 'OL', 'offense', 18)}${player(225, 332, 'OL', 'offense', 18)}${player(270, 332, 'C', 'offense', 18)}${player(315, 332, 'OL', 'offense', 18)}${player(360, 332, 'OL', 'offense', 18)}${player(610, 300, 'WR')}
      ${player(595, 254, 'CB', 'defense')}${player(455, 105, 'S', 'defense', 20)}

      <path class="route-stem" d="M610 276 C610 230 608 176 606 120" marker-end="url(#arrow-blue)"/>
      <text class="mini-label" x="430" y="148">① 깊은 패스 위협</text>
      <path class="pressure-path" d="M595 230 C595 190 594 150 593 105" marker-end="url(#arrow-red)"/><text class="callout danger" x="355" y="78">② CB 진행 방향</text>
      <path class="wr-break" d="M606 120 Q630 135 626 170" marker-end="url(#arrow-yellow)"/><text class="callout accent" x="385" y="198">④ WR 브레이크</text>
      <path class="pass-path" d="M280 360 Q470 245 626 170" marker-end="url(#arrow-yellow)"/>
      <circle class="catch-point" cx="626" cy="170" r="13"/><text class="callout light" x="340" y="232">③ 캐치 지점: 뒤쪽 어깨</text>
      <path class="safety-help" d="M455 128 Q505 150 535 185" marker-end="url(#arrow-blue)"/><text class="mini-label" x="300" y="145">세이프티 도움은 안쪽</text>
      <g class="diagram-legend" transform="translate(24 390)"><text>파랑: 깊은 진행</text><text x="140">빨강: CB의 관성</text><text x="285">노랑: 공·리시버의 방향 전환</text></g>
    </svg>`;
}

function hookAndLadder(item) {
  return `<svg class="play-diagram" viewBox="0 0 720 430" role="img" aria-labelledby="ladder-title ladder-desc">
    <title id="ladder-title">${escapeXml(item.title)}</title>
    <desc id="ladder-desc">개념도: 실제 선수 위치·플레이 필름 재현 아님. 공격은 위쪽. QB의 짧은 전방 패스를 WR이 받고 뒤따르는 RB에게 후방 래터럴, RB가 전진해 갱신선 통과.</desc>
    <defs><marker id="ladder-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path fill="#ffd54a" d="M0 0L10 5L0 10z"/></marker></defs>
    <rect class="field-bg" width="720" height="430" rx="12"/>
    <text class="mini-label" x="24" y="30">개념도 · 실제 선수 위치·플레이 필름 재현 아님</text>
    <text class="field-label" x="24" y="65">3rd &amp; 11 · 공격 방향 ↑ · 거리 비례 아님</text>
    <path class="line-scrimmage" d="M18 290H702"/><text class="field-label" x="24" y="280">LINE OF SCRIMMAGE</text>
    <path class="route-path" d="M18 140H702"/><text class="field-label" x="420" y="130">LINE TO GAIN · 11yd</text>
    <path data-action="forward-pass" class="pass-path" d="M360 330 L220 210" marker-end="url(#ladder-arrow)"/>
    <path data-action="backward-lateral" class="pass-path" d="M220 210 L320 245" marker-end="url(#ladder-arrow)"/>
    <path data-action="advance" class="route-path" d="M320 245 L390 110" marker-end="url(#ladder-arrow)"/>
    ${player(360, 350, 'QB')}${player(200, 195, 'WR')}${player(320, 265, 'RB')}
    <text class="mini-label" x="60" y="335">① 짧은 전방 패스</text>
    <text class="mini-label" x="45" y="245">② 후방 래터럴</text>
    <text class="mini-label" x="420" y="205">③ RB 전진 · 갱신선 통과</text>
    <text class="mini-label" x="24" y="395">래터럴은 전방이 아닌 뒤쪽으로 · RB는 WR 뒤를 따라 받음</text>
  </svg>`;
}

function fourthDownDbBlitz(item) {
  return `<svg class="play-diagram" viewBox="0 0 720 430" role="img" aria-labelledby="db-title db-desc">
    <title id="db-title">${escapeXml(item.title)}</title>
    <desc id="db-desc">일반 배치 개념도: 실제 선수 위치·플레이 필름 재현 아님. 연장 4th and 8에서 DB가 QB를 압박해 스크리미지 라인 뒤에서 색. 실제 보호 방식·수비 프런트는 표시하지 않음.</desc>
    <defs><marker id="db-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path fill="#ff5b68" d="M0 0L10 5L0 10z"/></marker></defs>
    <rect class="field-bg" width="720" height="430" rx="12"/>
    <text class="mini-label" x="24" y="30">개념도 · 실제 선수 위치·플레이 필름 재현 아님</text>
    <text class="field-label" x="24" y="65">OT · 4th &amp; 8 · 공격 방향 ↑ · 거리 비례 아님</text>
    <path class="route-path" d="M18 140H702"/><text class="field-label" x="420" y="130">LINE TO GAIN · 8yd</text>
    <path class="line-scrimmage" d="M18 270H702"/><text class="field-label" x="420" y="260">LINE OF SCRIMMAGE</text>
    <path data-action="db-pressure" class="pressure-path" d="M180 220 Q240 300 340 330" marker-end="url(#db-arrow)"/>
    ${player(170, 200, 'DB', 'defense')}${player(360, 340, 'QB')}
    <text class="callout danger" x="230" y="205">DB 블리츠 → QB</text>
    <text class="callout light" x="420" y="345">SACK · 갱신 실패</text>
    <text class="mini-label" x="24" y="395">일반 배치만 표시 · 실제 보호 방식·수비 프런트 추정 없음</text>
  </svg>`;
}

function catchAndRun(item) {
  return `<svg class="play-diagram" viewBox="0 0 720 430" role="img" aria-labelledby="run-title run-desc">
    <title id="run-title">${escapeXml(item.title)}</title>
    <desc id="run-desc">개념도: 짧은 패스로 공을 받은 러닝백이 리시버의 블록 옆으로 전진하는 원리. 실제 선수 배치나 거리 재현이 아니다.</desc>
    <defs><marker id="run-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path fill="#ffd54a" d="M0 0L10 5L0 10z"/></marker></defs>
    <rect class="field-bg" width="720" height="430" rx="12"/>
    <text class="mini-label" x="24" y="30">짧은 패스 → 블록 → 캐치 후 전진 · 개념도</text>
    <text class="field-label" x="24" y="65">공격 방향 ↑</text>
    <path class="line-scrimmage" d="M18 290H702"/>
    <text class="field-label" x="24" y="280">출발선</text>
    <path data-action="short-pass" class="pass-path" d="M350 340 Q440 355 510 300" marker-end="url(#run-arrow)"/>
    <path data-action="run-after-catch" class="route-path" d="M530 280 Q610 240 600 110" marker-end="url(#run-arrow)"/>
    <path data-action="downfield-block" class="pressure-path" d="M470 220 L490 190"/>
    <path class="pressure-path" d="M478 180 L506 201"/>
    ${player(350,340,'QB')}${player(530,300,'RB')}${player(455,235,'WR')}${player(505,165,'D','defense')}
    <text class="callout accent" x="375" y="390">① 짧게 연결</text>
    <text class="callout light" x="205" y="205">② 리시버의 블록</text>
    <text class="callout accent" x="405" y="80">③ 열린 쪽으로 전진</text>
  </svg>`;
}

function doubleDig(item) {
  return `<svg class="play-diagram" viewBox="0 0 720 430" role="img" aria-labelledby="dig-title dig-desc">
    <title id="dig-title">${escapeXml(item.title)}</title>
    <desc id="dig-desc">두 깊이의 안쪽 루트와 가운데 존 수비수를 읽는 관계도. 공격은 위쪽이며 노란 실선은 루트, 파란 점선은 수비 구역이다.</desc>
    <defs><marker id="dig-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path fill="#ffd54a" d="M0 0L10 5L0 10z"/></marker></defs>
    <rect class="field-bg" width="720" height="430" rx="12"/>
    <text class="field-label" x="24" y="30">스냅 전 압박 위장 → 스냅 후 존 · 공격 ↑</text>
    <g fill="#78c8ff" fill-opacity="0.12" stroke="#78c8ff" stroke-dasharray="7 5">
      <rect data-zone="deep-left" x="45" y="50" width="300" height="55" rx="15"/>
      <rect data-zone="deep-right" x="375" y="50" width="300" height="55" rx="15"/>
      <ellipse data-zone="middle" cx="480" cy="175" rx="95" ry="60"/>
    </g>
    <text class="mini-label" x="145" y="85">왼쪽 깊은 존</text>
    <text class="mini-label" x="470" y="85">오른쪽 깊은 존</text>
    <path class="line-scrimmage" d="M45 300H675"/>
    <path data-action="inside-dig" class="route-path" d="M230 320 V220 H430" marker-end="url(#dig-arrow)"/>
    <path data-action="outside-dig" class="route-path" d="M100 320 V140 H430" marker-end="url(#dig-arrow)"/>
    <path data-action="middle-zone-read" class="pass-path" d="M360 340 Q550 300 505 210" marker-end="url(#dig-arrow)"/>
    ${player(100,340,'WR')}${player(230,340,'WR')}${player(360,365,'QB')}${player(480,175,'D','defense')}
    <text class="mini-label" x="120" y="125">② 바깥 디그</text>
    <text class="mini-label" x="245" y="255">① 안쪽 디그</text>
    <text class="mini-label" x="580" y="180">가운데 존</text>
    <text class="mini-label" x="525" y="285">QB 읽기</text>
    <text class="mini-label" x="24" y="410">관계 개념도 · 실제 배치 재현 아님 · 거리 비례 아님</text>
  </svg>`;
}

function loopStunt(item) {
  return `<svg class="play-diagram" viewBox="0 0 720 430" role="img" aria-labelledby="loop-title loop-desc">
    <title id="loop-title">${escapeXml(item.title)}</title>
    <desc id="loop-desc">개념도: Cashman이 오른쪽 태클로 접근한 뒤 반대쪽 LT와 LG 사이로 돌아오는 압박 경로. 실제 전체 정렬 재현이 아니다.</desc>
    <defs><marker id="loop-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path fill="#ff5b68" d="M0 0L10 5L0 10z"/></marker></defs>
    <rect class="field-bg" width="720" height="430" rx="12"/>
    <text class="field-label" x="24" y="30">루프 압박 개념도 · 공격 방향 ↑</text>
    <text class="mini-label" x="24" y="65">① RT 접근 → ② 반대편 틈 → ③ QB 압박</text>
    <path class="line-scrimmage" d="M30 245H690"/>
    <rect data-zone="protection-handoff" x="249" y="228" width="42" height="72" rx="12" fill="#78c8ff" fill-opacity="0.18" stroke="#78c8ff" stroke-dasharray="5 4"/>
    <path data-action="initial-approach" class="pressure-path" d="M510 130 L510 215" stroke-dasharray="6 6" marker-end="url(#loop-arrow)"/>
    <path data-action="loop-pressure" class="pressure-path" d="M510 175 C460 125 270 125 270 215 L270 285 Q285 340 334 350" marker-end="url(#loop-arrow)"/>
    ${player(240,270,'LT')}${player(300,270,'LG')}${player(370,270,'C')}${player(440,270,'RG')}${player(510,270,'RT')}${player(360,355,'QB')}${player(510,105,'LB','defense')}
    <text class="mini-label" x="545" y="110">Cashman</text>
    <text class="mini-label" x="45" y="185">② 돌아오는 경로</text>
    <text class="mini-label" x="35" y="325">LT–LG 보호 인계</text>
    <text class="mini-label" x="420" y="355">③ 던질 시간 축소</text>
    <text class="mini-label" x="24" y="410">점선: 첫 접근 · 곡선: 실제 진입 방향 · 배치·거리 비례 아님</text>
  </svg>`;
}

function fourthDownClockDecision(item) {
  return `<section class="clock-decision" aria-label="${escapeXml(item.title)}" style="max-width:100%;min-width:0;overflow-wrap:anywhere">
    <p><strong>동점 · 4Q 4:53 · 4th &amp; 1</strong></p>
    <p>↓ 필드 위치와 다음 공격권을 함께 비교</p>
    <ol style="padding-inline-start:1.5em">
      <li><strong>펀트</strong><p>상대를 뒤로 보낼 수 있다. 하지만 상대가 시간을 쓰면 다음 공격권이 돌아오지 않을 수 있다.</p></li>
      <li><strong>시도 성공</strong><p>공격권을 유지하며 전진한다. 득점과 시간 사용을 계속 선택할 수 있다.</p></li>
      <li><strong>시도 실패</strong><p>상대에게 짧은 필드를 내준다. 다시 공을 받을 시간은 상대의 시간 관리와 득점 과정에 달려 있다.</p></li>
    </ol>
    <p>성공 확률·타임아웃도 함께 판단한다. 승리 결과만으로 선택의 우열을 확정하지 않는다.</p>
  </section>`;
}

function rbRotationOptions(item) {
  return `<section class="rb-rotation-options" aria-label="${escapeXml(item.title)}" style="max-width:100%;min-width:0;overflow-wrap:anywhere">
    <p><strong>Williams ↔ Corum</strong><br>교대해도 같은 공격 선택지</p>
    <p>↓ 공통 메뉴 ↓</p>
    <details open><summary>1 · 러닝백 교대</summary><p>Williams 또는 Corum이 들어온다. 선수 이름만으로 다음 플레이를 정하지 않는다.</p></details>
    <details open><summary>2 · 두 선수의 공통 메뉴</summary><p><strong>러닝 ↔ 패스 참여·보호</strong><br>누가 뛰어도 러닝과 패스 선택지를 남긴다. 모든 임무를 한 플레이에서 동시에 수행한다는 뜻은 아니다.</p></details>
    <details open><summary>3 · 수비의 책임</summary><p><strong>러닝 갭 ↔ 패스 커버</strong><br>수비는 교체 선수만 보고 단정하지 않고 다운·거리·정렬과 스냅 뒤 움직임을 읽는다.</p></details>
    <p>공격 선택지의 관계 개념도 · 실제 정렬이나 블로킹 재현 아님</p>
  </section>`;
}

function passTipInterception(item) {
  return `<svg class="play-diagram" viewBox="0 0 720 430" role="img" aria-labelledby="tip-title tip-desc">
    <title id="tip-title">${escapeXml(item.title)}</title>
    <desc id="tip-desc">패스 길목에서 손으로 공을 굴절한 뒤 직접 포구하는 과정. 실제 정렬 재현 아님. 위로 튀는 공은 곡선으로 표현하며 거리 비례가 아니다.</desc>
    <defs><marker id="tip-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path fill="#ffd54a" d="M0 0L10 5L0 10z"/></marker></defs>
    <rect class="field-bg" width="720" height="430" rx="12"/>
    <text class="mini-label" x="24" y="32">패스 → 굴절 → 포구 · 개념도</text>
    <path class="line-scrimmage" d="M24 255H696"/>
    <text class="field-label" x="24" y="245">LINE OF SCRIMMAGE</text>
    <path data-action="intended-pass" class="pass-path" d="M180 335 L365 255 L550 175" stroke-dasharray="8 7"/>
    <path data-action="deflection" class="route-path" d="M365 255 Q320 85 450 125 Q525 160 460 220" marker-end="url(#tip-arrow)"/>
    <circle class="catch-point" cx="365" cy="255" r="12"/>
    ${player(165,350,'QB')}${player(460,245,'LB','defense')}
    <text class="mini-label" x="24" y="305">① 패스</text>
    <text class="mini-label" x="215" y="205">② 손 접촉</text>
    <text class="mini-label" x="340" y="85">공이 위로 굴절</text>
    <text data-action="possession" class="mini-label" x="505" y="265">③ Hopper 포구</text>
    <text class="mini-label" x="24" y="390">④ 소유권 전환 → 다음 공격의 TD</text>
    <text class="field-label" x="24" y="417">점선: 원래 패스 경로 · 곡선: 굴절 뒤 공</text>
  </svg>`;
}

function scrambleDrillLevels(item) {
  return `<svg class="play-diagram" viewBox="0 0 720 430" role="img" aria-labelledby="scramble-title scramble-desc" style="max-width:100%;height:auto">
    <title id="scramble-title">${escapeXml(item.title)}</title>
    <desc id="scramble-desc">스크램블 드릴 개념도. QB는 오른쪽으로 이동하고 Chism은 크로싱을 끊어 사이드라인으로 되돌아간다. 깊은·중간·짧은 표적 구역은 일반 원칙이며 실제 정렬 재현이 아니다.</desc>
    <defs>
      <marker id="scramble-yellow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path fill="#ffd54a" d="M0 0L10 5L0 10z"/></marker>
      <marker id="scramble-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path fill="#ff5b68" d="M0 0L10 5L0 10z"/></marker>
    </defs>
    <rect class="field-bg" width="720" height="430" rx="12"/>
    <text class="field-label" x="24" y="30">스크램블 드릴 · 공격 ↑</text>
    <g fill="#78c8ff" fill-opacity="0.12" stroke="#78c8ff" stroke-dasharray="6 5">
      <rect data-depth="deep" x="510" y="50" width="175" height="50" rx="12"/>
      <rect data-depth="middle" x="510" y="120" width="175" height="50" rx="12"/>
      <rect data-depth="short" x="510" y="190" width="175" height="50" rx="12"/>
    </g>
    <text class="mini-label" x="545" y="82">깊은 표적</text>
    <text class="mini-label" x="545" y="152">중간 표적</text>
    <text class="mini-label" x="545" y="222">짧은 출구</text>
    <text class="mini-label" x="270" y="65">④ 깊이를 나눈다</text>
    <path class="line-scrimmage" d="M24 280H696"/>
    <text class="field-label" x="24" y="270">LINE OF SCRIMMAGE</text>
    <path data-action="free-rusher" class="pressure-path" d="M430 300 Q420 335 375 350" marker-end="url(#scramble-red)"/>
    <path data-action="qb-rollout" class="route-path" d="M315 355 Q420 405 575 350" marker-end="url(#scramble-yellow)"/>
    <path class="route-stem" d="M355 205 H245" stroke-dasharray="6 5"/>
    <path data-action="receiver-return" class="route-path" d="M245 205 Q200 160 270 140 H475" marker-end="url(#scramble-yellow)"/>
    ${player(290,355,'QB')}${player(430,280,'D','defense',18)}${player(375,205,'WR')}
    <text class="mini-label" x="24" y="325">① 자유 러셔</text>
    <text class="mini-label" x="505" y="315">② QB 이동 →</text>
    <text class="mini-label" x="24" y="115">③ Chism 경로 변경 →</text>
    <text class="mini-label" x="24" y="415">점선: 원래 크로싱 · 노랑: 새 이동 · 빨강: 압박</text>
  </svg>`;
}

function coordinatedPocketCompression(item) {
  return `<section class="pocket-compression" aria-label="${escapeXml(item.title)}" style="max-width:100%;min-width:0;overflow-wrap:anywhere">
    <svg class="play-diagram" viewBox="0 0 720 430" role="img" aria-label="양쪽과 내부 압박의 관계 개념도" style="max-width:100%;height:auto">
      <rect class="field-bg" width="720" height="430" rx="12"/>
      <text class="field-label" x="24" y="35">공격 ↑ · 실제 배치 재현 아님</text>
      <path class="line-scrimmage" d="M24 175H696"/>
      <defs><marker id="pocket-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path fill="#ff5b68" d="M0 0L10 5L0 10z"/></marker></defs>
      <path data-action="edge-compression" class="pressure-path" d="M160 130 Q140 300 295 340 M560 130 Q580 300 425 340" marker-end="url(#pocket-arrow)"/>
      <path data-action="interior-push" class="pressure-path" d="M330 130 L330 275" marker-end="url(#pocket-arrow)"/>
      <path data-action="finish" class="pressure-path" d="M420 145 Q465 245 380 320" marker-end="url(#pocket-arrow)"/>
      ${player(205,210,'OT')}${player(515,210,'OT')}${player(330,210,'G')}${player(360,345,'QB')}
      <text class="mini-label" x="35" y="105">Van Ness</text><text class="mini-label" x="555" y="105">Sorrell</text>
      <text class="mini-label" x="265" y="95">Brooks</text><text class="mini-label" x="400" y="95">Wyatt</text>
      <text class="mini-label" x="280" y="400">Young · 탈출 공간 축소</text>
    </svg>
    <details open><summary><strong>① 양쪽을 좁힌다</strong></summary><p>Van Ness와 Sorrell의 압박이 양옆 출구를 줄인다. 한쪽만 깊이 돌면 반대편 탈출구가 남을 수 있어 두 엣지의 깊이를 함께 본다.</p></details>
    <details open><summary><strong>② 앞쪽도 막는다</strong></summary><p>Brooks가 가드를 밀어 QB가 앞으로 올라올 공간도 줄인다. 포켓은 QB를 보호하는 공간이며, 옆문과 앞문을 함께 닫는 원리다.</p></details>
    <details open><summary><strong>③ Wyatt가 마무리한다</strong></summary><p>색 기록은 Wyatt의 것이지만 압박 과정은 공동 작업이다. 공격은 빠른 패스나 보호 보조로 대응할 수 있어, 수비는 서로의 깊이와 탈출 통로를 맞춰야 한다.</p></details>
  </section>`;
}

function goPostGoCover3(item) {
  return `<svg class="play-diagram" viewBox="0 0 720 430" role="img" aria-labelledby="gpg-title gpg-desc" style="max-width:100%;height:auto">
    <title id="gpg-title">${escapeXml(item.title)}</title>
    <desc id="gpg-desc">일반 개념도 · 실제 배치 재현 아님. 1 짧은 모션으로 바깥 순서 변경. 2 양쪽 go와 안쪽 post가 깊은 세 구역을 시험. 3 QB가 포켓 안에서 전진. 수비는 중앙 포스트와 바깥 세로 경로를 함께 관리한다.</desc>
    <defs><marker id="gpg-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path fill="context-stroke" d="M0 0L10 5L0 10z"/></marker></defs>
    <rect class="field-bg" width="720" height="430" rx="12"/>
    <text class="field-label" x="24" y="28">989 · GO–POST–GO · 공격 ↑</text>
    <g fill="#78c8ff" fill-opacity="0.12" stroke="#78c8ff" stroke-dasharray="6 5">
      <rect data-zone="deep-left" x="30" y="50" width="210" height="125" rx="12"/>
      <rect data-zone="deep-middle" x="255" y="50" width="210" height="125" rx="12"/>
      <rect data-zone="deep-right" x="480" y="50" width="210" height="125" rx="12"/>
    </g>
    <text class="mini-label" x="55" y="72">왼쪽 깊은 존</text><text class="mini-label" x="280" y="72">중앙 세이프티</text><text class="mini-label" x="500" y="72">오른쪽 깊은 존</text>
    <path class="line-scrimmage" d="M24 300H696"/>
    <path data-action="short-motion" d="M545 340H635" fill="none" stroke="#78c8ff" stroke-width="4" stroke-dasharray="6 5" marker-end="url(#gpg-arrow)"/>
    <path data-action="left-go" class="route-path" d="M100 300V100" marker-end="url(#gpg-arrow)"/>
    <path data-action="right-go" class="route-path" d="M635 300V100" marker-end="url(#gpg-arrow)"/>
    <path data-action="deep-post" d="M510 300V210L365 100" fill="none" stroke="#78c8ff" stroke-width="5" marker-end="url(#gpg-arrow)"/>
    <path data-action="qb-step-up" class="route-path" d="M350 365V315" marker-end="url(#gpg-arrow)"/>
    ${player(100,325,'WR')}${player(510,325,'WR')}${player(635,325,'WR')}${player(350,390,'QB')}
    <text class="mini-label" x="115" y="190">GO</text><text class="mini-label" x="515" y="190">POST ↖</text><text class="mini-label" x="640" y="190">GO</text>
    <text class="mini-label" x="420" y="378">① 짧은 모션 →</text><text class="mini-label" x="180" y="360">③ QB 전진 ↑</text>
    <text class="field-label" x="24" y="420">② 깊은 세 구역 읽기 · 일반 개념도</text>
  </svg>`;
}

function stuntProtectionExchange(item) {
  return `<svg class="play-diagram" viewBox="0 0 720 430" role="img" aria-labelledby="exchange-title exchange-desc" style="max-width:100%;height:auto">
    <title id="exchange-title">${escapeXml(item.title)}</title>
    <desc id="exchange-desc">일반 개념도 · 실제 배치 재현 아님. 첫 러셔가 안으로 파고들고 두 번째 러셔가 뒤로 돌아 교차한다. 공격라인은 첫 상대를 동료에게 넘기고 돌아오는 러셔를 받아 QB를 보호한다.</desc>
    <defs><marker id="exchange-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path fill="context-stroke" d="M0 0L10 5L0 10z"/></marker></defs>
    <rect class="field-bg" width="720" height="430" rx="12"/>
    <text class="field-label" x="24" y="35">스턴트와 담당 교환 · 공격 ↑</text>
    <path class="line-scrimmage" d="M24 240H696"/>
    <path data-action="penetrator" class="pressure-path" d="M260 135L380 255" marker-end="url(#exchange-arrow)"/>
    <path data-action="looper" class="pressure-path" d="M430 135Q430 190 320 190Q230 190 260 270" marker-end="url(#exchange-arrow)"/>
    <path data-action="protection-exchange" d="M290 290H365" fill="none" stroke="#78c8ff" stroke-width="4" stroke-dasharray="6 5" marker-end="url(#exchange-arrow)"/>
    ${player(260,110,'D','defense')}${player(430,110,'D','defense')}${player(260,300,'OL')}${player(400,300,'OL')}${player(350,380,'QB')}
    <text class="mini-label" x="55" y="110">① 첫 진입</text><text class="mini-label" x="465" y="160">② 돌아오는 러셔</text>
    <text class="mini-label" x="450" y="300">③ 옆 동료와 교환</text>
    <text class="mini-label" x="24" y="420">빨강: 두 러셔의 교차 · 파랑 점선: 담당 인계</text>
  </svg>`;
}

function poachQuartersTrips(item) {
  return `<svg class="play-diagram" viewBox="0 0 720 480" role="img" aria-labelledby="poach-title poach-desc" style="max-width:100%;height:auto">
    <title id="poach-title">${escapeXml(item.title)}</title>
    <desc id="poach-desc">일반 개념도 · 실제 정렬 재현 아님. 단독 WR는 CB가 맡고 약측 세이프티는 trips의 No.3를 돕는다. 강측 CB는 아웃을 제한한다. 파란 점선은 커버 도움, 빨간 곡선은 루프 러시다. 노란 corner-stop은 별도 플레이에서의 공격 대응이다.</desc>
    <defs><marker id="poach-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path fill="context-stroke" d="M0 0L10 5L0 10z"/></marker></defs>
    <rect class="field-bg" width="720" height="480" rx="12"/>
    <text class="field-label" x="24" y="28">POACH QUARTERS · 공격 ↑</text>
    <text class="mini-label" x="24" y="58">약측: 단독 WR</text><text class="mini-label" x="450" y="58">강측: TRIPS (3명)</text>
    <path class="line-scrimmage" d="M24 300H696"/>
    <path data-action="solo-lock" d="M100 180V285" fill="none" stroke="#78c8ff" stroke-width="4" stroke-dasharray="7 5"/>
    <path data-action="weak-safety-help" d="M235 105Q320 80 430 180" fill="none" stroke="#78c8ff" stroke-width="5" stroke-dasharray="7 5" marker-end="url(#poach-arrow)"/>
    <path data-action="flat-out" d="M635 240H555" fill="none" stroke="#78c8ff" stroke-width="5" stroke-dasharray="7 5" marker-end="url(#poach-arrow)"/>
    <path data-action="loop-rush" class="pressure-path" d="M310 245Q235 245 260 305Q275 350 330 365" marker-end="url(#poach-arrow)"/>
    <path data-action="corner-stop" class="route-path" d="M450 290V195L530 150H550" marker-end="url(#poach-arrow)"/>
    ${player(100,320,'WR')}${player(100,155,'CB','defense')}${player(215,100,'S','defense')}${player(590,100,'S','defense')}${player(635,210,'CB','defense')}
    ${player(450,320,'No.3')}${player(545,320,'No.2')}${player(640,320,'No.1')}${player(310,220,'D','defense')}${player(350,380,'QB')}
    <text class="mini-label" x="34" y="115">단독 담당</text><text class="mini-label" x="270" y="115">약측 S → No.3</text>
    <text class="mini-label" x="470" y="85">강측 S</text><text class="mini-label" x="475" y="275">아웃 제한</text>
    <text class="mini-label" x="30" y="365">루프 러시 →</text><text class="mini-label" x="420" y="380">대응: CORNER-STOP</text>
    <text class="mini-label" x="24" y="430">파랑 점선: 커버 · 빨강: 러시</text>
    <text class="mini-label" x="24" y="462">노랑: 별도 장면의 대응 루트 · 실제 정렬 재현 아님</text>
  </svg>`;
}

function teammatePassTipInterception(item) {
  return `<svg class="play-diagram" viewBox="0 0 720 430" role="img" aria-labelledby="teamtip-title teamtip-desc" style="max-width:100%;height:auto">
    <title id="teamtip-title">${escapeXml(item.title)}</title>
    <desc id="teamtip-desc">일반 개념도 · 실제 정렬 재현 아님. Booker가 패스를 굴절시키고 다른 수비수 Lynch가 확보하는 두 역할을 구분한다.</desc>
    <defs><marker id="teamtip-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path fill="#ffd54a" d="M0 0L10 5L0 10z"/></marker></defs>
    <rect class="field-bg" width="720" height="430" rx="12"/>
    <text class="field-label" x="24" y="32">Booker 굴절 → Lynch 확보</text>
    <path class="line-scrimmage" d="M24 270H696"/>
    <path data-action="intended-pass" class="pass-path" d="M160 335L330 245L580 125" stroke-dasharray="8 7"/>
    <path data-action="deflection" class="route-path" d="M330 245Q345 90 480 185" marker-end="url(#teamtip-arrow)"/>
    ${player(145,350,'QB')}${player(330,270,'D','defense')}${player(500,205,'D','defense')}${player(600,110,'TE')}
    <text class="mini-label" x="40" y="310">① Darnold 패스</text>
    <text class="mini-label" x="235" y="320">② Booker 접촉</text>
    <text data-action="possession" class="mini-label" x="475" y="260">③ Lynch 포구</text>
    <text class="mini-label" x="470" y="75">원래 표적: Barner</text>
    <text class="mini-label" x="24" y="395">서로 다른 수비수의 연결 · 실제 정렬 재현 아님</text>
  </svg>`;
}

function splitZoneCutback(item) {
  return `<svg class="play-diagram" viewBox="0 0 560 450" role="img" aria-labelledby="split-title split-desc" style="max-width:100%;height:auto">
    <title id="split-title">${escapeXml(item.title)}</title>
    <desc id="split-desc">일반 개념도 · 실제 정렬 재현 아님. 공격 방향은 위쪽. 다섯 OL은 오른쪽 존 블로킹, TE는 왼쪽으로 가로질러 뒤쪽 DE와 접촉한다. RB는 오른쪽 흐름을 읽고 안쪽으로 컷백한다. LB는 컷백 통로를 지킨다.</desc>
    <defs><marker id="split-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path fill="context-stroke" d="M0 0L10 5L0 10z"/></marker></defs>
    <rect class="field-bg" width="560" height="450" rx="12"/>
    <text class="mini-label" x="20" y="32">SPLIT-ZONE · 공격 ↑</text>
    <text class="mini-label" x="20" y="66">① OL 오른쪽 →</text>
    <path class="line-scrimmage" d="M20 205H540"/>
    <path data-action="zone-right" d="M270 220H450" fill="none" stroke="#78c8ff" stroke-width="5" marker-end="url(#split-arrow)"/>
    <path data-action="sift-left" d="M455 280Q340 310 175 245" fill="none" stroke="#78c8ff" stroke-width="5" stroke-dasharray="7 5" marker-end="url(#split-arrow)"/>
    <circle data-action="edge-contact" cx="160" cy="230" r="27" fill="none" stroke="#ff5b68" stroke-width="4"/>
    <path data-action="rb-cutback" class="route-path" d="M330 375Q420 335 370 310Q300 300 245 270L245 170" marker-end="url(#split-arrow)"/>
    ${player(210,245,'OL','offense',18)}${player(265,245,'OL','offense',18)}${player(320,245,'OL','offense',18)}${player(375,245,'OL','offense',18)}${player(430,245,'OL','offense',18)}
    ${player(475,280,'TE')}${player(320,320,'QB')}${player(330,395,'RB')}${player(155,185,'DE','defense')}${player(245,120,'LB','defense')}
    <text class="mini-label" x="20" y="300">② TE 뒤쪽 차단</text>
    <text class="mini-label" x="20" y="345">③ RB 컷백 ↖</text>
    <text class="mini-label" x="290" y="125">LB: 컷백 통로</text>
    <text class="mini-label" x="20" y="435">파랑: 블록 · 노랑: 러닝</text>
  </svg>`;
}

function passProtectionResponsibility(item) {
  const panels = [
    {title:'① OL 일대일', action:'interior-pressure', path:'M280 85V142', actors:player(280,65,'DL','defense',18), note:'안쪽 블록의 승패'},
    {title:'② RB 추가 러셔', action:'rb-pressure', path:'M420 85Q425 145 385 205', actors:player(420,65,'LB','defense',18), note:'추가 압박 담당 확인'},
    {title:'③ QB 공 처리', action:'qb-decision', path:'M270 242Q160 220 105 85', actors:player(95,65,'WR','offense',18), note:'표적과 던질 시간'}
  ];
  return `<section class="protection-responsibility" aria-label="${escapeXml(item.title)}" style="max-width:100%;min-width:0;overflow-wrap:anywhere">
    <p>일반 개념도 · 실제 정렬 재현 아님 · 공격 ↑</p>
    ${panels.map((p,i) => `<div data-panel="${i+1}"><p><strong>${p.title}</strong> · ${p.note}</p>
      <svg class="play-diagram" viewBox="0 0 560 300" role="img" aria-label="${p.title}" style="display:block;width:100%;max-width:100%;height:auto">
        <defs><marker id="responsibility-${i}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path fill="${i===2?'#ffd54a':'#ff5b68'}" d="M0 0L10 5L0 10z"/></marker></defs>
        <rect class="field-bg" width="560" height="300" rx="12"/>
        <path class="line-scrimmage" d="M20 145H540"/>
        <path data-action="${p.action}" class="${i===2?'pass-path':'pressure-path'}" d="${p.path}" marker-end="url(#responsibility-${i})"/>
        ${i===1?'<path data-action="rb-block" d="M365 235L390 205M380 195L400 215" fill="none" stroke="#78c8ff" stroke-width="5"/>':''}
        ${[170,225,280,335,390].map(x=>player(x,175,'OL','offense',18)).join('')}
        ${player(280,260,'QB','offense',20)}${player(365,250,'RB','offense',18)}${p.actors}
      </svg></div>`).join('')}
    <p>빨강: 압박 · 파랑: 블록 · 노랑 점선: QB의 패스 선택</p>
  </section>`;
}

function blitzProtectionMiddleCatchRun(item) {
  return `<svg class="play-diagram" viewBox="0 0 560 480" role="img" aria-labelledby="middle-title middle-desc" style="display:block;width:100%;max-width:100%;height:auto">
    <title id="middle-title">${escapeXml(item.title)}</title>
    <desc id="middle-desc">OL이 압박을 막아 QB의 시간을 확보하고 가운데 WR로 패스한다. 포구 뒤 전진과 후방 수비의 추격을 구분한 개념도. 실제 정렬 재현 아님.</desc>
    <defs><marker id="middle-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path fill="context-stroke" d="M0 0L10 5L0 10z"/></marker></defs>
    <rect class="field-bg" width="560" height="480" rx="12"/>
    <text class="mini-label" x="20" y="30">보호 → 가운데 패스 → 전진 · 공격 ↑</text>
    <path d="M20 70H540" stroke="#78c8ff" stroke-width="3"/>
    <text class="mini-label" x="20" y="62">엔드존</text>
    <path data-action="pressure" class="pressure-path" d="M140 230L215 295" marker-end="url(#middle-arrow)"/>
    <path data-action="protection" d="M175 315H350" fill="none" stroke="#78c8ff" stroke-width="7"/>
    <path data-action="middle-pass" class="pass-path" d="M280 385Q390 310 280 225" marker-end="url(#middle-arrow)"/>
    <path data-action="run-after-catch" class="route-path" d="M280 200Q335 140 300 85" marker-end="url(#middle-arrow)"/>
    <path data-action="pursuit" class="pressure-path" d="M420 125Q395 105 335 95" marker-end="url(#middle-arrow)"/>
    ${player(280,400,'QB')}${player(280,315,'OL')}${player(280,210,'WR')}${player(435,145,'S','defense')}
    <text class="mini-label" x="20" y="270">① 압박 차단</text>
    <text class="mini-label" x="355" y="275">② 가운데 패스</text>
    <text class="mini-label" x="20" y="155">③ 포구 뒤 전진</text>
    <text class="mini-label" x="400" y="200">추격·태클</text>
    <text class="mini-label" x="20" y="445">50야드: 전체 이득 · 공중/YAC 분할 없음</text>
    <text class="mini-label" x="20" y="472">실제 정렬 재현 아님 · 거리 비례 아님</text>
  </svg>`;
}

function counterHotPlayAction(item) {
  return `<section class="counter-hot" aria-label="${escapeXml(item.title)}" style="max-width:100%;min-width:0;overflow-wrap:anywhere">
    <svg class="play-diagram" viewBox="0 0 560 480" role="img" aria-labelledby="counter-title counter-desc" style="display:block;width:100%;max-width:100%;height:auto">
      <title id="counter-title">${escapeXml(item.title)}</title>
      <desc id="counter-desc">일반 개념도 · 실제 정렬 재현 아님. 공격은 위쪽. 가드가 풀한 뒤 보호하고 QB는 러닝 페이크, TE는 라인배커 뒤와 세이프티 앞을 가로지른다. 실선은 이동, 짧은 점선은 수비 반응, 긴 점선은 패스.</desc>
      <defs><marker id="counter-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path fill="context-stroke" d="M0 0L10 5L0 10z"/></marker></defs>
      <rect class="field-bg" width="560" height="480" rx="12"/>
      <text class="mini-label" x="20" y="30">COUNTER-HOT · 공격 ↑</text>
      <path class="line-scrimmage" d="M20 275H540"/>
      <path data-action="guard-pull" d="M220 305Q270 350 370 310" fill="none" stroke="#78c8ff" stroke-width="4" marker-end="url(#counter-arrow)"/>
      <path data-action="pass-protection" d="M360 285H400M380 285V310" fill="none" stroke="#78c8ff" stroke-width="6"/>
      <path data-action="run-fake" d="M280 355Q330 380 350 410" fill="none" stroke="#ffd54a" stroke-width="4" marker-end="url(#counter-arrow)"/>
      <path data-action="lb-reaction" d="M195 220V250M355 220V250" fill="none" stroke="#ff5b68" stroke-width="4" stroke-dasharray="3 5" marker-end="url(#counter-arrow)"/>
      <path data-action="te-cross" d="M465 295V185Q465 150 410 150H180" fill="none" stroke="#ffd54a" stroke-width="5" marker-end="url(#counter-arrow)"/>
      <path data-action="qb-pass" d="M280 355Q300 250 200 150" fill="none" stroke="#ffd54a" stroke-width="4" stroke-dasharray="10 7" marker-end="url(#counter-arrow)"/>
      ${player(280,300,'C','offense',18)}${player(220,300,'LG','offense',18)}${player(280,350,'QB')}${player(280,425,'RB')}${player(465,315,'TE')}${player(195,200,'LB','defense')}${player(355,200,'LB','defense')}${player(280,85,'S','defense')}
      <text class="mini-label" x="325" y="90">깊은 세이프티</text>
      <text class="mini-label" x="20" y="135">③ TE 크로싱 ←</text>
      <text class="mini-label" x="20" y="335">① 가드 풀 →</text>
      <text class="mini-label" x="365" y="365">② 보호 유지</text>
      <text class="mini-label" x="20" y="405">러닝 페이크 ↘</text>
      <text class="mini-label" x="20" y="465">실선: 이동 · 점선: 반응/패스</text>
    </svg>
    <details open><summary>① 러닝을 닮은 출발</summary><p>가드의 풀과 QB의 핸드오프 페이크가 러닝처럼 보인다. 수비는 첫 동작만이 아니라 TE의 릴리스도 읽는다.</p></details>
    <details open><summary>② 가드는 보호를 유지</summary><p>풀한 가드는 패스 러셔를 막을 균형을 지킨다. 러닝처럼 보이는 출발이 무리한 돌진을 뜻하지는 않는다.</p></details>
    <details open><summary>③ 두 수비 층 사이로</summary><p>TE가 라인배커 뒤·중앙 세이프티 앞을 가로지른다. 수비는 페이크에 반응한 뒤 뒤 공간을 회복해야 한다.</p></details>
    <p>일반 개념도 · 실제 정렬 재현 아님. 투하이 때의 시임 선택은 별도 변형이며 이 그림의 동시 루트가 아니다.</p>
  </section>`;
}

function heavyPersonnelProtectionRelease(item) {
  return `<section class="heavy-personnel" style="max-width:100%;min-width:0;overflow-wrap:anywhere">
    <svg class="play-diagram" viewBox="0 0 560 440" role="img" aria-labelledby="heavy-title heavy-desc" style="display:block;width:100%;max-width:100%;height:auto">
      <title id="heavy-title">${escapeXml(item.title)}</title>
      <desc id="heavy-desc">13 personnel: OL 다섯, QB 하나, RB 하나, TE 셋, WR 하나. TE3는 백필드에 있다. 파란 실선은 보호, 노란 점선은 릴리스의 대안이며 동시에 실행하는 경로가 아니다. 수비 LB는 압박 후보, S는 커버 인계의 개념적 책임이다. 실제 스냅 재현 아님.</desc>
      <defs><marker id="heavy-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path fill="context-stroke" d="M0 0L10 5L0 10z"/></marker></defs>
      <rect class="field-bg" width="560" height="440" rx="12"/>
      <text class="mini-label" x="20" y="30">13 PERSONNEL · 공격 ↑</text>
      <path class="line-scrimmage" d="M20 250H540"/>
      <g data-step="3"><path data-action="coverage-handoff" d="M400 100Q470 125 455 180" fill="none" stroke="#ff5b68" stroke-width="4" stroke-dasharray="3 5" marker-end="url(#heavy-arrow)"/>
      ${player(400,80,'S','defense',18)}${player(365,200,'LB','defense',18)}</g>
      <g data-step="2"><path data-action="te-protect" d="M380 320L365 235M350 235H380" fill="none" stroke="#78c8ff" stroke-width="5"/>
      <path data-action="te-release" d="M395 320Q470 285 465 205" fill="none" stroke="#ffd54a" stroke-width="4" stroke-dasharray="8 6" marker-end="url(#heavy-arrow)"/></g>
      ${[170,220,270,320,370].map(x=>player(x,270,'OL','offense',17)).join('')}
      ${player(270,340,'QB', 'offense',18)}${player(270,400,'RB','offense',18)}${player(60,270,'WR','offense',18)}
      <g data-step="1">${player(120,270,'TE1','offense',20)}${player(420,270,'TE2','offense',20)}<g data-position="backfield-te">${player(390,345,'TE3','offense',20)}</g></g>
      <text class="mini-label" x="20" y="90">③ 커버 인계</text><text class="mini-label" x="20" y="180">② 보호 / 릴리스</text><text class="mini-label" x="20" y="380">① TE 위치</text>
    </svg>
    <p>일반 개념도 · 실제 스냅 재현 아님. 파란 실선은 보호, 노란 점선은 패스로 나가는 대안이며 동시에 실행하는 경로가 아니다. 빨간 점선은 수비의 커버 인계다.</p>
  </section>`;
}

function quartersBacksideCrosserJump(item) {
  const labels = ['① 3x1 · 단독 타깃 CB 고정', '② 크로서와 공간 비우기', '③ 늦은 패스 · 세이프티 진입'];
  const panels = labels.map((label, i) => `<div data-panel="${i+1}"><p><strong>${label}</strong></p>
    <svg class="play-diagram" viewBox="0 0 360 260" role="img" aria-labelledby="crosser-title-${i}" style="display:block;width:100%;max-width:100%;height:auto">
      <title id="crosser-title-${i}">${escapeXml(item.title)} · ${label}</title>
      <rect class="field-bg" width="360" height="260" rx="12"/>
      <path class="line-scrimmage" d="M20 185H340"/>
      ${i === 0 ? `<path data-action="solo-lock" d="M50 145V180" stroke="#ff5b68" stroke-width="3"/>
        ${player(50,125,'CB','defense',17)}${player(50,210,'WR','offense',17)}
        ${player(200,210,'1','offense',17)}${player(250,210,'2','offense',17)}${player(310,210,'3','offense',17)}
        <text class="mini-label" x="28" y="50">단독 쪽</text><text class="mini-label" x="210" y="50">세 타깃 쪽</text>` : `
        <path data-action="backside-crosser" d="M65 205Q80 125 265 125" fill="none" stroke="#ffd54a" stroke-width="4"/>
        <path data-action="zone-clear" d="M300 205V55l-5 10m5-10l5 10" fill="none" stroke="#ffd54a" stroke-width="4"/>
        ${player(65,210,'TE','offense',17)}${player(170,160,'LB','defense',17)}${player(300,210,'WR','offense',17)}
        <text class="mini-label" x="20" y="248">Raridon →</text><text class="mini-label" x="245" y="248">Williams ↑</text>
        ${i === 2 ? `<path data-action="late-pass" d="M175 225L265 125" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="7 5"/>
          <path data-action="safety-jump" d="M235 60L265 125l-10-6m10 6l2-12" fill="none" stroke="#ff5b68" stroke-width="4" stroke-dasharray="3 5"/>
          ${player(175,225,'QB','offense',17)}${player(235,50,'S','defense',17)}
          <text class="mini-label" x="120" y="25">McKinney</text>` : ''}`}
    </svg></div>`).join('');
  return `<section style="max-width:100%;min-width:0;overflow-wrap:anywhere">${panels}
    <p>노랑 실선: 리시버 루트 · 흰 점선: 패스 · 빨강 점선: 수비 이동. CB의 짧은 빨간 선은 단독 담당 관계.</p>
    <p>기자 설명을 바탕으로 한 역할 개념도 · 실제 좌표 재현 아님. 미확인 수비 정렬은 생략.</p></section>`;
}

function extendedPlayOpenTarget(item) {
  return `<svg class="play-diagram" style="display:block;width:100%;max-width:720px;height:auto" viewBox="0 0 720 430" role="img" aria-labelledby="extended-title extended-desc">
    <title id="extended-title">${escapeXml(item.title)}</title>
    <desc id="extended-desc">일반 개념도. QB가 오른쪽으로 이동하는 동안 보호가 이어지고 Latu가 빈 엔드존에서 패스를 받는다. 실제 정렬이나 최초 루트 재현은 아니다.</desc>
    <defs><marker id="extended-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path fill="#ffd54a" d="M0 0L10 5L0 10z"/></marker></defs>
    <rect width="720" height="430" rx="12" fill="#102c25"/>
    <g fill="#f4f6fa" font-family="sans-serif" font-size="20">
      <text x="24" y="34">보호 → QB 이동 → 열린 표적 · 일반 개념도</text>
      <rect x="24" y="60" width="672" height="105" rx="12" fill="#234c3a"/>
      <text x="44" y="94">엔드존 · 25야드 TD</text>
      <circle data-action="open-target" cx="555" cy="120" r="26" fill="#ffd54a"/>
      <text x="555" y="127" text-anchor="middle" fill="#102c25" font-size="18">Latu</text>
      <text x="360" y="197">③ 빈 공간에서 캐치</text>
      <rect data-action="sustained-protection" x="190" y="230" width="225" height="48" rx="16" fill="#285376" stroke="#78c8ff" stroke-dasharray="7 5"/>
      <text x="302" y="261" text-anchor="middle">① 보호 지속</text>
      <circle cx="270" cy="330" r="24" fill="#ffd54a"/>
      <text x="270" y="337" text-anchor="middle" fill="#102c25">QB</text>
      <path data-action="qb-right" d="M300 330 Q370 348 455 320" fill="none" stroke="#ffd54a" stroke-width="5" marker-end="url(#extended-arrow)"/>
      <path data-action="td-pass" d="M475 309 L550 153" fill="none" stroke="white" stroke-width="4" stroke-dasharray="8 6" marker-end="url(#extended-arrow)"/>
      <text x="300" y="385">② 오른쪽 이동 · 패스 유지</text>
    </g>
  </svg>`;
}

function teMiddleCatchRun(item) {
  return `<svg class="play-diagram" viewBox="0 0 560 430" role="img" aria-labelledby="te-middle-title te-middle-desc" style="display:block;width:100%;max-width:560px;height:auto">
    <title id="te-middle-title">${escapeXml(item.title)}</title>
    <desc id="te-middle-desc">QB의 중앙 패스, TE의 포구, 포구 뒤 전진을 구분한다. 일반 개념도이며 실제 정렬이나 거리 비례 재현은 아니다.</desc>
    <defs><marker id="te-middle-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path fill="context-stroke" d="M0 0L10 5L0 10z"/></marker></defs>
    <rect class="field-bg" width="560" height="430" rx="12"/>
    <text class="mini-label" x="20" y="30">중앙 패스 → 포구 → 전진 · 공격 ↑</text>
    <path class="line-scrimmage" d="M20 285H540"/>
    <path data-action="middle-pass" d="M280 345L280 245" fill="none" stroke="#78c8ff" stroke-width="4" stroke-dasharray="9 6" marker-end="url(#te-middle-arrow)"/>
    <path data-action="run-after-catch" d="M280 195Q340 150 300 80" fill="none" stroke="#ffd54a" stroke-width="5" marker-end="url(#te-middle-arrow)"/>
    ${player(280,370,'QB')}<g data-action="te-catch">${player(280,220,'TE')}</g>
    <text class="mini-label" x="25" y="325">① 중앙 패스</text>
    <text class="mini-label" x="25" y="220">② TE 포구</text>
    <text class="mini-label" x="25" y="115">③ 포구 뒤 전진</text>
    <text class="mini-label" x="20" y="415">파랑 점선: 공 · 노랑 실선: 전진</text>
  </svg>`;
}

function powerRushOutsideCounter(item) {
  const panels = [
    {title:'① 정면 파워 반복', action:'power-setup', path:'M150 85V132', note:'LT는 중심을 낮춰 버틴다'},
    {title:'② 안쪽 잽', action:'inside-jab', path:'M150 85Q175 98 190 120', note:'안쪽 카운터를 떠올리게 한다'},
    {title:'③ 바깥 어깨 공략', action:'outside-counter', path:'M150 85Q65 105 80 180Q95 235 205 228', note:'QB의 던지는 팔까지 접근'}
  ];
  return `<section aria-label="${escapeXml(item.title)}" style="max-width:100%;min-width:0;overflow-wrap:anywhere">
    ${panels.map((p,i)=>`<div data-panel="${i+1}"><p><strong>${p.title}</strong> · ${p.note}</p>
      <svg class="play-diagram" viewBox="0 0 320 280" role="img" aria-label="${p.title}" style="display:block;width:100%;max-width:100%;height:auto">
        <defs><marker id="power-counter-${i}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path fill="#ff5b68" d="M0 0L10 5L0 10z"/></marker></defs>
        <rect class="field-bg" width="320" height="280" rx="12"/>
        <text class="mini-label" x="18" y="30">바깥 ← · → 안쪽</text>
        <path class="line-scrimmage" d="M20 125H300"/>
        <path data-action="${p.action}" d="${p.path}" fill="none" stroke="#ff5b68" stroke-width="4" ${i===1?'stroke-dasharray="5 5"':''} marker-end="url(#power-counter-${i})"/>
        ${player(150,65,'D','defense',18)}${player(150,155,'LT','offense',20)}${player(230,230,'QB','offense',20)}
        ${i===0?'<path d="M130 180H170" stroke="#78c8ff" stroke-width="5"/>':''}
        ${i===2?'<circle data-action="arm-contact" cx="207" cy="228" r="7" fill="#ffd54a"/>':''}
      </svg></div>`).join('')}
    <p>공격: 흰색 · 수비: 빨강 · 파랑: 버티는 중심 · 화살표: 러시 방향 · 점선: 안쪽 잽 · 노랑 점: 팔 접촉</p>
  </section>`;
}

function qbSneakAssignment(item) {
  return `<section aria-label="${escapeXml(item.title)}" style="max-width:100%;min-width:0;overflow-wrap:anywhere">
    <p><strong>① 3rd &amp; 1 · 4Q 3:56 · NYG 11</strong></p>
    <svg class="play-diagram" viewBox="0 0 320 320" role="img" aria-label="QB 전진과 선택적 후방 지원" style="display:block;width:100%;max-width:100%;height:auto">
      <defs><marker id="sneak-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path fill="#ffd54a" d="M0 0L10 5L0 10z"/></marker></defs>
      <rect class="field-bg" width="320" height="320" rx="12"/>
      <text class="mini-label" x="16" y="28">전진 목표 ↑ · 거리 비례 아님</text>
      <path d="M20 70H300" stroke="#ffd54a" stroke-width="2"/>
      <path class="line-scrimmage" d="M20 150H300"/>
      <path data-action="line-block" d="M90 135V100M230 135V100" stroke="#78c8ff" stroke-width="5"/>
      <path data-action="qb-advance" d="M160 195V110" stroke="#ffd54a" stroke-width="4" marker-end="url(#sneak-arrow)"/>
      <path data-action="optional-support" d="M160 265V240" stroke="#ffd54a" stroke-width="3" stroke-dasharray="4 4" marker-end="url(#sneak-arrow)"/>
      ${player(90,165,'OL','offense',18)}${player(230,165,'OL','offense',18)}${player(160,215,'QB','offense',18)}${player(160,290,'RB','offense',18)}
    </svg>
    <p>② 파랑: 전방 블록 · 노랑: QB 전진<br>점선: 선택적인 후방 지원</p>
    <details><summary>후방 지원은 모든 sneak의 필수 역할일까요?</summary><p>아닙니다. Harbaugh는 이 콜에서 Skattebo가 미는 임무가 아니었다고 설명했습니다.</p></details>
    <p><strong>③ 챌린지 뒤 0야드 → 4th &amp; 1</strong></p>
    <p>역할 관계를 보여주는 일반 개념도이며 실제 정렬·수비 갭 책임의 재현이 아닙니다.</p>
  </section>`;
}

function twoBackLeadPlayAction(item) {
  const diagramPlayer = (...args) => player(...args)
    .replace('<circle ', `<circle style="fill:${args[3] === 'defense' ? '#ff8790' : '#e2e8f0'};stroke:#64748b" `)
    .replace('<text ', '<text style="fill:#0f172a;font:12px sans-serif" ');
  const panels = [
    ['alignment', '① 출발: 센터 바로 뒤 QB', 'FB는 RB 앞에 · 공격 방향 ↑'],
    ['run', '② 러닝: FB가 먼저 길을 연다', '실선: RB 전진 · 파랑: FB 블록'],
    ['play-action', '③ 플레이액션: QB가 공 회수', '점선: 패스 예시 · LB는 러닝 판단']
  ];
  return `<section aria-label="${escapeXml(item.title)}" style="max-width:100%;min-width:0">
    <p>일반 개념도 · 실제 경기 배치 재현 아님. 핵심 역할만 표시합니다.</p>
    ${panels.map(([kind, title, legend], i) => `<div data-panel="${kind}">
      <p><strong>${title}</strong></p>
      <svg class="play-diagram" viewBox="0 0 320 340" role="img" aria-label="${title}" style="display:block;width:100%;max-width:100%;height:auto">
        <defs><marker id="two-back-${i}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path fill="#ffd54a" d="M0 0L10 5L0 10z"/></marker></defs>
        <rect class="field-bg" width="320" height="340" rx="12"/>
        <text x="16" y="26" fill="#cbd5e1" font-size="14">공격 ↑ · 러닝과 커버 책임 구분</text>
        <path class="line-scrimmage" d="M16 150H304" style="stroke:#78c8ff;stroke-width:2"/>
        <text x="18" y="144" fill="#cbd5e1" font-size="12">LOS</text>
        ${i===2?'<rect x="190" y="42" width="110" height="55" rx="8" fill="#78c8ff" opacity="0.18"/><text x="198" y="65" fill="#cbd5e1" font-size="14">뒤 공간 커버</text>':''}
        ${diagramPlayer(160,78,'LB','defense',18)}${diagramPlayer(160,145,'C','offense',16)}
        ${diagramPlayer(i===2?100:160,i===2?280:184,'QB','offense',18)}
        ${diagramPlayer(i===0?160:222,i===0?235:120,'FB','offense',18)}
        ${diagramPlayer(i===0?160:222,i===0?290:220,'RB','offense',18)}
        ${i>0?`<path data-action="lead-block" d="M222 185V145" stroke="#78c8ff" stroke-width="5" fill="none"/>
          <path data-action="run-path" d="M222 255V155" stroke="#ffd54a" stroke-width="3" fill="none" ${i===2?'stroke-dasharray="4 4"':''} marker-end="url(#two-back-${i})"/>`:''}
        ${i===1?'<ellipse data-ball="RB" cx="242" cy="220" rx="5" ry="8" fill="#ffd54a"/>':''}
        ${i===2?`<ellipse data-ball="QB" cx="121" cy="280" rx="5" ry="8" fill="#ffd54a"/>
          <path data-action="pass-path" d="M112 260Q125 145 260 100" fill="none" stroke="#ffd54a" stroke-width="3" stroke-dasharray="7 5" marker-end="url(#two-back-${i})"/>
          <path d="M160 98V119" stroke="#ff5b68" stroke-width="3"/>
          <text x="18" y="320" fill="#cbd5e1" font-size="14">노랑 공: QB 보유 · RB는 가짜 러닝</text>`:''}
        ${i===1?'<text x="18" y="320" fill="#cbd5e1" font-size="14">노랑 공: 핸드오프 뒤 RB 보유</text>':''}
      </svg><p>${legend}</p></div>`).join('')}
  </section>`;
}

function scrambleResetCatchRun(item) {
  const panels = [
    ['1 · 오른쪽 이동', 'qb-escape', '<path d="M90 230Q170 270 240 210"/>', 'Purdy: 압박을 피해 이동'],
    ['2 · 멈춰서 패스', 'reset-pass', '<path d="M240 210L130 110" stroke-dasharray="7 5"/>', '열린 McCaffrey에게 연결'],
    ['3 · 블록 뒤 전진', 'catch-run', '<path d="M130 210Q220 150 230 60"/>', 'Kittle · Watkins 전방 블록']
  ];
  return `<section class="scramble-reset-diagram" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr));gap:12px;min-width:0">
    ${panels.map(([label, action, path, note], i) => `<div style="min-width:0"><h4>${label}</h4>
      <svg class="play-diagram" style="width:100%;max-width:100%;height:auto" viewBox="0 0 320 310" role="img" aria-label="${escapeXml(item.title)}: ${label}">
        <rect class="field-bg" width="320" height="310" rx="12"/>
        <defs><marker id="scramble-reset-${i}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path fill="#ffd54a" d="M0 0L10 5L0 10z"/></marker></defs>
        <text x="16" y="28" fill="#cbd5e1" font-size="13">일반 역할 개념도 · 공격 ↑</text>
        <g data-action="${action}" fill="none" stroke="#ffd54a" stroke-width="3" marker-end="url(#scramble-reset-${i})">${path}</g>
        ${i===0?player(90,230,'QB'):i===1?player(240,230,'QB')+player(130,90,'RB'):player(130,230,'RB')}
        ${i===0?'<text x="25" y="180" fill="#ff8590" font-size="14">압박 →</text>':''}
        ${i===2?'<path d="M175 105l22 -14M195 79l15 24M245 120l22 -14M265 94l15 24" stroke="#78c8ff" stroke-width="5"/><text x="125" y="72" fill="#cbd5e1" font-size="13">Kittle</text><text x="240" y="152" fill="#cbd5e1" font-size="13">Watkins</text>':''}
        <text x="16" y="283" fill="#cbd5e1" font-size="14">${note}</text>
      </svg></div>`).join('')}
  </section>`;
}

function november17Diagram(item) {
  const tip = item.diagram.kind === 'teammate-deflection-secure';
  const panels = tip ? [
    ['① 원래 표적', 'intended-pass', `${player(90,235,'QB')}${player(200,95,'WR')}<path d="M90 215L200 118" stroke-dasharray="6 5"/>`, 'Brissett → Lane'],
    ['② 공의 방향 변화', 'deflection', `${player(125,160,'CB','defense')}<path d="M80 235L125 185" stroke-dasharray="6 5"/><path d="M145 160L235 110"/>`, 'Hart: 패스 굴절'],
    ['③ 확보 후 리턴', 'secure', `${player(210,140,'CB','defense')}<path d="M100 100L185 135"/><path d="M210 165L210 240"/>`, 'Phillips: 확보 · 9야드 리턴']
  ] : [
    ['① 뭉친 WR의 출발', 'bunch-release', `${player(145,135,'WR')}${player(115,195,'WR')}${player(185,195,'WR')}<path d="M115 218Q65 195 55 145"/>`, '앞: Williams · 뒤: St. Brown'],
    ['② flat으로 짧은 패스', 'flat-catch', `${player(230,240,'QB')}${player(65,160,'WR')}<path d="M210 230L85 175" stroke-dasharray="6 5"/>`, 'Goff → St. Brown'],
    ['③ 첫 태클과 추격', 'pursuit', `${player(80,205,'WR')}${player(145,180,'CB','defense')}${player(245,95,'D','defense')}<path d="M80 180L80 75"/><path d="M145 157L100 145M225 95L100 75" stroke="#78c8ff" stroke-dasharray="5 4"/>`, 'Gonzalez 첫 태클 · 동료 추격']
  ];
  return `<section style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr));gap:12px;min-width:0">${panels.map(([label,action,body,note],i)=>`<div style="min-width:0"><h4>${label}</h4><svg class="play-diagram" style="width:100%;max-width:100%;height:auto" viewBox="0 0 320 330" role="img" aria-label="${escapeXml(item.title)}: ${label}"><rect class="field-bg" width="320" height="330" rx="12"/><text x="14" y="27" fill="#cbd5e1" font-size="13">일반 개념도 · 공격 ↑ · 실제 좌표 아님</text><defs><marker id="${item.diagram.kind}-${i}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path fill="#ffd54a" d="M0 0L10 5L0 10z"/></marker></defs><g data-action="${action}" fill="none" stroke="#ffd54a" stroke-width="3" marker-end="url(#${item.diagram.kind}-${i})">${body}</g><text x="14" y="290" fill="#cbd5e1" font-size="14">${note}</text><text x="14" y="314" fill="#cbd5e1" font-size="12">${tip?'점선: 원래 패스 · 실선: 굴절/리턴':'노랑: 공격 · 파랑: 수비 추격'}</text></svg></div>`).join('')}</section>`;
}

function fiveOutPressure(item) {
  return `<section style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr));gap:12px;min-width:0">${[false,true].map((release,i)=>`<div style="min-width:0"><h4>${release?'② RB·TE 루트 · 표적 5명':'① RB·TE 보호 · 표적 3명'}</h4><svg class="play-diagram" style="width:100%;max-width:100%;height:auto" viewBox="0 0 320 360" role="img" aria-label="${escapeXml(item.title)}: ${release?'다섯 루트':'보호 잔류'}"><rect class="field-bg" width="320" height="360" rx="12"/><text x="14" y="25" fill="#cbd5e1" font-size="13">일반 개념도 · 실제 경기 배치 아님</text><defs>${[['threat','#ff8590'],['rush','#ff5b68'],['drop','#78c8ff'],['route','#ffd54a']].map(([key,color])=>`<marker id="five-${i}-${key}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path fill="${color}" d="M0 0L10 5L0 10z"/></marker>`).join('')}</defs>
    <path data-action="pressure-threat" d="M110 70L130 112M210 70L190 112" stroke="#ff8590" stroke-width="2" stroke-dasharray="3 5" marker-end="url(#five-${i}-threat)"/>
    <path data-action="actual-rush" d="M130 120L145 180" stroke="#ff5b68" stroke-width="3" marker-end="url(#five-${i}-rush)"/>
    <path data-action="coverage-drop" d="M190 120L225 80" stroke="#78c8ff" stroke-width="3" stroke-dasharray="7 4" marker-end="url(#five-${i}-drop)"/>
    <path d="M20 195H300" stroke="#789" stroke-dasharray="4 4"/>
    ${[40,160,280].map(x=>`<path d="M${x} 225V155" stroke="#ffd54a" stroke-width="3" marker-end="url(#five-${i}-route)"/>${player(x,244,'WR','offense',16)}`).join('')}
    ${player(160,285,'QB','offense',18)}${player(90,260,'RB','offense',17)}${player(230,260,'TE','offense',17)}
    ${release?'<path d="M90 240L75 175M230 240L245 175" stroke="#ffd54a" stroke-width="3" marker-end="url(#five-'+i+'-route)"/>':'<path d="M78 229H102M218 229H242" stroke="#ffd54a" stroke-width="5"/>'}
    <text x="14" y="320" fill="#cbd5e1" font-size="13">점선 위협 ≠ 실제 러시(빨강 실선)</text><text x="14" y="344" fill="#cbd5e1" font-size="13">파랑 점선: 커버 복귀 · 노랑: 공격</text></svg></div>`).join('')}</section>`;
}

function november19Diagram(item) {
  const reverse = item.diagram.kind === 'reverse-misdirection-lead-block';
  const panels = reverse ? [
    ['① 오른쪽 모션·피치', 'right-pitch', `${player(130,210,'QB')}${player(245,230,'RB')}<path d="M150 215L220 230" stroke="#ffd54a"/><path d="M65 160H250" stroke="#78c8ff" stroke-dasharray="5 5"/>`, 'Juszczyk 모션 · Black 피치'],
    ['② 반대 방향으로 공 전환', 'reverse-transfer', `${player(245,190,'RB')}${player(85,240,'WR')}<path d="M225 200L108 233" stroke="#ffd54a"/><path d="M90 95H250" stroke="#aab4c0"/>`, 'Black → Deebo · 회색: 수비 추격'],
    ['③ 블록 뒤 왼쪽 전진', 'lead-block', `${player(240,240,'WR')}<path d="M220 235Q80 235 65 90" stroke="#ffd54a"/><path d="M95 140l20 -12M140 170l20 -12M185 200l20 -12" stroke="#78c8ff" marker-end="none"/>`, 'Watkins · Williams · Purdy 블록']
  ] : [
    ['① 양옆 탈출로 제한', 'edge-contain', `${player(160,230,'QB')}<path d="M45 100Q40 200 125 230M275 100Q280 200 195 230" stroke="#ff5b68"/>`, 'Winters · Downs: 바깥 압박'],
    ['② 안쪽 압박과 전진', 'interior-finish', `${player(160,230,'QB')}<path d="M100 100Q130 135 145 185M220 100Q245 145 180 185" stroke="#ff5b68"/><path d="M160 210V170" stroke="#ffd54a"/>`, 'Ogbonnia · Houston: 안쪽 돌파'],
    ['③ 공동 색으로 마무리', 'shared-sack', `${player(160,185,'QB')}<path d="M85 135L130 170M235 135L190 170" stroke="#ff5b68"/>`, 'Purdy · 2야드 손실 공동 색']
  ];
  return `<section style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr));gap:12px;min-width:0">${panels.map(([label,action,body,note],i)=>`<div style="min-width:0"><h4>${label}</h4><svg class="play-diagram" style="width:100%;max-width:100%;height:auto" viewBox="0 0 320 340" role="img" aria-label="${escapeXml(item.title)}: ${label}"><rect class="field-bg" width="320" height="340" rx="12"/><text x="14" y="28" fill="#cbd5e1" font-size="13">공격 방향 ↑ · 역할과 공의 흐름</text><defs><marker id="nov19-${reverse}-${i}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path fill="context-stroke" d="M0 0L10 5L0 10z"/></marker></defs><g data-action="${action}" fill="none" stroke-width="3" marker-end="url(#nov19-${reverse}-${i})">${body}</g><text x="14" y="283" fill="#cbd5e1" font-size="13">${note}</text><text x="14" y="309" fill="#cbd5e1" font-size="12">${reverse?'파랑 점선: 모션 · 노랑: 공/주자':'빨강: 수비 압박 · 노랑: QB 이동'}</text><text x="14" y="329" fill="#cbd5e1" font-size="12">${reverse?'① 피치 · ② 공 전환 · ③ 주자 이동':'양옆 제한 → 안쪽 돌파 → 공동 색'}</text></svg></div>`).join('')}</section>`;
}

function rbKeyReadFocus(item) {
  const steps = [
    ['① 읽기 대상', 'read-key', 'RB → 필요한 단서', '콜이 요구한 키부터 확인'],
    ['② 현재 움직임', 'current-movement', '단서 → 방향 판단', '미리 예상한 길에 고정하지 않기'],
    ['③ 결과와 과정', 'decision-result', '판단 → 전진 결과', '수비 통제·블로킹도 함께 보기']
  ];
  return `<section aria-label="${escapeXml(item.title)}" style="max-width:100%;min-width:0;overflow-wrap:anywhere"><p>일반 개념도 · 실제 정렬이나 선수의 시선 재현이 아닙니다.</p>${steps.map(([label,action,flow,note],i)=>`<details ${i===0?'open':''} style="min-width:0"><summary style="cursor:pointer;padding:12px">${label}</summary><svg class="play-diagram" viewBox="0 0 320 150" role="img" aria-label="${flow}" style="display:block;width:100%;max-width:100%;height:auto"><rect width="320" height="150" rx="12" fill="#142333"/><g data-action="${action}"><rect x="16" y="30" width="288" height="48" rx="12" fill="#253c50" stroke="#ffd54a"/><text x="160" y="60" text-anchor="middle" fill="#ffd54a" font-size="20">${flow}</text><text x="160" y="115" text-anchor="middle" fill="#e2e8f0" font-size="15">${note}</text></g></svg></details>`).join('')}</section>`;
}

function islandTackleProtection(item) {
  const panels = [['alignment','① OL 다섯 명 · RT 위치'],['individual-blocks','② 각자의 러셔 · 도움 없이'],['quick-release','③ 블록 + QB의 빠른 패스']];
  return `<section aria-label="${escapeXml(item.title)}" style="max-width:100%;min-width:0;overflow-wrap:anywhere"><p>일반 개념도 · 실제 정렬 재현 아님 · 공격 ↑</p>
    ${panels.map(([key,label],i)=>`<div data-panel="${key}" style="min-width:0"><h4>${label}</h4>
      <svg class="play-diagram" viewBox="0 0 320 300" role="img" aria-label="${label}" style="display:block;width:100%;max-width:100%;height:auto">
        <rect class="field-bg" width="320" height="300" rx="12"/>
        <path class="line-scrimmage" d="M16 145H304"/>
        ${['LT','LG','C','RG','RT'].map((pos,n)=>{const x=40+n*60;return `<g data-pair="${pos}">${i>0?`<path d="M${x} 103V142M${x-12} 142H${x+12}" stroke="#78c8ff" stroke-width="4"/>`:''}${player(x,80,'D','defense',17)}<g data-position="${pos}">${pos==='RT'?`<rect x="${x-23}" y="155" width="46" height="50" rx="10" fill="none" stroke="#ffd54a" stroke-width="3"/>`:''}${player(x,180,pos,'offense',17)}</g></g>`;}).join('')}
        ${player(160,255,'QB','offense',20)}
        ${i===2?'<path data-action="qb-release" d="M180 240L305 110l-12 5m12-5l-3 13" fill="none" stroke="#ffd54a" stroke-width="3" stroke-dasharray="7 5"/>':''}
        <text x="16" y="28" fill="#cbd5e1" font-size="13">빨강: 수비 · 흰색: 공격 · RT 강조</text>
        <text x="16" y="290" fill="#cbd5e1" font-size="12">${i===0?'오른쪽 끝 RT · 다섯 러셔 확인':i===1?'파랑: 5쌍 블록 책임 · RT 도움 없음':'노랑 점선: 패스 · 특정 루트 재현 아님'}</text>
      </svg></div>`).join('')}</section>`;
}

function stickNodZoneWindow(item) {
  const panels = [
    ['① 바깥으로 꺾는 모양', 'outside-fake', 'M160 230V150H245', 'TE: 첫 방향 전환 →'],
    ['② 수비가 바깥으로 반응', 'defender-reaction', 'M180 110H270', '수비 이동 → 중앙 공간'],
    ['③ 중앙 재진입 · 패스', 'middle-return', 'M245 150Q210 120 160 70', 'TE: 중앙으로 다시 ↑']
  ];
  return `<section aria-label="${escapeXml(item.title)}" style="max-width:100%;min-width:0;overflow-wrap:anywhere">
    <p>일반 개념도 · 실제 정렬 재현 아님 · 공격 ↑</p>
    ${panels.map(([label, action, path, note], i)=>`<div data-panel="${i+1}" style="min-width:0"><h4>${label}</h4>
      <svg class="play-diagram" viewBox="0 0 320 310" role="img" aria-label="${label}" style="display:block;width:100%;max-width:100%;height:auto">
        <rect class="field-bg" width="320" height="310" rx="12"/>
        <defs><marker id="stick-nod-${i}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path fill="${i===1?'#ff5b68':'#ffd54a'}" d="M0 0L10 5L0 10z"/></marker></defs>
        <text x="16" y="28" fill="#cbd5e1" font-size="14">${note}</text>
        <path class="line-scrimmage" d="M16 245H304"/>
        ${i>0?'<ellipse cx="160" cy="80" rx="50" ry="30" fill="#78c8ff" fill-opacity="0.15" stroke="#78c8ff" stroke-dasharray="5 4"/>':''}
        <path data-action="${action}" d="${path}" fill="none" stroke="${i===1?'#ff5b68':'#ffd54a'}" stroke-width="4" ${i===1?'stroke-dasharray="4 5"':''} marker-end="url(#stick-nod-${i})"/>
        ${player(i===0?160:245,i===0?230:150,'TE','offense',18)}${player(i===0?180:270,90,'D','defense',18)}${player(100,270,'QB','offense',18)}
        ${i===2?'<path data-action="qb-pass" d="M105 248L155 100" fill="none" stroke="#78c8ff" stroke-width="3" stroke-dasharray="8 6"/>':''}
      </svg></div>`).join('')}
    <p>노랑: TE 루트 · 빨강 점선: 수비 반응 · 파랑 점선: 패스</p>
  </section>`;
}

function twoMinuteMiddleSpike(item) {
  const steps = [
    ['pass', '0:39', 'WAS28 → 50', '중앙 패스 22야드', '포구 뒤 빠르게 다음 스냅 정렬'],
    ['spike', '0:24', '50', '첫 번째 스파이크', '시계를 멈추고 다음 전진 준비'],
    ['pass', '0:23', '50 → CIN8', '중앙 크로서 42야드', '큰 전진 뒤 다시 재정렬'],
    ['spike', '0:05', 'CIN8', '두 번째 스파이크', '킥 유닛을 위한 시간 보존'],
    ['kick', '0:04', 'CIN8', '26야드 필드골 시도', 'Stevens의 결승 킥']
  ];
  return `<section aria-label="${escapeXml(item.title)}" style="box-sizing:border-box;max-width:100%;min-width:0;overflow-wrap:anywhere">
    <p>경기 기록 시간선 · 경기 시계 · 실제 선수 정렬 재현 아님</p>
    <ol style="box-sizing:border-box;max-width:100%;padding-inline-start:1.5em">${steps.map(([action, clock, spot, label, detail]) => `<li data-action="${action}" style="margin-block:1em;border-inline-start:3px solid ${action === 'spike' ? '#78c8ff' : '#ffd54a'};padding-inline-start:0.75em"><strong>${clock} · ${spot}</strong><br><b>${label}</b><br>${detail}</li>`).join('')}</ol>
    <p>전진 → 정렬 → 시계 정지 → 다시 전진 → 킥 준비</p>
  </section>`;
}

function flatReleaseMiddleWindow(item) {
  const panels = [['condensed','① 좁은 대형에서 출발'],['flat-release','② RB 플랫 · 수비 폭 확대'],['middle-window','③ TE 중앙 창 · 경합 포구']];
  return `<section style="max-width:100%;min-width:0;overflow-wrap:anywhere"><p>일반 개념도 · 실제 선수 배치 재현 아님 · 공격 ↑</p>${panels.map(([key,label],i)=>`<div data-panel="${key}" style="min-width:0"><h4>${label}</h4>
    <svg class="play-diagram" viewBox="0 0 320 310" role="img" aria-label="${escapeXml(item.title)}: ${label}" style="display:block;width:100%;max-width:100%;height:auto">
      <rect class="field-bg" width="320" height="310" rx="12"/>
      <path class="line-scrimmage" d="M16 200H304"/>
      <text x="16" y="28" fill="#cbd5e1" font-size="13">플랫: 라인 가까운 바깥 공간</text>
      ${i>0?'<path data-action="rb-flat" d="M195 250Q275 250 280 210" fill="none" stroke="#ffd54a" stroke-width="4"/><path data-action="underneath-widen" d="M185 160L260 165" stroke="#ff5b68" stroke-width="3" stroke-dasharray="5 4"/>':''}
      ${i===2?'<ellipse cx="175" cy="120" rx="40" ry="30" fill="#78c8ff" fill-opacity="0.2"/><path data-action="middle-pass" d="M140 260L175 125" stroke="#78c8ff" stroke-width="3" stroke-dasharray="7 5"/>':''}
      <path d="${i===0?'M210 220V195':i===1?'M210 220V150L195 130':'M210 220V150L175 105'}" fill="none" stroke="#ffd54a" stroke-width="3"/>
      ${player(140,270,'QB','offense',17)}${player(i===0?195:280,i===0?250:210,'RB','offense',17)}${player(i===2?175:210,i===2?105:i===1?150:220,'TE','offense',17)}
      ${player(i===0?185:260,160,'LB','defense',17)}<g data-role="deep-defender">${player(i===2?200:190,i===2?75:65,'S','defense',17)}</g>
      <text x="16" y="300" fill="#cbd5e1" font-size="12">노랑: 루트 · 빨강: 수비 · 파랑: 패스 창</text>
    </svg></div>`).join('')}</section>`;
}

function endzoneBoundaryCatch(item) {
  return `<section style="max-width:100%;min-width:0;overflow-wrap:anywhere">
    <p>관계 개념도 · 실제 전체 배치 재현 아님</p>
    <p>시작 9초 · 3rd-and-goal → 6야드 TD · 득점 뒤 3초</p>
    <svg class="play-diagram" viewBox="0 0 360 350" role="img" aria-label="${escapeXml(item.title)}" style="display:block;width:100%;max-width:100%;height:auto">
      <title>${escapeXml(item.title)}</title>
      <desc>오른쪽 뒤 모서리에서 캐치할 공간과 경계선 안 착지 공간을 구분한다. 수비는 바깥으로 압박한다. 경로는 개념이며 거리 비례가 아니다.</desc>
      <defs><marker id="boundary-yellow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path fill="#ffd54a" d="M0 0L10 5L0 10z"/></marker><marker id="boundary-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path fill="#ff5b68" d="M0 0L10 5L0 10z"/></marker></defs>
      <rect width="360" height="350" rx="12" fill="#123b2b"/>
      <path d="M20 60H320V310" fill="none" stroke="white" stroke-width="4"/>
      <text x="20" y="40" fill="white" font-size="14">엔드존 뒤 경계선 · 오른쪽 모서리 ↗</text>
      <ellipse data-region="catch" cx="283" cy="95" rx="23" ry="20" fill="#ffd54a" fill-opacity="0.35" stroke="#ffd54a"/>
      <rect data-region="inbounds-landing" x="270" y="122" width="38" height="30" rx="5" fill="#78c8ff" fill-opacity="0.35" stroke="#78c8ff"/>
      <path data-action="receiver-direction" d="M170 265Q235 200 277 118" fill="none" stroke="#ffd54a" stroke-width="4" marker-end="url(#boundary-yellow)"/>
      <path data-action="defender-pressure" d="M230 166L310 115" fill="none" stroke="#ff5b68" stroke-width="4" marker-end="url(#boundary-red)"/>
      ${player(170,275,'WR','offense',18)}${player(220,180,'DB','defense',18)}
      <text x="24" y="91" fill="#ffd54a" font-size="14">노랑 원: 공을 잡는 영역</text>
      <text x="24" y="125" fill="#78c8ff" font-size="14">파랑: 경계선 안 착지</text>
      <text x="24" y="220" fill="#ff9aa3" font-size="14">수비: 바깥쪽으로 압박 ↗</text>
      <text x="24" y="330" fill="white" font-size="13">WR 진행 ↗ · 공과 발의 공간을 함께 보기</text>
    </svg></section>`;
}

function twoEdgePressureFumbleRecovery(item) {
  return `<section aria-label="${escapeXml(item.title)}" style="max-width:100%;min-width:0;overflow-wrap:anywhere">
    <svg class="play-diagram" viewBox="0 0 360 390" role="img" aria-label="두 방향 압박과 공 회수" style="display:block;width:100%;max-width:100%;height:auto">
      <rect class="field-bg" width="360" height="390" rx="12"/>
      <text x="16" y="28" fill="#cbd5e1" font-size="14">3rd &amp; 15 · 공격 ↑ · 거리 비례 아님</text>
      <path class="line-scrimmage" d="M16 120H344"/>
      <text x="16" y="110" fill="#cbd5e1" font-size="13">스냅선</text>
      <defs><marker id="two-edge-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path fill="#ff5b68" d="M0 0L10 5L0 10z"/></marker></defs>
      <path data-action="two-edge-pressure" d="M65 100Q55 200 145 225M295 100Q305 200 215 225" fill="none" stroke="#ff5b68" stroke-width="4" marker-end="url(#two-edge-arrow)"/>
      ${player(180,230,'QB')}
      <text x="40" y="75" fill="#cbd5e1" font-size="15">Watt</text><text x="265" y="75" fill="#cbd5e1" font-size="15">Herbig</text>
      <text x="165" y="270" fill="#cbd5e1" font-size="15">Nix</text>
      <ellipse data-action="loose-ball" cx="225" cy="285" rx="6" ry="9" fill="#ffd54a"/>
      <text x="240" y="290" fill="#ffd54a" font-size="13">놓친 공</text>
      <rect data-action="endzone-recovery" x="16" y="315" width="328" height="55" rx="8" fill="#285376"/>
      <text x="35" y="348" fill="white" font-size="16">자기 엔드존: Watt 회수 → 수비 TD</text>
    </svg>
    <p>일반 개념도 · 실제 좌표 재현 아님. 빨강은 두 방향 압박, 노랑은 공입니다. 공의 이동 경로와 강제 펌블 책임은 표시하지 않습니다.</p>
    <ol><li><strong>앞선 다운이 만든 거리</strong><p>러닝 5야드 손실과 패스 불완전 뒤 3rd-and-15. 공격은 긴 거리를 남기기 전 손실부터 줄여야 합니다.</p></li>
    <li><strong>두 방향 압박</strong><p>Labriola의 설명처럼 Watt와 Herbig가 두 각도에서 접근합니다. 한쪽 회피만으로 안전해지기 어려워 QB의 빠른 공 처리가 중요합니다.</p></li>
    <li><strong>공 확보까지 마무리</strong><p>Nix의 펌블을 Watt가 엔드존에서 회수합니다. 회수자와 강제 펌블 책임은 별개이며, 수비는 압박 뒤 공 소유까지 확보해야 합니다.</p></li></ol>
  </section>`;
}

function counterHotWrBluffRelease(item) {
  const panels = [
    {label:'① 가드 풀 · 러닝 페이크', paths:'<path data-action="guard-pull" d="M70 110Q130 155 210 110" stroke="#78c8ff"/><path data-action="run-fake" d="M100 205L170 205" stroke="#ffd54a"/>', actors:player(60,100,'G')+player(80,205,'QB')+player(200,205,'RB')},
    {label:'② WR 블록 동작 · 수비 반응', paths:'<path data-action="wr-bluff" d="M80 180L120 135" stroke="#78c8ff"/><path data-action="defense-reaction" d="M210 85L175 130" stroke="#ff5b68" stroke-dasharray="3 5"/>', actors:player(65,200,'WR')+player(220,65,'D','defense')},
    {label:'③ WR 해제 · QB 패스', paths:'<path data-action="wr-release" d="M200 160L200 85" stroke="#78c8ff"/><path data-action="qb-pass" d="M80 210L180 85" stroke="#ffd54a" stroke-dasharray="10 7"/>', actors:player(65,225,'QB')+player(200,185,'WR')}
  ];
  return `<section class="counter-hot-wr" aria-label="${escapeXml(item.title)}" style="width:100%;min-width:0;overflow-wrap:anywhere">
    <p>역할 개념도 · 실제 정렬 재현 아님. 화살표는 역할 전환을 설명하며 실제 루트 방향·거리를 뜻하지 않습니다.</p>
    ${panels.map((p,i)=>`<svg data-step="${i+1}" class="play-diagram" viewBox="0 0 300 280" role="img" aria-label="${p.label}" style="display:block;width:100%;max-width:100%;height:auto">
      <defs><marker id="wr-hot-${i}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path fill="context-stroke" d="M0 0L10 5L0 10z"/></marker></defs>
      <rect class="field-bg" width="300" height="280" rx="12"/><text x="12" y="27" fill="currentColor" font-size="15">${p.label}</text>
      <g fill="none" stroke-width="4" marker-end="url(#wr-hot-${i})">${p.paths}</g>${p.actors}
    </svg>`).join('')}
    <p>파랑 실선: 이동·블록 동작 / 빨강 짧은 점선: 수비 반응 / 노랑 긴 점선: 패스 / 노랑 실선: 러닝 페이크. D는 수비 역할입니다.</p>
  </section>`;
}

function outsideZoneStretchRead(item) {
  const panels = [
    {label:'① 함께 가로로 이동', actors:player(95,190,'OL')+player(155,190,'OL')+player(110,280,'RB'),paths:'<path data-action="zone-block" d="M95 165L140 145M155 165L200 145" stroke="#78c8ff"/><path d="M130 280Q200 280 250 230" stroke="#ffd54a" marker-end="url(#oz-run-0)"/>'},
    {label:'② 바깥 경계 · 안쪽 틈 읽기',actors:player(100,280,'RB')+player(290,115,'D','defense')+player(170,90,'LB','defense'),paths:'<path data-action="runner-read" d="M120 280Q230 275 265 180M215 250L205 165" stroke="#ffd54a" marker-end="url(#oz-run-1)"/><path data-action="edge-contain" d="M290 140L290 190" stroke="#ff5b68" stroke-dasharray="5 5"/><path data-action="inside-pursuit" d="M170 115L205 160" stroke="#ff5b68" stroke-dasharray="5 5"/>'},
    {label:'③ 진로 결정 · 접촉 이후 전진',actors:player(180,275,'RB')+player(120,160,'D','defense'),paths:'<path d="M180 250Q230 200 210 105" stroke="#ffd54a" marker-end="url(#oz-run-2)"/><path d="M140 175L175 210" stroke="#ff5b68" stroke-dasharray="5 5"/>'}
  ];
  return `<section aria-label="${escapeXml(item.title)}" style="width:100%;min-width:0">
    ${panels.map((p,i)=>`<svg data-step="${i+1}" class="play-diagram" viewBox="0 0 360 360" role="img" aria-label="${p.label}" style="display:block;width:100%;height:auto"><defs><marker id="oz-run-${i}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path fill="#ffd54a" d="M0 0L10 5L0 10z"/></marker></defs><rect class="field-bg" width="360" height="360" rx="12"/><text x="12" y="30" fill="#cbd5e1" font-size="16">${p.label}</text><text x="12" y="55" fill="#cbd5e1" font-size="13">공격 방향 ↑</text><g fill="none" stroke-width="4">${p.paths}</g>${p.actors}<text x="12" y="337" fill="#cbd5e1" font-size="13">일반 개념도 · 실제 배치 재현 아님</text></svg>`).join('')}
    <p>파랑 선: 블로킹 이동 · 노랑 화살표: 러닝 경로·선택지 · 빨강 점선: 수비 대응. 같은 플레이의 좌표나 거리 재현이 아닙니다.</p>
  </section>`;
}

function quickPassWindowDecision(item) {
  const labels = ['① 보호와 거리', '② 안쪽으로 열린 창', '③ 공 보유 · 좁아지는 창'];
  return `<section style="max-width:100%;min-width:0;overflow-wrap:anywhere"><p>일반 개념도 · 실제 정렬 재현 아님 · 공격 ↑</p>${labels.map((label,i)=>`<div data-panel="${i+1}" style="min-width:0"><h4>${label}</h4>
    <svg class="play-diagram" viewBox="0 0 320 310" role="img" aria-label="${escapeXml(item.title)}: ${label}. 공격 위쪽, 첫 다운 선 너머의 안쪽 창과 QB 판단" style="display:block;width:100%;max-width:100%;height:auto">
      <rect class="field-bg" width="320" height="310" rx="12"/>
      <text x="16" y="26" fill="#cbd5e1" font-size="13">공격 ↑ · 거리 비례 아님</text>
      <path d="M16 100H304" stroke="#ffd54a" stroke-width="2" stroke-dasharray="6 5"/><text x="16" y="90" fill="#ffd54a" font-size="13">첫 다운 선 · 5야드</text>
      <path class="line-scrimmage" d="M16 190H304"/><text x="16" y="181" fill="#cbd5e1" font-size="13">스크리미지</text>
      ${i>0?`<ellipse data-action="${i===1?'window-open':'window-narrow'}" cx="170" cy="65" rx="${i===1?55:22}" ry="24" fill="#ffd54a" fill-opacity="0.25" stroke="#ffd54a"/>`:''}
      <path data-action="inside-route" d="M265 210V65H195l10 -5m-10 5l10 5" fill="none" stroke="#ffd54a" stroke-width="3"/>
      ${player(160,260,'QB','offense',18)}${player(i===0?265:190,i===0?210:65,'WR','offense',17)}${player(i===0?280:i===1?245:220,i===0?145:50,'CB','defense',17)}
      ${i===2?'<path data-action="man-pursuit" d="M245 45L215 58" stroke="#ff5b68" stroke-width="3" stroke-dasharray="4 4"/>':''}
      <ellipse data-action="qb-hold" cx="181" cy="260" rx="4" ry="7" fill="#ffd54a"/>
      <text x="16" y="300" fill="#cbd5e1" font-size="12">노랑: 루트·창·공 · 빨강: 맨 커버 수비</text>
    </svg></div>`).join('')}</section>`;
}

function twoBackShotgunPassOptions(item) {
  return `<section style="max-width:100%;min-width:0;overflow-wrap:anywhere" aria-label="${escapeXml(item.title)}">
    <p><strong>20 personnel · RB 2 · TE 0 · WR 3</strong><br>일반 배치 예시 · 실제 스냅 재현 아님</p>
    <svg class="play-diagram" viewBox="0 0 320 280" role="img" aria-label="샷건 QB와 두 RB, 세 WR, OL 다섯 명. 공격 11명, 공격 방향 위쪽" style="display:block;width:100%;max-width:100%;height:auto">
      <rect class="field-bg" width="320" height="280" rx="12"/>
      <text x="16" y="28" fill="#cbd5e1" font-size="13">공격 ↑ · 샷건 · TE 없음</text>
      <path class="line-scrimmage" d="M12 130H308"/>
      ${[100,130,160,190,220].map(x=>player(x,145,'OL','offense',13)).join('')}
      ${player(25,145,'WR','offense',15)}${player(65,180,'WR','offense',15)}${player(290,145,'WR','offense',15)}
      ${player(160,215,'QB','offense',16)}${player(110,235,'RB','offense',16)}${player(210,235,'RB','offense',16)}
    </svg>
    <details open><summary>1 · 인원 확인</summary><p>OL 5명과 QB 1명, RB 2명, WR 3명이다. 러닝백 수만으로 러닝을 예측하지 않는다.</p></details>
    <p>아래는 서로 다른 선택이다. 같은 RB가 동시에 두 임무를 수행하는 그림이 아니다.</p>
    <details><summary>2A · 보호에 남는 선택</summary><p>RB가 QB 주변에 남아 압박을 막는다. 수비는 보호 인원과 실제 패스 출구를 따로 읽는다.</p></details>
    <details><summary>2B · 패스 릴리스 선택</summary><p>RB가 백필드를 벗어나 패스 출구가 된다. 수비는 따라갈지 다른 수비수에게 인계할지 소통해야 한다.</p></details>
    <details open><summary>3 · 수비의 인계</summary><p>러닝 통로를 지키면서 실제로 나온 패스 출구를 맡는다. 특정 커버리지 콜이나 실제 수비 실수를 재현한 것은 아니다.</p></details>
  </section>`;
}

function tossPullLeadHurdle(item) {
  const panel = (label, drawing) => `<svg class="play-diagram" viewBox="0 0 320 190" role="img" aria-label="${label}" style="display:block;width:100%;max-width:100%;height:auto"><rect class="field-bg" width="320" height="190" rx="12"/><text x="14" y="25" fill="#cbd5e1" font-size="14">${label}</text>${drawing}</svg>`;
  return `<section aria-label="${escapeXml(item.title)}" style="max-width:100%;min-width:0;overflow-wrap:anywhere">
    <p>일반 개념도 · 실제 정렬·거리 재현 아님 · 2nd &amp; 1 at LA 5</p>
    ${panel('1 · 피치: 공을 바깥으로', `${player(245,100,'QB')}${player(90,130,'RB')}<path class="pass-path" d="M220 105 Q170 150 115 130"/><text x="200" y="160" fill="#cbd5e1" font-size="13">Mahomes</text><text x="60" y="170" fill="#cbd5e1" font-size="13">Walker</text>`)}
    ${panel('2 · 선행 블록: 태클이 먼저 이동', `${player(220,145,'LT')}${player(90,70,'CB','defense')}<path class="route-path" d="M198 140 Q90 145 90 100"/><path class="pressure-path" d="M70 98 H110"/><text x="190" y="180" fill="#cbd5e1" font-size="13">Benson</text><text x="45" y="45" fill="#cbd5e1" font-size="13">McDuffie</text>`)}
    ${panel('3 · 마무리: 블록 접점 너머 골라인', `<path class="line-scrimmage" d="M15 60H305"/><text x="190" y="50" fill="#cbd5e1" font-size="13">GOAL LINE</text>${player(100,145,'RB')}<path class="route-path" d="M100 120 Q45 75 100 40"/><ellipse cx="115" cy="95" rx="22" ry="12" fill="#78c8ff"/><text x="155" y="110" fill="#cbd5e1" font-size="13">블록 접점</text><text x="150" y="155" fill="#cbd5e1" font-size="13">Walker · 5-yard TD</text>`)}
  </section>`;
}

function heavyToEmptyMatchup(item) {
  const panel = (label, drawing) => `<svg class="play-diagram" viewBox="0 0 320 190" role="img" aria-label="${label}" style="display:block;width:100%;max-width:100%;height:auto"><rect class="field-bg" width="320" height="190" rx="12"/><text x="14" y="25" fill="#cbd5e1" font-size="14">${label}</text>${drawing}</svg>`;
  return `<section aria-label="${escapeXml(item.title)}" style="max-width:100%;min-width:0;overflow-wrap:anywhere">
    <p>일반 관계 개념도 · 실제 좌표 재현 아님</p>
    ${panel('1 · 3TE 인원 → 무거운 수비', `${player(90,90,'TE')}${player(160,90,'TE')}${player(230,90,'TE')}<text x="22" y="150" fill="#cbd5e1" font-size="14">짧은 거리 러닝에 대비한 수비 인원</text>`)}
    ${panel('2 · 같은 인원 → 다섯 명 분산', `${[40,100,160,220,280].map(x => player(x,70,'O','offense',16)).join('')}<path class="pass-path" d="M160 90V125"/>${player(160,145,'D','defense',16)}<text x="190" y="118" fill="#cbd5e1" font-size="14">Kelce ↔ Bailey</text><text x="18" y="180" fill="#cbd5e1" font-size="13">O: 패스 출구 · D: 커버 담당</text>`)}
    ${panel('3 · 빠른 스냅 → 중앙 패스', `${player(65,115,'QB')}${player(250,115,'TE')}<path class="pass-path" d="M90 115H225"/><text x="110" y="95" fill="#cbd5e1" font-size="14">8야드 연결</text><text x="20" y="170" fill="#cbd5e1" font-size="13">수비 재정렬 전 시작 · 공격 기회 갱신</text>`)}
  </section>`;
}

function goalLineLowDriveJumpSplit(item) {
  const panel = (label, drawing, note) => `<svg class="play-diagram" viewBox="0 0 320 210" role="img" aria-label="${escapeXml(label)}" style="width:100%;max-width:100%;height:auto"><title>${escapeXml(label)}</title><rect width="320" height="210" rx="12" fill="#102b24"/><text x="14" y="25" fill="#fff" font-size="15">${label}</text><path d="M165 42V175" stroke="#fff" stroke-width="2" stroke-dasharray="5 4"/><text x="174" y="55" fill="#cbd5e1" font-size="12">골라인</text>${drawing}<text x="14" y="197" fill="#cbd5e1" font-size="13">${note}</text></svg>`;
  const qb = player(62,145,'QB','offense',18);
  const dl = player(190,145,'DL','defense',18);
  const lb = player(190,84,'LB','defense',18);
  return `<section class="goal-line-split" aria-label="${escapeXml(item.title)}" style="max-width:100%;min-width:0;overflow-wrap:anywhere"><p>일반 역할 개념도 · 실제 배치 재현 아님 · 옆에서 본 높이 관계 · 공격 →</p>
    ${panel('① 낮은 길과 점프를 구분', `${qb}${dl}${lb}<path d="M83 145H161M83 132Q120 50 161 84" fill="none" stroke="#f4cc58" stroke-width="3"/>`, '노랑: QB의 두 가지 전진 선택')}
    ${panel('② DL은 낮게, LB는 위로', `${qb}${dl}${lb}<path d="M168 145H141M168 84H141" stroke="#7dd3fc" stroke-width="4"/><text x="226" y="89" fill="#fff" font-size="12">점프 대비</text><text x="226" y="149" fill="#fff" font-size="12">낮은 길 저지</text>`, '점프 담당이 떠도 라인은 버텨야 한다')}
    ${panel('③ 아래쪽 선택도 라인이 저지', `${qb}${dl}${lb}<path d="M83 145H143" stroke="#f4cc58" stroke-width="4"/><path d="M150 130V160" stroke="#7dd3fc" stroke-width="5"/><text x="18" y="75" fill="#fff" font-size="13">위쪽 대안 제한</text>`, '두 역할의 협동으로 필요한 전진 차단')}
  </section>`;
}

function december8Concept(item) {
  const push = item.diagram.kind === 'te-direct-snap-double-push';
  const prefix = push ? 'direct-snap' : 'spill-fit';
  const panel = (n, label, drawing, note) => `<svg class="play-diagram" viewBox="0 0 320 210" role="img" aria-label="${escapeXml(label)}" style="display:block;width:100%;max-width:100%;height:auto"><title>${escapeXml(label)}</title><defs><marker id="${prefix}-${n}-o" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path fill="#f4cc58" d="M0 0L10 5L0 10z"/></marker><marker id="${prefix}-${n}-d" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path fill="#7dd3fc" d="M0 0L10 5L0 10z"/></marker></defs><rect width="320" height="210" rx="12" fill="#102b24"/><text x="12" y="24" fill="#fff" font-size="14">${label}</text>${drawing}<text x="12" y="197" fill="#cbd5e1" font-size="12">${note}</text></svg>`;
  const line = (n,d,defense=false) => `<path d="${d}" fill="none" stroke="${defense?'#7dd3fc':'#f4cc58'}" stroke-width="3" ${defense?'stroke-dasharray="5 3"':''} marker-end="url(#${prefix}-${n}-${defense?'d':'o'})"/>`;
  const content = push ? [
    panel(1,'① 센터 → TE 직접 스냅',`${player(160,65,'C')}${player(160,150,'TE')}${line(1,'M160 89V123')}`,'공의 전달 방향 ↓ · 전진 방향 ↑'),
    panel(2,'② 전방 블록 + 후방 지원',`${player(160,62,'OL','offense',17)}${player(160,112,'TE','offense',18)}${player(100,165,'OL1','offense',18)}${player(220,165,'OL2','offense',18)}${line(2,'M160 44V33')}${line(2,'M113 149L145 128')}${line(2,'M207 149L175 128')}`,'앞은 공간을 만들고 뒤의 두 OL은 밀어준다'),
    panel(3,'③ 구령보다 공의 출발 확인',`${player(160,65,'D','defense')}${player(160,145,'TE')}<path d="M25 105H295" stroke="#fff" stroke-dasharray="5 4"/><text x="22" y="48" fill="#fff" font-size="12">수비: 출발 규율</text>${line(3,'M160 122V110')}`,'변화하는 구령 · 성급한 출발은 오프사이드')
  ] : [
    panel(1,'① 엣지의 안쪽 압축',`${player(160,70,'EDGE','defense',20)}${player(160,145,'OL')}${line(1,'M160 94V119',true)}`,'EDGE: 가장자리 수비 · 블로커의 통로 압축'),
    panel(2,'② 주자를 바깥으로 유도',`${player(130,75,'EDGE','defense',20)}${player(100,155,'RB')}${line(2,'M120 151Q230 155 240 76')}`,'노랑 실선: RB 이동 · 안쪽 길이 좁아진다'),
    panel(3,'③ 바깥 지원이 마무리',`${player(100,60,'S','defense')}${player(100,155,'RB')}${line(3,'M120 151Q220 155 245 110')}${line(3,'M124 62Q220 62 245 98',true)}`,'파랑 점선: 수비 이동 · S는 세이프티')
  ];
  return `<section aria-label="${escapeXml(item.title)}" style="max-width:100%;min-width:0;overflow-wrap:anywhere"><p>일반 개념도 · 실제 정렬 재현 아님 · 공격 전진 ↑</p>${content.join('')}</section>`;
}

function delayedCornerBlitz(item) {
  const panels = [
    ['① 태클의 첫 반응', 'Faalele는 Sweat를 칩 · Johnson 대기', '<path data-action="tackle-chip" d="M210 166L190 125" stroke="#78c8ff"/>'],
    ['② 한 박자 늦은 진입', 'Bush 반대편 압박 · Johnson 진입', '<path data-action="delayed-entry" d="M280 110Q300 175 235 220" stroke="#ff5b68"/><path data-action="opposite-pressure" d="M55 110Q45 175 125 220" stroke="#ff5b68"/>'],
    ['③ 탈출을 따라 마무리', 'Lawrence 오른쪽 이동 · Johnson 추격', '<path data-action="qb-escape" d="M165 230L240 250" stroke="#ffd54a"/><path data-action="corner-pursuit" d="M280 110Q310 200 250 250" stroke="#ff5b68"/>']
  ];
  return `<section aria-label="${escapeXml(item.title)}" style="max-width:100%;min-width:0;overflow-wrap:anywhere"><p>구단 분석에 따른 일반 개념도 · 실제 정렬 재현 아님. 공격의 오른쪽은 화면 오른쪽이며 수비의 왼쪽입니다.</p>${panels.map(([label,note,paths],i)=>`<div data-panel="${i+1}"><h4>${label}</h4>
    <svg class="play-diagram" viewBox="0 0 340 320" role="img" aria-labelledby="delayed-title-${i} delayed-desc-${i}" style="display:block;width:100%;max-width:100%;height:auto">
      <title id="delayed-title-${i}">${escapeXml(item.title)} · ${label}</title><desc id="delayed-desc-${i}">${note}. 공격 방향 위쪽, 주체 사이 역할 관계를 표시하며 거리 비례가 아닙니다.</desc>
      <defs><marker id="delayed-arrow-${i}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path fill="context-stroke" d="M0 0L10 5L0 10z"/></marker></defs>
      <rect class="field-bg" width="340" height="320" rx="12"/><text x="14" y="25" fill="#cbd5e1" font-size="13">공격 ↑ · 공격 오른쪽 →</text><path class="line-scrimmage" d="M15 150H325"/>
      <g fill="none" stroke-width="4" marker-end="url(#delayed-arrow-${i})">${paths}</g>
      ${player(210,185,'RT','offense',18)}${player(185,105,'EDGE','defense',20)}${player(280,90,'CB','defense',18)}${player(55,90,'LB','defense',18)}${player(i===2?245:165,i===2?255:235,'QB','offense',18)}
      <g fill="#cbd5e1" font-size="12"><text x="184" y="215">Faalele</text><text x="155" y="72">Sweat</text><text x="255" y="60">Johnson</text><text x="35" y="60">Bush</text><text x="125" y="285">Lawrence</text><text x="14" y="310">파랑: 칩 · 빨강: 압박 · 노랑: QB 이동</text></g>
    </svg></div>`).join('')}</section>`;
}

function threeUnderneath(item) {
  const panels = ['① 압박처럼 보여도 출구를 준비', '② 드롭 반대쪽에 3 대 2', '③ 두 번째 짧은 창으로 연결'];
  return `<section style="max-width:100%;min-width:0;overflow-wrap:anywhere" aria-label="${escapeXml(item.title)}"><p>일반 개념도 · 실제 선수 좌표나 전체 22명의 배치 재현이 아닙니다.</p>${panels.map((label,i)=>`<div data-panel="${i+1}"><h4>${label}</h4><svg class="play-diagram" viewBox="0 0 340 340" style="display:block;width:100%;max-width:100%;height:auto" role="img" aria-labelledby="under-title-${i} under-desc-${i}"><title id="under-title-${i}">${label}</title><desc id="under-desc-${i}">공격 방향 위쪽. 압박 위협과 실제 러시는 구분한다. 왼쪽으로 드롭하는 수비 반대쪽에 세 리시버와 두 짧은 수비가 만드는 패스 창.</desc><defs><marker id="under-arrow-${i}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path fill="context-stroke" d="M0 0L10 5L0 10z"/></marker></defs><rect class="field-bg" width="340" height="340" rx="12"/><text x="12" y="24" fill="#cbd5e1" font-size="14">공격 ↑ · 역할 관계도</text><path class="line-scrimmage" d="M12 210H328"/>
  <g fill="none" stroke-width="3" marker-end="url(#under-arrow-${i})">
  ${i===0?'<path data-action="pressure-threat" d="M80 190L110 235M140 190L135 235" stroke="#ff5b68" stroke-dasharray="5 5"/>':'<path data-action="actual-rush" d="M140 190L135 245" stroke="#ff5b68"/><path data-action="zone-drop" d="M80 190L45 130" stroke="#78c8ff"/>'}
  <path data-action="receiver-one" d="M175 245L175 175L150 175" stroke="#ffd54a"/><path data-action="receiver-two" d="M235 245L235 135L215 150" stroke="#ffd54a"/><path data-action="receiver-three" d="M300 245L300 175L315 175" stroke="#ffd54a"/>
  ${i===2?'<path data-action="short-pass" d="M115 285L215 150" stroke="#ffd54a" stroke-dasharray="4 5"/>':''}</g>
  ${i>0?'<ellipse cx="225" cy="125" rx="90" ry="45" fill="#78c8ff" fill-opacity=".10" stroke="#78c8ff" stroke-dasharray="5 5"/>':''}
  ${player(110,285,'QB','offense',16)}${player(i?45:80,i?110:185,'LB','defense',16)}${player(140,185,'D','defense',16)}${player(175,245,'R1','offense',16)}${player(235,245,'R2','offense',16)}${player(300,245,'R3','offense',16)}${player(190,100,'D1','defense',16)}${player(275,100,'D2','defense',16)}
  <g fill="#cbd5e1" font-size="12"><text x="12" y="317">노랑: 루트 · 점선: 패스/압박 위협</text><text x="12" y="333">빨강 실선: 실제 러시 · 파랑: 드롭</text></g></svg></div>`).join('')}</section>`;
}

function crossDogCreeper(item) {
  const labels = ['① 중앙의 두 LB · 보호 담당 확인', '② 교차 진입 · 보호 경로의 접점', '③ 중앙 압박 + 양쪽 엣지 드롭'];
  return `<section aria-label="${escapeXml(item.title)}" style="max-width:100%;min-width:0;overflow-wrap:anywhere"><p>일반 개념도 · 실제 정렬 재현 아님 · 공격 ↑</p>${labels.map((label,i)=>`<div data-panel="${i+1}"><h4>${label}</h4><svg class="play-diagram" viewBox="0 0 320 360" role="img" aria-label="${label}" style="display:block;width:100%;max-width:100%;height:auto"><title>${label}</title><desc>LB1은 Cashman, LB2는 Eric Wilson. 센터 Jared Wilson과 러닝백 Stevenson의 보호 경로 사이로 교차 압박이 들어온다.</desc><defs><marker id="cross-dog-${i}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path fill="context-stroke" d="M0 0L10 5L0 10z"/></marker></defs><rect class="field-bg" width="320" height="360" rx="12"/><path class="line-scrimmage" d="M14 160H306"/>
  <g fill="none" stroke-width="3" marker-end="url(#cross-dog-${i})">
  ${i===0?'<path data-action="center-protection" d="M140 204L125 132" stroke="#ffd54a" stroke-dasharray="5 4"/><path data-action="rb-protection" d="M220 239L205 132" stroke="#ffd54a" stroke-dasharray="5 4"/>':'<path data-action="cross-wilson" d="M195 132Q175 175 122 190" stroke="#ff5b68"/><path data-action="cross-cashman" d="M125 132Q180 168 180 230L157 266" stroke="#ff5b68"/><ellipse cx="150" cy="184" rx="34" ry="20" stroke="#ffd54a" stroke-dasharray="4 4"/>'}
  ${i===2?'<path data-action="left-edge-drop" d="M42 126L42 65" stroke="#78c8ff"/><path data-action="right-edge-drop" d="M278 126L278 65" stroke="#78c8ff"/>':''}</g>
  ${player(125,112,'LB1','defense',17)}${player(195,112,'LB2','defense',17)}${player(42,145,'E','defense',16)}${player(278,145,'E','defense',16)}${player(140,222,'C','offense',17)}${player(220,258,'RB','offense',17)}${player(140,286,'QB','offense',17)}
  <g fill="#cbd5e1" font-size="12"><text x="87" y="84">Cashman</text><text x="172" y="84">Eric Wilson</text><text x="53" y="247">Jared Wilson</text><text x="191" y="292">Stevenson</text><text x="12" y="325">빨강: 교차 압박 · 노랑: 보호/접점</text><text x="12" y="345">파랑: 엣지 드롭 · E: 가장자리 수비</text></g></svg></div>`).join('')}</section>`;
}

function zeroThreatQuartersScreen(item) {
  const labels = ['1 · Cover-0: 일곱 명 압박', '2 · Quarters: 두 명 후퇴', '3 · Cover-2: 스크린 대응'];
  const notes = ['7명 러시 ↔ 6명 보호 · 깊은 안전망 없음', 'P: Ponder · S: Spillane · B: Byard', '짧은 패스 길목으로 수비 집결'];
  return `<section aria-label="${escapeXml(item.title)}" style="max-width:100%;min-width:0;overflow-wrap:anywhere"><p>일반 개념도 · 실제 좌표 재현 아님 · 공격 ↑. 각 패널은 서로 다른 콜입니다. Cover-2의 인원 배치는 원리 설명용입니다.</p>${labels.map((label,i)=>{
    const front=[40,80,120,160,200,240,280];
    const deep=i===0?[]:i===1?[40,120,200,280]:[80,240];
    const back=i===0?[[35,110],[115,110],[205,110],[285,110]]:i===1?deep.map(x=>[x,60]):[[80,60],[240,60],[160,115],[40,115]];
    const arrow=(action,x,y,tx,ty)=>`<path data-action="${action}" d="M${x} ${y}L${tx} ${ty}" fill="none" stroke="${action==='rush'?'#ff5b68':'#78c8ff'}" stroke-width="3" ${action==='drop'?'stroke-dasharray="5 4"':''} marker-end="url(#zero-${i}-${action})"/>`;
    return `<div data-panel="${i+1}"><h4>${label}</h4><svg class="play-diagram" viewBox="0 0 320 320" role="img" aria-label="${label}" style="display:block;width:100%;max-width:100%;height:auto"><title>${label}</title><defs>${['rush','drop'].map(a=>`<marker id="zero-${i}-${a}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path fill="${a==='rush'?'#ff5b68':'#78c8ff'}" d="M0 0L10 5L0 10z"/></marker>`).join('')}</defs><rect class="field-bg" width="320" height="320" rx="12"/>
      ${deep.map(x=>`<rect data-zone="deep" x="${x-(i===1?32:65)}" y="35" width="${i===1?64:130}" height="50" rx="10" fill="#78c8ff" fill-opacity=".15"/>`).join('')}
      <path class="line-scrimmage" d="M12 205H308"/>
      ${front.map((x,n)=>{const drop=i===1&&(n===1||n===5)||i===2&&(n===0||n===1||n===5);return arrow(drop?'drop':'rush',x,drop?160:190,drop?x:160,drop?115:245);}).join('')}
      ${front.map((x,n)=>player(x,175,i===1?(n===1?'P':n===5?'S':n===6?'B':'D'):'D','defense',13)).join('')}
      ${back.map(([x,y])=>player(x,y,'D','defense',13)).join('')}
      ${[70,105,140,175,210].map(x=>player(x,225,'OL','offense',13)).join('')}${player(245,245,'RB','offense',13)}${i===1?player(280,225,'TE','offense',13):''}${player(160,280,'QB','offense',15)}
      ${i===2?`${player(30,260,'WR','offense',14)}<path data-action="screen" d="M140 280L45 265" stroke="#ffd54a" stroke-width="3" stroke-dasharray="6 4"/>${arrow('drop',40,115,30,235)}`:''}
    </svg><p>${notes[i]}</p></div>`;
  }).join('')}<p>빨강 실선: 실제 러시 · 파랑 점선: 후퇴/스크린 대응 · 노랑 점선: 패스. 먼저 전면 위협을 보고, 스냅 뒤 실제 이동과 보호 책임을 다시 확인하세요.</p></section>`;
}

function scrambleRightDeepTarget(item) {
  return `<svg class="play-diagram" viewBox="0 0 720 430" role="img" aria-labelledby="deep-target-title deep-target-desc" style="display:block;width:100%;max-width:720px;height:auto">
    <title id="deep-target-title">${escapeXml(item.title)}</title>
    <desc id="deep-target-desc">일반 개념도. Williams의 오른쪽 이동과 Odunze의 깊은 표적 관계. 실제 정렬·원래 루트·수비 콜 재현은 아니다.</desc>
    <defs><marker id="deep-target-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path fill="#ffd54a" d="M0 0L10 5L0 10z"/></marker></defs>
    <rect width="720" height="430" rx="12" fill="#102c25"/>
    <g fill="#f4f6fa" font-family="sans-serif" font-size="20">
      <text x="24" y="32">스크램블 · 공격 ↑ · 일반 개념도</text>
      <rect data-action="deep-target" x="430" y="65" width="245" height="85" rx="14" fill="#285376" stroke="#78c8ff" stroke-dasharray="7 5"/>
      <circle cx="540" cy="110" r="24" fill="#ffd54a"/><text x="540" y="117" text-anchor="middle" fill="#102c25">WR</text>
      <text x="440" y="180">Odunze · 깊은 표적</text>
      <ellipse cx="265" cy="255" rx="80" ry="35" fill="#683b46"/>
      <text x="210" y="262">압박 영역</text>
      <text x="24" y="205">① 보호 붕괴</text>
      <circle cx="270" cy="335" r="24" fill="#ffd54a"/><text x="270" y="342" text-anchor="middle" fill="#102c25">QB</text>
      <path data-action="qb-right" d="M300 335Q390 370 465 330" fill="none" stroke="#ffd54a" stroke-width="5" marker-end="url(#deep-target-arrow)"/>
      <path data-action="deep-pass" d="M480 315L535 145" fill="none" stroke="white" stroke-width="4" stroke-dasharray="8 6" marker-end="url(#deep-target-arrow)"/>
      <text x="24" y="385">② Williams 오른쪽 이동</text>
      <text x="505" y="265">③ 패스 연결</text>
      <text x="24" y="415" font-size="17">노랑: QB 이동 · 흰 점선: 패스 · 파랑: 깊은 표적</text>
    </g>
  </svg>`;
}

function december14Diagram(item) {
  const zero = item.diagram.kind === 'cover-zero-seven-v-six-go';
  const arrow = (action, d, color='#ffd54a') => `<path data-action="${action}" d="${d}" fill="none" stroke="${color}" stroke-width="4" marker-end="url(#dec14-${zero}-arrow)"/>`;
  return `<svg class="play-diagram" viewBox="0 0 720 430" role="img" aria-label="${escapeXml(item.title)}" style="display:block;width:100%;max-width:720px;height:auto">
    <title>${escapeXml(item.title)}</title><desc>관계 개념도 · 실제 전체 배치 재현 아님. ${zero?'일곱 압박수와 여섯 보호 인원, 깊은 도움 없는 일대일.':'Rice의 통과 루트를 인계하고 Cook이 자기 구역에 남는다.'}</desc>
    <defs><marker id="dec14-${zero}-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path fill="#f4f6fa" d="M0 0L10 5L0 10z"/></marker></defs>
    <rect width="720" height="430" rx="12" fill="#102c25"/>
    <g fill="#f4f6fa" font-family="sans-serif" font-size="19">
    <text x="24" y="30">${zero?'Cover 0 · 공격 ↑':'레드존 패스오프 · 공격 ↑'} · 관계 개념도</text>
    <path class="line-scrimmage" d="M20 260H700"/><text x="24" y="252">LOS</text>
    ${zero ? `
    <text x="24" y="68">① 24초 · 2nd &amp; 10 · 깊은 도움 없음</text>
    ${[140,190,240,290,340,390,440].map((x,i)=>`<g data-role="rusher">${player(x,210,i===6?'F':'D','defense',18)}</g>${arrow('rush-'+i,`M${x} 230L${i===6?380:x} ${i===6?335:275}`,'#ff5b68')}`).join('')}
    ${[140,190,240,290,340,390].map(x=>`<g data-role="protector">${player(x,290,'B','offense',18)}</g>`).join('')}
    ${player(280,360,'QB')}${player(590,300,'WR')}${player(620,185,'CB','defense')}
    ${arrow('go-return','M590 275V95Q550 90 555 140')}
    ${arrow('throw-before-pressure','M300 350L555 145','#78c8ff')}
    <text x="75" y="170">② 7명 압박 / 6명 보호</text>
    <text x="460" y="85">③ go → 돌아서 캐치</text>
    <text x="450" y="345">Franklin vs Stephens</text>
    <text x="24" y="410">F: 자유 압박수 · 공이 먼저 출발하면 일대일이 남음</text>` : `
    <rect x="25" y="55" width="670" height="155" rx="12" fill="#285376" fill-opacity="0.5"/>
    <text x="30" y="83">엔드존 · 3rd &amp; goal · 4야드</text>
    ${player(115,225,'Rice')}${player(530,190,'TE')}${player(470,135,'Cook','defense')}${player(260,120,'D','defense')}${player(320,300,'QB')}${player(200,280,'Mafe','defense')}
    ${arrow('rice-through','M130 205Q220 170 350 170')}
    ${arrow('zone-handoff','M440 115L290 115','#78c8ff')}
    <ellipse data-action="cook-stay" cx="470" cy="135" rx="58" ry="43" fill="none" stroke="#78c8ff" stroke-width="3" stroke-dasharray="6 5"/>
    ${arrow('qb-retreat','M320 323L350 370')}${arrow('mafe-pressure','M220 285L292 330','#ff5b68')}
    ${arrow('contested-pass','M365 350L487 170','#78c8ff')}
    <text x="30" y="365">① Rice 통과</text><text x="380" y="240">② Cook 잔류 · 루트 인계</text>
    <text x="390" y="320">③ 후퇴하며 좁은 창에 패스</text>
    <text x="24" y="410">노랑: 공격 이동 · 파랑: 인계/패스 · 빨강: 압박</text>`}
    </g></svg>`;
}

function rbDirectSnapLeftGuard(item) {
  return `<svg class="play-diagram" viewBox="0 0 320 300" role="img" aria-label="${escapeXml(item.title)}" style="display:block;width:100%;max-width:100%;height:auto">
    <title>${escapeXml(item.title)}</title>
    <defs><marker id="rb-direct-snap-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path fill="#f4cc58" d="M0 0L10 5L0 10z"/></marker></defs>
    <rect width="320" height="300" rx="12" fill="#102c25"/>
    <g fill="#f4f6fa" font-family="sans-serif" font-size="14">
      <text x="16" y="25">Q2 1:10 · 3rd-and-1 · PIT 5</text>
      <text x="16" y="51">직접 스냅 · 공격 방향 ↑</text>
      <path d="M20 130H300" stroke="#ffffff" stroke-opacity=".4"/>
      <text x="22" y="120">왼쪽 가드 방향</text>
      <circle cx="180" cy="130" r="19" fill="#255e4c" stroke="#f4cc58"/>
      <text x="175" y="135">C</text>
      <circle cx="180" cy="232" r="24" fill="#255e4c" stroke="#f4cc58"/>
      <text x="166" y="237">RB</text>
      <text x="219" y="237">Tuten</text>
      <path data-action="direct-snap" d="M180 152V201" fill="none" stroke="#78c8ff" stroke-width="3" stroke-dasharray="5 4" marker-end="url(#rb-direct-snap-arrow)"/>
      <path data-action="left-guard-run" d="M153 232Q115 210 110 177L95 140V77" fill="none" stroke="#f4cc58" stroke-width="4" marker-end="url(#rb-direct-snap-arrow)"/>
      <text x="198" y="180">직접 스냅</text>
      <text x="16" y="281">점선: 스냅 · 실선: 주자 전진</text>
    </g></svg>`;
}

function firstDownClockControl(item) {
  return `<svg class="play-diagram" viewBox="0 0 320 300" role="img" aria-label="${escapeXml(item.title)}" style="display:block;width:100%;max-width:100%;height:auto">
    <title>${escapeXml(item.title)}</title><desc>일반 개념도: 공격은 오른쪽. 갱신선을 넘고 골라인 전에 멈춰 새 다운과 시간을 함께 확보한다. 실제 배치나 거리 비례가 아니다.</desc>
    <rect width="320" height="300" rx="12" fill="#102c25"/>
    <g font-family="sans-serif" font-size="13" fill="#f4f6fa">
    <text x="14" y="25">갱신선 → 정지 → 골라인 · 공격 →</text>
    <rect x="150" y="68" width="95" height="100" fill="#f4cc58" fill-opacity=".15"/>
    <path data-action="scrimmage" d="M55 65V170" stroke="#78c8ff" stroke-width="2"/>
    <path data-action="line-to-gain" d="M150 65V170" stroke="#f4cc58" stroke-width="3"/>
    <path data-action="goal-line" d="M245 65V170" stroke="#fff" stroke-width="3"/>
    <text x="40" y="56">LOS</text><text x="130" y="56">갱신선</text><text x="226" y="56">골라인</text>
    <path data-action="stop-before-goal" d="M75 115H195" stroke="#f4cc58" stroke-width="4"/>
    <circle cx="195" cy="115" r="8" fill="#f4cc58"/>
    <text x="71" y="100">캐치 →</text><text x="173" y="145">정지</text>
    <text x="14" y="197">① 갱신선 통과: 새 다운 확보</text>
    <text x="14" y="223">② 골라인 전 정지: 반격 시간 줄이기</text>
    <text data-action="next-sneak" x="14" y="249">③ 다음 스니크도 지연 → 이후 득점</text>
    <text x="14" y="280">상대 타임아웃 없음 · 득점 실패 위험</text>
    </g></svg>`;
}

function motionAwayOutsideZone(item) {
  return `<svg class="play-diagram" viewBox="0 0 320 530" role="img" aria-label="${escapeXml(item.title)}" style="display:block;width:100%;max-width:100%;height:auto">
  <title>${escapeXml(item.title)}</title><desc>일반 개념도. 위쪽이 공격 방향. 오른쪽 모션에 수비 담당이 교환되고 러닝은 반대인 왼쪽 간격을 향한다. 실제 선수 배치 재현이 아니다.</desc>
  <defs><marker id="motion-away-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path fill="#f4cc58" d="M0 0L10 5L0 10z"/></marker></defs>
  <rect width="320" height="530" rx="12" fill="#102c25"/>
  <g font-family="sans-serif" font-size="13" fill="#f4f6fa">
  <text x="14" y="25">모션 → / 러닝 ← · 공격 방향 ↑</text>
  <text x="14" y="55">① 이동 전: 수비가 WR을 담당</text>
  <circle cx="70" cy="92" r="17" fill="#93424a"/><text x="60" y="97">DB</text>
  <circle cx="70" cy="140" r="18" fill="#255e4c"/><text x="59" y="145">WR</text>
  <path data-action="motion-right" d="M70 140H250" fill="none" stroke="#f4cc58" stroke-width="3" marker-end="url(#motion-away-arrow)"/>
  <text x="125" y="122">모션 오른쪽</text>
  <text x="14" y="190">② 담당 교환: S ↓ / 기존 DB ↑</text>
  <circle cx="225" cy="230" r="17" fill="#93424a"/><text x="220" y="235">S</text>
  <circle cx="75" cy="300" r="17" fill="#93424a"/><text x="65" y="305">DB</text>
  <path data-action="safety-down" d="M225 250V300" fill="none" stroke="#78c8ff" stroke-width="3" marker-end="url(#motion-away-arrow)"/>
  <path data-action="defender-replace" d="M85 280Q110 230 195 230" fill="none" stroke="#78c8ff" stroke-width="3" marker-end="url(#motion-away-arrow)"/>
  <text x="174" y="330">슬롯으로 내려옴</text>
  <text x="14" y="365">③ 러닝은 반대편: 빈 간격을 공략</text>
  <ellipse data-action="open-gap" cx="65" cy="410" rx="32" ry="25" fill="#f4cc58" fill-opacity=".2" stroke="#f4cc58" stroke-dasharray="4 4"/>
  <text x="45" y="415">공백</text>
  <path data-action="run-left" d="M180 470H65V440" fill="none" stroke="#f4cc58" stroke-width="4" marker-end="url(#motion-away-arrow)"/>
  <text x="196" y="474">RB</text>
  <text x="14" y="513">수비 대응: 교환 뒤 러닝 간격도 분담</text>
  </g></svg>`;
}

function patHurdleBlockReturn(item) {
  return `<svg class="play-diagram" viewBox="0 0 320 550" style="width:100%;height:auto" role="img" aria-labelledby="pat-title pat-desc">
  <title id="pat-title">${escapeXml(item.title)}</title>
  <desc id="pat-desc">일반 개념도. 위에서 아래로 접근·도약·블록, 이후 반대 방향 리턴과 킥팀 추격. 실제 좌표나 거리 재현 아님.</desc>
  <defs><marker id="pat-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path fill="#f4cc58" d="M0 0L10 5L0 10z"/></marker></defs>
  <rect width="320" height="550" rx="12" fill="#102e24"/>
  <g fill="#f0f3ee" font-family="sans-serif" font-size="13">
  <text x="14" y="25">일반 개념도 · 실제 좌표·거리 재현 아님</text>
  <text x="14" y="55">① 킥팀 배치와 한 걸음 접근</text>
  <text x="42" y="95">Burke</text><text x="136" y="95">LS</text>
  <text x="205" y="135">홀더</text><text x="258" y="155">키커</text>
  <path data-action="approach" d="M65 105L110 120" fill="none" stroke="#f4cc58" stroke-width="3" marker-end="url(#pat-arrow)"/>
  <text x="14" y="195">② LS 위로 도약 → 킥 차단</text>
  <circle cx="145" cy="260" r="18" fill="#255e4c"/><text x="136" y="265">LS</text>
  <path data-action="hurdle" d="M65 275Q145 175 220 275" fill="none" stroke="#f4cc58" stroke-width="3" stroke-dasharray="5 4" marker-end="url(#pat-arrow)"/>
  <path data-action="kick-block" d="M265 310L225 280M215 270L235 290M235 270L215 290" fill="none" stroke="#78c8ff" stroke-width="3"/>
  <text x="14" y="335">접근·도약과 공의 차단을 나누어 관찰</text>
  <text x="14" y="375">③ 반대 엔드존으로 리턴 · 수비 2점</text>
  <path data-action="return" d="M75 490V405" fill="none" stroke="#f4cc58" stroke-width="4" marker-end="url(#pat-arrow)"/>
  <path data-action="pursuit" d="M190 500Q160 450 110 420" fill="none" stroke="#78c8ff" stroke-width="3" stroke-dasharray="5 4" marker-end="url(#pat-arrow)"/>
  <text x="30" y="515">리턴 ↑</text><text x="184" y="465">킥팀 추격</text>
  <text x="14" y="540">블록 뒤에도 공과 양 팀의 방향을 따라가기</text>
  </g></svg>`;
}

function coverZeroQuickRelease(item) {
  return `<svg class="play-diagram" viewBox="0 0 320 560" style="width:100%;height:auto" role="img" aria-labelledby="zero-quick-title zero-quick-desc">
  <title id="zero-quick-title">${escapeXml(item.title)}</title>
  <desc id="zero-quick-desc">일반 개념도. 압박, 빠른 패스, 맨 커버 추격 순서. 실제 정렬과 루트 및 거리 재현 아님.</desc>
  <defs><marker id="zero-quick-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path fill="#f4cc58" d="M0 0L10 5L0 10z"/></marker></defs>
  <rect width="320" height="560" rx="12" fill="#102e24"/>
  <g fill="#f0f3ee" font-family="sans-serif" font-size="13">
  <text x="14" y="25">일반 개념도 · 실제 배치·거리 재현 아님</text>
  <text x="14" y="58">① 압박 강화 ↔ 깊은 도움 수비 없음</text>
  <text x="45" y="100">압박</text><text x="224" y="150">QB</text>
  <path data-action="pressure" d="M80 105L210 140" fill="none" stroke="#ff5b68" stroke-width="3" marker-end="url(#zero-quick-arrow)"/>
  <text x="14" y="183">맨 커버 매치업과 태클 부담 증가</text>
  <text x="14" y="225">② 압박이 닿기 전에 빠른 릴리스</text>
  <text x="42" y="300">QB</text><text x="235" y="265">WR</text>
  <path data-action="quick-release" d="M70 290L220 260" fill="none" stroke="#f4cc58" stroke-width="3" stroke-dasharray="5 4" marker-end="url(#zero-quick-arrow)"/>
  <text x="14" y="345">긴 패스 보호 대신 빠르게 연결</text>
  <text x="14" y="388">③ 공을 받은 선수 전진 · 수비 추격</text>
  <text x="48" y="515">WR</text><text x="205" y="500">수비</text>
  <path data-action="advance" d="M60 490V415" fill="none" stroke="#f4cc58" stroke-width="3" marker-end="url(#zero-quick-arrow)"/>
  <path data-action="pursuit" d="M215 478Q150 460 85 425" fill="none" stroke="#78c8ff" stroke-width="3" stroke-dasharray="5 4" marker-end="url(#zero-quick-arrow)"/>
  <text x="14" y="548">수비 대응: 릴리스 방해·태클 각도 유지</text>
  </g></svg>`;
}

function sidecarStretchRelease(item) {
  return `<svg class="play-diagram" style="width:100%;max-width:480px;height:auto" viewBox="0 0 320 720" role="img" aria-labelledby="sidecar-title sidecar-desc">
  <title id="sidecar-title">${escapeXml(item.title)}</title>
  <desc id="sidecar-desc">역할 개념도 · 실제 배치 재현 아님. 러닝 동작 동안 공은 QB가 보유한다. 오른쪽 스트레치와 뒤쪽 블록을 보여 준 뒤 Raridon이 뒤 공간으로 나간다.</desc>
  <defs><marker id="sidecar-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path fill="#f4cc58" d="M0 0L10 5L0 10z"/></marker></defs>
  <rect width="320" height="720" rx="12" fill="#102a24"/>
  <g fill="#f0f3ee" font-family="sans-serif" font-size="13">
  <text x="12" y="26">역할 개념도 · 공격 ↑ · 거리 비례 아님</text>
  <g data-phase="snap">
  <text x="12" y="57">① 스냅 · 짧은 거리의 러닝 위협</text>
  <path d="M20 110H300" stroke="#78c8ff" stroke-dasharray="5 4"/>
  <text x="112" y="103">공격라인</text>
  <path data-action="snap" d="M155 115V142" stroke="#f4cc58" stroke-width="2" marker-end="url(#sidecar-arrow)"/>
  <text x="140" y="162">QB</text><circle data-ball-owner="QB" cx="173" cy="156" r="4" fill="#f4cc58"/>
  <text x="214" y="163">sidecar</text><text x="214" y="181">옆쪽 지원</text>
  <text x="12" y="214">정렬의 러닝 위협을 패스 준비에 사용</text>
  </g>
  <path d="M12 233H308" stroke="#456158"/>
  <g data-phase="fake">
  <text x="12" y="260">② 오른쪽 러닝처럼 · 뒤쪽은 블록</text>
  <text x="112" y="300">공격라인</text>
  <path data-action="stretch-right" d="M150 311H278" fill="none" stroke="#f4cc58" stroke-width="3" marker-end="url(#sidecar-arrow)"/>
  <text x="24" y="340">Gilliam</text><text x="99" y="340">Latu</text>
  <path data-action="backside-block" d="M60 345L35 315M120 345L94 315" fill="none" stroke="#78c8ff" stroke-width="3"/>
  <text x="155" y="371">QB</text><circle data-ball-owner="QB" cx="186" cy="366" r="4" fill="#f4cc58"/>
  <path data-action="fake-handoff" d="M190 365H264" fill="none" stroke="#aaa" stroke-width="2" stroke-dasharray="4 4"/>
  <text x="12" y="410">회색 점선: 가짜 전달 · 공은 QB 보유</text>
  </g>
  <path d="M12 432H308" stroke="#456158"/>
  <g data-phase="release">
  <text x="12" y="460">③ TE 릴리스 → 열린 뒤 공간</text>
  <ellipse cx="81" cy="520" rx="44" ry="23" fill="#78c8ff" fill-opacity=".16" stroke="#78c8ff" stroke-dasharray="4 4"/>
  <text x="44" y="524">뒤 공간</text>
  <path data-action="te-release" d="M62 615V550" fill="none" stroke="#f4cc58" stroke-width="3" marker-end="url(#sidecar-arrow)"/>
  <text x="24" y="636">Raridon</text><text x="190" y="635">QB</text>
  <path data-action="forward-pass" d="M194 613Q165 544 120 528" fill="none" stroke="#f4cc58" stroke-width="2" stroke-dasharray="6 4" marker-end="url(#sidecar-arrow)"/>
  <text x="12" y="676">수비 대응: 러닝과 깊은 패스 책임 분리</text>
  <text x="12" y="701">실선: 이동 · 노란 점선: 전방 패스</text>
  </g></g></svg>`;
}

function disguisedCover3Slants(item) {
  return `<svg class="play-diagram" viewBox="0 0 320 760" role="img" aria-labelledby="disguise-title disguise-desc">
  <title id="disguise-title">${escapeXml(item.title)}</title>
  <desc id="disguise-desc">기사 기반 역할 개념도. 모션을 따라간 니켈은 Doubs의 슬랜트, 박스 세이프티는 Douglas의 슬랜트를 막는다. 실제 정렬과 거리 재현이 아니다.</desc>
  <defs><marker id="disguise-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path fill="context-stroke" d="M0 0L10 5L0 10z"/></marker></defs>
  <rect class="field-bg" width="320" height="760" rx="12"/>
  <g fill="#edf5f2" font-family="sans-serif" font-size="13">
  <g data-phase="motion">
  <text x="12" y="28">① 모션 추적: 맨처럼 보이기</text>
  <path d="M16 145H304" stroke="#91ab9d" stroke-dasharray="4 4"/>
  <text x="20" y="170">Doubs</text><text x="200" y="170">Douglas</text>
  <text x="20" y="125">근접 CB</text><text x="200" y="100">니켈</text>
  <path data-action="douglas-motion" d="M205 180H110" stroke="#ffd54a" stroke-width="3" marker-end="url(#disguise-arrow)"/>
  <path data-action="nickel-follow" d="M205 107H110" stroke="#78c8ff" stroke-width="3" marker-end="url(#disguise-arrow)"/>
  <text x="12" y="215">따라오는 수비 = 맨 확정은 아님</text>
  </g>
  <path d="M12 235H308" stroke="#456158"/>
  <g data-phase="zone">
  <text x="12" y="264">② 스냅 후: 패스 창 나눠 닫기</text>
  <g fill="#78c8ff" fill-opacity=".15" stroke="#78c8ff"><rect x="15" y="280" width="90" height="40" rx="8"/><rect x="115" y="280" width="90" height="40" rx="8"/><rect x="215" y="280" width="90" height="40" rx="8"/></g>
  <text x="114" y="305">깊은 3구역</text>
  <ellipse cx="100" cy="390" rx="38" ry="25" fill="#78c8ff" fill-opacity=".2"/>
  <ellipse cx="220" cy="390" rx="38" ry="25" fill="#78c8ff" fill-opacity=".2"/>
  <path data-action="doubs-slant" d="M30 460V425L100 390" stroke="#ffd54a" stroke-width="3" fill="none" marker-end="url(#disguise-arrow)"/>
  <path data-action="douglas-slant" d="M145 460V425L220 390" stroke="#ffd54a" stroke-width="3" fill="none" marker-end="url(#disguise-arrow)"/>
  <path data-action="nickel-doubs" d="M100 345V377" stroke="#78c8ff" stroke-width="3" marker-end="url(#disguise-arrow)"/>
  <path data-action="safety-douglas" d="M265 345L225 377" stroke="#78c8ff" stroke-width="3" marker-end="url(#disguise-arrow)"/>
  <text x="78" y="340">니켈</text><text x="235" y="340">박스 S</text>
  <text x="16" y="480">Doubs</text><text x="131" y="480">Douglas</text>
  <text x="12" y="510">노랑: 루트 · 파랑: 수비 이동</text>
  </g>
  <path d="M12 530H308" stroke="#456158"/>
  <g data-phase="sack">
  <text x="12" y="560">③ 첫 패스 보류 → 색</text>
  <text x="20" y="604">두 슬랜트 창 닫힘</text>
  <path d="M155 615V655" stroke="#ff5b68" stroke-width="3" marker-end="url(#disguise-arrow)"/>
  <text x="100" y="680">QB DeVito</text>
  <text x="12" y="716">공격 대응: 스냅 후 다시 읽기</text>
  <text x="12" y="742">짧은 대안 루트와 보호 시간 확보</text>
  </g></g></svg>`;
}

function chipDelayBullRush(item) {
  const labels = ['① 칩 블록 접촉', '② TE 루트 출발 지연', '③ 불러시 · 보호 공간 축소'];
  return `<section aria-label="${escapeXml(item.title)}" style="max-width:100%;min-width:0;overflow-wrap:anywhere"><p>일반 개념도 · 실제 정렬·거리 재현 아님 · 공격 ↑</p>${labels.map((label,i)=>`<details open data-panel="${i+1}"><summary style="padding:12px;cursor:pointer">${label}</summary>
    <svg class="play-diagram" viewBox="0 0 320 340" role="img" aria-label="${label}" style="display:block;width:100%;max-width:100%;height:auto">
    <title>${escapeXml(item.title)} · ${label}</title><rect class="field-bg" width="320" height="340" rx="12"/>
    <defs><marker id="chip-rush-${i}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path fill="context-stroke" d="M0 0L10 5L0 10z"/></marker></defs>
    <g fill="#cbd5e1" font-size="13"><text x="18" y="28">DE Gillotte</text><text x="18" y="205">TE Kittle</text><text x="195" y="150">LT Williams</text><text x="195" y="315">QB Purdy</text></g>
    ${player(105,i===0?65:i===1?100:145,'DE','defense',19)}${player(65,i===0?120:170,'TE','offense',19)}${player(220,i===2?235:180,'LT','offense',19)}${player(220,285,'QB','offense',19)}
    <g fill="none" stroke-width="3" marker-end="url(#chip-rush-${i})">
    ${i===0?'<path data-action="chip-contact" d="M78 103L92 83" stroke="#78c8ff"/>':''}
    ${i===1?'<path data-action="delayed-release" d="M65 145V72" stroke="#ffd54a" stroke-dasharray="5 5"/><path d="M122 112L198 164" stroke="#ff5b68"/>':''}
    ${i===2?'<path data-action="bull-rush" d="M122 157L204 217" stroke="#ff5b68"/><path data-action="pocket-collapse" d="M220 257V263" stroke="#ff5b68"/>':''}
    </g><text x="18" y="335" fill="#cbd5e1" font-size="12">파랑: 칩 · 노랑 점선: 지연된 루트 · 빨강: 압박</text></svg></details>`).join('')}</section>`;
}

function wrScreenCutback(item) {
  const labels = ['① 오른쪽 짧은 패스', '② 막힌 길 → 왼쪽 전환', '③ 앞선 블록과 추격 통로'];
  return `<section aria-label="${escapeXml(item.title)}" style="max-width:100%;min-width:0;overflow-wrap:anywhere"><p>일반 개념도 · 실제 정렬·거리 재현 아님 · 공격 ↑</p>${labels.map((label,i)=>`<details open data-panel="${i+1}"><summary style="padding:12px;cursor:pointer">${label}</summary>
  <svg class="play-diagram" viewBox="0 0 320 340" role="img" aria-label="${label}" style="display:block;width:100%;max-width:100%;height:auto">
  <title>${escapeXml(item.title)} · ${label}</title><rect class="field-bg" width="320" height="340" rx="12"/>
  <defs><marker id="screen-arrow-${i}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path fill="context-stroke" d="M0 0L10 5L0 10z"/></marker></defs>
  <path d="M15 175H305" stroke="#91ab9d" stroke-dasharray="4 4"/>
  <g fill="#cbd5e1" font-size="13"><text x="16" y="30">공격 ↑</text><text x="160" y="165">출발선</text></g>
  ${player(155,285,'QB','offense',17)}${player(250,215,'WR','offense',17)}
  <g fill="none" stroke-width="3" marker-end="url(#screen-arrow-${i})">
  ${i===0?'<path data-action="short-right-pass" d="M170 274L235 230" stroke="#ffd54a" stroke-dasharray="5 4"/>':''}
  ${i===1?'<path data-action="left-cutback" d="M250 195 Q280 220 230 235 Q155 260 85 190 L85 125" stroke="#ffd54a"/><path d="M235 130L270 160M270 130L235 160" stroke="#ff5b68" marker-end="none"/>':''}
  ${i===2?'<path data-action="lead-block" d="M85 153L85 105" stroke="#ffd54a"/><path data-action="pursuit-lane" d="M210 240Q145 295 88 220" stroke="#78c8ff" stroke-dasharray="5 4"/>':''}
  </g>
  <g fill="#cbd5e1" font-size="13">${i===0?'<text x="20" y="80">짧게 연결한 뒤 전진</text>':i===1?'<text x="180" y="110">처음 길 막힘</text><text x="18" y="80">왼쪽으로 전환</text>':'<text x="53" y="85">블로커</text><text x="20" y="315">파란 점선: 반대편 추격 통로</text>'}</g>
  </svg></details>`).join('')}</section>`.replace(/[ \t]+$/gm, '');
}

function pressReleaseCorner(item) {
  const labels = ['① 릴리스: 첫 접촉 벗어나기', '② 직진: 수비수를 뒤로', '③ 코너: 바깥으로 꺾기'];
  return `<section aria-label="${escapeXml(item.title)}" style="max-width:100%;min-width:0;overflow-wrap:anywhere"><p>일반 개념도 · 실제 배치·거리 재현 아님 · 공격 ↑</p>${labels.map((label,i)=>`<details open data-panel="${i+1}"><summary style="padding:12px;cursor:pointer">${label}</summary>
  <svg class="play-diagram" viewBox="0 0 320 340" role="img" aria-label="${label}" style="display:block;width:100%;max-width:100%;height:auto">
  <title>${escapeXml(item.title)} · ${label}</title><rect class="field-bg" width="320" height="340" rx="12"/>
  <defs><marker id="corner-arrow-${i}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path fill="context-stroke" d="M0 0L10 5L0 10z"/></marker></defs>
  <path d="M300 35V310" stroke="#91ab9d"/><text x="220" y="28" fill="#cbd5e1" font-size="13">바깥 경계</text>
  ${player(70,280,'QB','offense',17)}${player(170,i===0?265:i===1?235:180,'WR','offense',17)}${player(170,i===0?215:i===1?160:120,'CB','defense',17)}
  <g fill="none" stroke-width="3" marker-end="url(#corner-arrow-${i})">
  ${i===0?'<path data-action="wr-release" d="M170 245Q205 222 187 195" stroke="#ffd54a"/>':''}
  ${i===1?'<path data-action="vertical-stem" d="M170 215V185" stroke="#ffd54a"/><path data-action="cb-retreat" d="M170 140V85" stroke="#78c8ff"/>':''}
  ${i===2?'<path data-action="corner-break" d="M170 180L270 80" stroke="#ffd54a"/><path data-action="forward-pass" d="M85 265Q180 230 270 80" stroke="#ffd54a" stroke-dasharray="5 4"/>':''}
  </g><g fill="#cbd5e1" font-size="12"><text x="15" y="318">노랑 실선: WR · 점선: 패스</text><text x="15" y="334">CB: 수비수 · 파랑: 후퇴</text></g></svg></details>`).join('')}</section>`.replace(/[ \t]+$/gm, '');
}

export function renderTacticDiagram(item) {
  if (item?.diagram?.kind === 'press-release-vertical-stem-corner') return pressReleaseCorner(item);
  if (item?.diagram?.kind === 'wr-screen-cutback-lead-block') return wrScreenCutback(item);
  if (item?.diagram?.kind === 'chip-delay-bull-rush-pocket-collapse') return chipDelayBullRush(item);
  if (item?.diagram?.kind === 'disguised-man-to-cover3-double-slants') return disguisedCover3Slants(item);
  if (item?.diagram?.kind === 'sidecar-stretch-backside-te-release') return sidecarStretchRelease(item);
  if (item?.diagram?.kind === 'cover-zero-quick-release-yac') return coverZeroQuickRelease(item);
  if (item?.diagram?.kind === 'pat-hurdle-block-return') return patHurdleBlockReturn(item);
  if (item?.diagram?.kind === 'motion-away-outside-zone-exchange') return motionAwayOutsideZone(item);
  if (item?.diagram?.kind === 'first-down-before-goal-clock-control') return firstDownClockControl(item);
  if (item?.diagram?.kind === 'rb-direct-snap-left-guard') return rbDirectSnapLeftGuard(item);
  if (['cover-zero-seven-v-six-go', 'redzone-zone-passoff-receiver-bait'].includes(item?.diagram?.kind)) return december14Diagram(item);
  if (item?.diagram?.kind === 'scramble-right-deep-target') return scrambleRightDeepTarget(item);
  if (item?.diagram?.kind === 'zero-threat-quarters-screen-bait') return zeroThreatQuartersScreen(item);
  if (item?.diagram?.kind === 'cross-dog-creeper-rb-center') return crossDogCreeper(item);
  if (item?.diagram?.kind === 'three-underneath-vs-zone-dropper') return threeUnderneath(item);
  if (item?.diagram?.kind === 'delayed-corner-blitz-protection-commitment') return delayedCornerBlitz(item);
  if (['te-direct-snap-double-push', 'spill-overlap-run-fit'].includes(item?.diagram?.kind)) return december8Concept(item);
  if (item?.diagram?.kind === 'goal-line-low-drive-jump-split') return goalLineLowDriveJumpSplit(item);
  if (item?.diagram?.kind === 'heavy-to-empty-matchup') return heavyToEmptyMatchup(item);
  if (item?.diagram?.kind === 'toss-pull-lead-hurdle') return tossPullLeadHurdle(item);
  if (item?.diagram?.kind === 'two-back-shotgun-pass-options') return twoBackShotgunPassOptions(item);
  if (item?.diagram?.kind === 'quick-pass-window-decision') return quickPassWindowDecision(item);
  if (item?.diagram?.kind === 'outside-zone-stretch-read') return outsideZoneStretchRead(item);
  if (item?.diagram?.kind === 'counter-hot-wr-bluff-release') return counterHotWrBluffRelease(item);
  if (item?.diagram?.kind === 'two-edge-pressure-fumble-recovery') return twoEdgePressureFumbleRecovery(item);
  if (item?.diagram?.kind === 'endzone-boundary-catch') return endzoneBoundaryCatch(item);
  if (item?.diagram?.kind === 'flat-release-middle-window') return flatReleaseMiddleWindow(item);
  if (item?.diagram?.kind === 'two-minute-middle-spike') return twoMinuteMiddleSpike(item);
  if (item?.diagram?.kind === 'stick-nod-zone-window') return stickNodZoneWindow(item);
  if (item?.diagram?.kind === 'island-tackle-five-man-protection') return islandTackleProtection(item);
  if (item?.diagram?.kind === 'rb-key-read-focus') return rbKeyReadFocus(item);
  if (['cowboys-coordinated-pocket-compression', 'reverse-misdirection-lead-block'].includes(item?.diagram?.kind)) return november19Diagram(item);
  if (item?.diagram?.kind === 'five-out-vs-pressure-disguise') return fiveOutPressure(item);
  if (['teammate-deflection-secure', 'bunch-flat-pursuit'].includes(item?.diagram?.kind)) return november17Diagram(item);
  if (item?.diagram?.kind === 'scramble-reset-catch-run') return scrambleResetCatchRun(item);
  if (item?.diagram?.kind === 'two-back-lead-play-action') return twoBackLeadPlayAction(item);
  if (item?.diagram?.kind === 'qb-sneak-assignment-vs-push') return qbSneakAssignment(item);
  if (item?.diagram?.kind === 'power-rush-setup-outside-counter') return powerRushOutsideCounter(item);
  if (item?.diagram?.kind === 'te-middle-catch-run') return teMiddleCatchRun(item);
  if (item?.diagram?.kind === 'extended-play-open-target') return extendedPlayOpenTarget(item);
  if (item?.diagram?.kind === 'quarters-backside-crosser-jump') return quartersBacksideCrosserJump(item);
  if (item?.diagram?.kind === 'heavy-personnel-protection-release') return heavyPersonnelProtectionRelease(item);
  if (item?.diagram?.kind === 'counter-hot-play-action') return counterHotPlayAction(item);
  if (item?.diagram?.kind === 'blitz-protection-middle-catch-run') return blitzProtectionMiddleCatchRun(item);
  if (item?.diagram?.kind === 'pass-protection-responsibility') return passProtectionResponsibility(item);
  if (item?.diagram?.kind === 'split-zone-cutback') return splitZoneCutback(item);
  if (item?.diagram?.kind === 'poach-quarters-trips') return poachQuartersTrips(item);
  if (item?.diagram?.kind === 'teammate-pass-tip-interception') return teammatePassTipInterception(item);
  if (item?.diagram?.kind === 'go-post-go-vs-cover3') return goPostGoCover3(item);
  if (item?.diagram?.kind === 'stunt-protection-exchange') return stuntProtectionExchange(item);
  if (item?.diagram?.kind === 'coordinated-pocket-compression') return coordinatedPocketCompression(item);
  if (item?.diagram?.kind === 'scramble-drill-levels') return scrambleDrillLevels(item);
  if (item?.diagram?.kind === 'pass-tip-interception') return passTipInterception(item);
  if (item?.diagram?.kind === 'rb-rotation-options') return rbRotationOptions(item);
  if (item?.diagram?.kind === 'fourth-down-clock-decision') return fourthDownClockDecision(item);
  if (item?.diagram?.kind === 'loop-stunt') return loopStunt(item);
  if (item?.diagram?.kind === 'double-dig-vs-tampa2') return doubleDig(item);
  if (item?.diagram?.kind === 'catch-and-run') return catchAndRun(item);
  if (item?.diagram?.kind === 'fourth-down-db-blitz') return fourthDownDbBlitz(item);
  if (item?.diagram?.kind === 'hook-and-ladder') return hookAndLadder(item);
  if (item?.diagram?.kind === 'blitz-hot-read') return blitzHotRead(item);
  if (item?.diagram?.kind === 'back-shoulder') return backShoulder(item);
  return `<div class="diagram-fallback">이 전술의 전용 다이어그램을 준비 중입니다.</div>`;
}
