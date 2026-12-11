// 크리스마스 테마 장식 — 사이드바에 내리는 눈, 판 위쪽의 전구 줄, 로고에 씌우는 산타 모자.
// 전부 꾸밈이라 화면 읽기 프로그램에는 숨기고, 클릭도 통과시킨다 (christmas.css).
import { useEffect, useRef, useState } from 'react';

// 눈송이 자리 · 크기 · 속도 — 매번 같은 모양이 되도록 고정된 의사난수로 만든다
const rand = (i, seed) => {
  const v = Math.sin((i + 1) * seed) * 10000;
  return v - Math.floor(v);
};
const FLAKES = Array.from({ length: 30 }, (_, i) => ({
  '--x': `${(rand(i, 12.9898) * 100).toFixed(1)}%`,
  '--s': `${(2 + rand(i, 78.233) * 3).toFixed(1)}px`,
  '--d': `${(10 + rand(i, 39.425) * 10).toFixed(1)}s`,
  '--delay': `${(-rand(i, 93.989) * 20).toFixed(1)}s`,
  '--o': (0.35 + rand(i, 26.651) * 0.5).toFixed(2)
}));

export function Snow() {
  return (
    <div className="snow" aria-hidden="true">
      {FLAKES.map((style, i) => (
        <i key={i} style={style} />
      ))}
    </div>
  );
}

const BULBS = 44; // 64px 간격 — 넓은 화면도 끝까지 덮는다
const BULB_GAP = 64;
const FULL_AFTER = 1.2; // 화면 높이의 1.2배만큼 내리면 전부 켜진다

/**
 * 전구 줄 — 처음엔 꺼져 있고, 아래로 내린 만큼 왼쪽부터 하나씩 켜진다 (올리면 다시 꺼진다).
 * 다 켜지면 반짝이기 시작한다. 내릴 데가 없는 짧은 화면이면 처음부터 다 켜 둔다.
 * PC 는 흰 판 안(.content)이, 폰은 창 전체가 스크롤되니 둘 다 본다.
 * watch 가 바뀌면(날짜 · 정렬 · 더 불러오기) 길이가 달라지니 다시 센다.
 */
export function Lights({ watch }) {
  const ref = useRef(null);
  const [state, setState] = useState({ lit: 0, total: BULBS });

  useEffect(() => {
    const scroller = document.querySelector('.content');
    let frame = 0;
    const update = () => {
      frame = 0;
      if (!ref.current) return;
      const total = Math.min(BULBS, Math.ceil(ref.current.clientWidth / BULB_GAP));
      const vh = window.innerHeight;
      const y = Math.max(window.scrollY, scroller?.scrollTop ?? 0);
      const room = Math.max(
        document.documentElement.scrollHeight - vh,
        scroller ? scroller.scrollHeight - scroller.clientHeight : 0
      );
      const need = Math.min(vh * FULL_AFTER, room);
      const progress = need < 8 ? 1 : Math.min(1, y / need);
      const lit = Math.round(progress * total);
      setState((prev) => (prev.lit === lit && prev.total === total ? prev : { lit, total }));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    scroller?.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      scroller?.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [watch]);

  const { lit, total } = state;
  const full = lit >= total;
  return (
    <>
      <div className="lights-glow" style={{ opacity: lit / total }} aria-hidden="true" />
      <div ref={ref} className={`lights ${full ? 'lights--full' : ''}`} aria-hidden="true">
        {Array.from({ length: BULBS }, (_, i) => (
          <i key={i} className={i < lit ? 'on' : undefined} />
        ))}
      </div>
    </>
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
