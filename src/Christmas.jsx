// 크리스마스 테마 장식 — 눈 내리는 밤의 작은 마을 배경(별 · 달 · 날아가는 산타 썰매 실루엣 ·
// 창에 불 켜진 집들 · 굴뚝 연기 · 광장 트리)과 로고에 씌우는 산타 모자.
// 전부 꾸밈이라 화면 읽기 프로그램에는 숨기고, 클릭도 통과시킨다 (christmas.css).

// 눈송이 자리 · 크기 · 속도 — 매번 같은 모양이 되도록 고정된 의사난수로 만든다
const rand = (i, seed) => {
  const v = Math.sin((i + 1) * seed) * 10000;
  return v - Math.floor(v);
};
const FLAKES = Array.from({ length: 56 }, (_, i) => ({
  '--x': `${(rand(i, 12.9898) * 100).toFixed(1)}%`,
  '--s': `${(1.5 + rand(i, 78.233) * 2.5).toFixed(1)}px`,
  '--d': `${(14 + rand(i, 39.425) * 14).toFixed(1)}s`,
  '--delay': `${(-rand(i, 93.989) * 28).toFixed(1)}s`,
  '--o': (0.25 + rand(i, 26.651) * 0.55).toFixed(2)
}));

// 하늘의 별 — (x%, y%, 크기)
const STARS = Array.from({ length: 42 }, (_, i) => ({
  '--x': `${(rand(i, 4.1414) * 100).toFixed(1)}%`,
  '--y': `${(rand(i, 7.3301) * 46).toFixed(1)}%`,
  '--s': `${(1 + rand(i, 2.718) * 1.6).toFixed(1)}px`,
  '--delay': `${(-rand(i, 5.555) * 5).toFixed(1)}s`
}));

// 마을 — 화면 아래쪽 1600×200 그림. 폰에서는 가운데(트리 둘레)만 보인다.
const BASE = 172; // 집이 서는 땅 높이
// 뒤 언덕의 전나무 — (x, 밑동 y, 높이)
const TREES = [
  [30, 136, 38], [330, 128, 46], [372, 132, 30], [680, 124, 34],
  [900, 126, 40], [1240, 126, 44], [1278, 130, 30], [1575, 132, 40]
];
function treePath([x, y, h]) {
  const p = (dx, dy) => `${(x + dx * h).toFixed(1)} ${(y - dy * h).toFixed(1)}`;
  return `M${p(0, 1)}L${p(0.22, 0.55)}L${p(0.12, 0.55)}L${p(0.3, 0.2)}L${p(0.16, 0.2)}L${p(0.36, 0)}L${p(-0.36, 0)}L${p(-0.16, 0.2)}L${p(-0.3, 0.2)}L${p(-0.12, 0.55)}L${p(-0.22, 0.55)}Z`;
}
// 집 — [x, 폭, 벽 높이, 지붕 높이, 창문 [[dx, dy]...], 굴뚝 dx(없으면 null), 연기]
const HOUSES = [
  [70, 96, 58, 40, [[16, 22], [68, 22]], 64, true],
  [205, 70, 46, 32, [[29, 16]], null, false],
  [432, 84, 54, 36, [[14, 20], [58, 20]], 12, false],
  [560, 62, 74, 30, [[25, 12], [25, 42]], null, false],
  [958, 92, 56, 40, [[16, 20], [64, 20]], 66, true],
  [1096, 66, 44, 30, [[27, 15]], null, false],
  [1320, 98, 60, 42, [[16, 22], [70, 22]], 14, true],
  [1462, 70, 48, 34, [[29, 18]], null, false]
];
// 광장의 큰 트리 — 꼭대기 별, 반짝이는 전구
const TREE_X = 800;
const TREE_LIGHTS = [
  [794, 86, 'r'], [808, 80, 'g'], [786, 116, 'b'], [801, 110, 'y'], [815, 119, 'r'],
  [779, 148, 'y'], [793, 142, 'r'], [808, 149, 'b'], [822, 140, 'g'], [770, 164, 'b'], [831, 162, 'y'], [800, 160, 'g']
];

function House({ house: [x, w, h, roof, windows, chimney, smoke] }) {
  const top = BASE - h;
  const cy = top - roof * 0.62;
  return (
    <g>
      {chimney !== null && (
        <>
          <rect className="v-dark" x={x + chimney} y={cy - 12} width="11" height="26" />
          <rect className="v-snow" x={x + chimney - 1.5} y={cy - 14} width="14" height="3.5" rx="1.75" />
          {smoke && (
            <g className="v-smoke" transform={`translate(${x + chimney + 5.5} ${cy - 16})`}>
              <circle r="4" />
              <circle r="5" />
              <circle r="6" />
            </g>
          )}
        </>
      )}
      <rect className="v-wall" x={x} y={top} width={w} height={h + 6} />
      <path className="v-roof" d={`M${x - 7} ${top + 1}L${x + w / 2} ${top - roof}L${x + w + 7} ${top + 1}z`} />
      <path className="v-roof-snow" d={`M${x - 7} ${top + 1}L${x + w / 2} ${top - roof}L${x + w + 7} ${top + 1}`} />
      {/* 처마 끝에 매단 작은 전구 */}
      {Array.from({ length: Math.floor(w / 14) }, (_, i) => (
        <circle key={i} className={`v-bulb v-bulb--${'rygb'[(i + x) % 4]}`} cx={x + 7 + i * 14} cy={top + 5} r="1.7" />
      ))}
      {windows.map(([dx, dy]) => (
        <g key={`${dx}-${dy}`} className="v-window">
          <rect x={x + dx} y={top + dy} width="12" height="14" rx="1" />
          <path d={`M${x + dx + 6} ${top + dy}v14M${x + dx} ${top + dy + 7}h12`} />
        </g>
      ))}
    </g>
  );
}

function Village() {
  return (
    <svg className="scene__village" viewBox="0 0 1600 200" preserveAspectRatio="xMidYMax slice">
      <path className="v-hill" d="M0 132c220-22 420-6 620-12s380 10 580 0 300-8 400-4v84H0z" />
      {TREES.map((tree) => (
        <path key={tree[0]} className="v-pine" d={treePath(tree)} />
      ))}
      {HOUSES.map((house) => (
        <House key={house[0]} house={house} />
      ))}
      {/* 광장 트리 */}
      <g>
        <rect className="v-dark" x={TREE_X - 7} y="164" width="14" height="12" />
        <path className="v-fir" d={`M${TREE_X} 52l28 44H${TREE_X - 28}z`} />
        <path className="v-fir" d={`M${TREE_X} 72l42 60H${TREE_X - 42}z`} />
        <path className="v-fir" d={`M${TREE_X} 100l58 70H${TREE_X - 58}z`} />
        <path className="v-fir-snow" d={`M${TREE_X - 28} 96q28 -6 56 0M${TREE_X - 42} 132q42 -8 84 0M${TREE_X - 58} 170q58 -10 116 0`} />
        {TREE_LIGHTS.map(([cx, cy, c], i) => (
          <circle key={i} className={`v-bulb v-bulb--${c}`} cx={cx} cy={cy} r="2.6" />
        ))}
        <path
          className="v-star"
          d={`M${TREE_X} 38l3.2 7 7.6.7-5.8 5 1.8 7.4L${TREE_X} 54.2l-6.6 3.9 1.8-7.4-5.8-5 7.6-.7z`}
        />
      </g>
      <path className="v-drift" d="M0 172c180-14 340-6 520-10s320 14 540 6 360-14 540-2v34H0z" />
      <path className="v-rim" d="M0 172c180-14 340-6 520-10s320 14 540 6 360-14 540-2" />
    </svg>
  );
}

/** 루돌프 네 마리가 끄는 산타 썰매 — 새까만 실루엣이라 달 앞을 지날 때 제일 잘 보인다 */
function Sleigh() {
  return (
    <svg className="sleigh" viewBox="-4 -12 316 64" width="232" height="47">
      <defs>
        <g id="reindeer">
          <path d="M6 15c2-4 8-5 14-4h8c2-2 3-5 4-8l3-2c2 0 4 1 6 3v2l-4 .5c-2 1.5-3 4.5-4 7.5l6 6 1 2h-2l-7-5 4 8h-2l-5-7H16l-8 6-2-.5 6-6-9 4-1-1.5 7-4z" />
          <path d="M33 2l-2-5m.5 2-2.5-1M35 1l.5-5m-.3 2 2.3-1.2" fill="none" strokeWidth="1" strokeLinecap="round" />
        </g>
      </defs>
      <path d="M2 41c-1 4 3 6 8 6h60c6 0 9-3 8-7" fill="none" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M16 46l2-8M60 46l-1-8" fill="none" strokeWidth="2" />
      <path d="M9 38h56c7 0 11-6 9-13-4 2-8 2-11 0l-4-6H15c-5 5-8 12-6 19z" />
      <path d="M14 20c-3-8 1-15 8-15 2 0 2-2 4-2 1 2 1 3 2 4 4 3 5 8 3 13z" />
      <path d="M33 20l1-9c1-4 5-6 9-5l4 6 9 2 .5 3-9-1 1 4z" />
      <circle cx="40" cy="3" r="4.2" />
      <path d="M35.5 1.5 40-7l6 4.5-2 3z" />
      <circle cx="46.5" cy="-2.5" r="1.7" />
      <path d="M56 16Q80 12 118 16T186 10T252 4" fill="none" strokeWidth="0.8" />
      <use href="#reindeer" x="104" y="2" />
      <use href="#reindeer" x="150" y="-1" />
      <use href="#reindeer" x="196" y="-4" />
      <use href="#reindeer" x="242" y="-7" />
    </svg>
  );
}

export function NightScene() {
  return (
    <div className="scene" aria-hidden="true">
      <div className="scene__stars">
        {STARS.map((style, i) => (
          <i key={i} style={style} />
        ))}
      </div>
      <div className="scene__moon" />
      <div className="scene__flight">
        <Sleigh />
      </div>
      <Village />
      <div className="scene__snow">
        {FLAKES.map((style, i) => (
          <i key={i} style={style} />
        ))}
      </div>
    </div>
  );
}

export function SantaHat() {
  return (
    <svg className="santa-hat" viewBox="0 0 32 28" width="20" height="18" aria-hidden="true">
      <path d="M5 21C7 12 13 4.5 22 3.5c5-.5 7.5 4 6.5 9-2-2.6-5-3.4-7-1.6-.8 3.6-.2 7 .8 10.1z" fill="#c8262f" />
      <path d="M21.5 11.2c-.7 3.3-.1 6.6.8 9.6l-2.6.3c-.6-3.4-.6-6.4.3-9.2z" fill="#a01c24" />
      <rect x="2.5" y="19.5" width="23" height="6" rx="3" fill="#fbf8f1" />
      <circle cx="28.4" cy="13.6" r="3.3" fill="#fbf8f1" />
    </svg>
  );
}
