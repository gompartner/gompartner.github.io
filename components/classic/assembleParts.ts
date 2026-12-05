// 조립 연출에서 메인(Assemble)과 안쪽 판(BoardGate)이 함께 쓰는 것: 부품이 날아와 끼워지는 움직임(CSS)과 작은 부품을 고르는 방법.
// "use client"를 붙이지 않는다. CSS 문자열을 서버 컴포넌트(board/ui.tsx)에서도 그대로 읽어야 한다.

export const pieceCss = `
@keyframes asm-piece {
  0% { opacity: 0; transform: translate(var(--px), var(--py)) rotate(var(--pr)) scale(var(--ps)); animation-timing-function: ease-out; }
  40% { opacity: 1; transform: translate(calc(var(--px) * 0.75), calc(var(--py) * 0.75)) rotate(calc(var(--pr) * 0.75)) scale(1); filter: brightness(1); animation-timing-function: cubic-bezier(0.85, 0, 1, 0.45); }
  78% { opacity: 1; transform: translate(0px, 0px) rotate(0deg) scale(1); filter: brightness(1.9); animation-timing-function: ease-out; }
  100% { opacity: 1; transform: translate(0px, 0px) rotate(0deg) scale(1); filter: brightness(1); }
}
.asm-piece { animation: asm-piece var(--pt, 0.46s) linear both; animation-delay: var(--pd); will-change: transform, opacity; }
.asm-plate { position: absolute; inset: 0; pointer-events: none; }
`;

export const rnd = (a: number, b: number) => a + Math.random() * (b - a);
export const MAX = 14;
// 카드 바탕을 나누는 판 조각. 11-28 대표 "처음 입장했을 때 슬래시된 조각 패턴이 같다": 예전에는 모든 카드가 같은 세 조각(같은 자리, 같은 기울기)이었다.
// 이제 카드마다 조각 수(2~4), 자르는 방향(세로 7, 가로 3), 자르는 자리와 기울기 방향을 새로 정한다. 조각은 자기 자리 쪽 바깥에서 날아온다.
export type Slice = { clip: string; px: number; py: number; pr: number };
export function slices(): Slice[] {
  const n = 2 + Math.floor(Math.random() * 3);
  const across = Math.random() < 0.7; // true: 세로로 자른다(조각이 좌우로), false: 가로로 자른다(조각이 위아래로)
  // 자르는 선 n-1개: 고른 간격에 조금씩 흔들고, 선마다 기울기 방향을 따로 정한다(간격 25% 이상, 흔들림 4%, 기울기 12% 이하라 선끼리 겹치지 않는다)
  const a = [0], b = [0];
  for (let k = 1; k < n; k++) {
    const base = (k / n) * 100 + rnd(-4, 4);
    const tilt = rnd(5, 12) * (Math.random() < 0.5 ? -1 : 1);
    a.push(base + tilt / 2);
    b.push(base - tilt / 2);
  }
  a.push(100);
  b.push(100);
  const f = (v: number) => `${v.toFixed(1)}%`;
  return Array.from({ length: n }, (_, i) => {
    const mid = (a[i] + a[i + 1] + b[i] + b[i + 1]) / 4;
    const out = ((mid - 50) / 50) * rnd(70, 110);
    const clip = across
      ? `polygon(${f(a[i])} 0%, ${f(a[i + 1])} 0%, ${f(b[i + 1])} 100%, ${f(b[i])} 100%)`
      : `polygon(0% ${f(a[i])}, 0% ${f(a[i + 1])}, 100% ${f(b[i + 1])}, 100% ${f(b[i])})`;
    return {
      clip,
      px: Math.round(across ? out : rnd(-40, 40)),
      py: Math.round(across ? rnd(-60, 50) : out * 0.7),
      pr: +rnd(-8, 8).toFixed(1),
    };
  });
}
export const clear = (c: string) => c === "transparent" || c === "rgba(0, 0, 0, 0)";

/** 조립할 작은 요소를 고른다: 글자를 직접 품었거나, 작거나(원, 버튼, 아이콘), 안에 블록 요소가 없으면 그 자체가 부품. 아니면 안으로 더 들어간다 */
export function pieces(root: Element, out: HTMLElement[], depth: number, max = MAX) {
  for (const child of Array.from(root.children) as HTMLElement[]) {
    if (out.length >= max) return;
    if (child.classList.contains("asm-plate") || child.tagName === "STYLE") continue;
    const display = getComputedStyle(child).display;
    if (display === "none" || display === "inline") continue;
    if (display === "contents") {
      pieces(child, out, depth, max);
      continue;
    }
    const r = child.getBoundingClientRect();
    const text = Array.from(child.childNodes).some((n) => n.nodeType === 3 && (n.textContent ?? "").trim().length > 0);
    const blocks = (Array.from(child.children) as HTMLElement[]).filter((c) => !["inline", "none"].includes(getComputedStyle(c).display));
    const small = r.width < 150 && r.height < 150;
    if (text || small || blocks.length === 0 || depth >= 3 || child.tagName.toLowerCase() === "svg") out.push(child);
    else pieces(child, out, depth + 1, max);
  }
}

// 12-05 대표 "만들어 드립니다 카드들이 각 성격에 맞게 조립되나": 서비스 판 네 장은 무작위 조각 대신 판마다 하는 일대로 맞물린다(li의 data-kind).
//  - 웹사이트 제작(blue): 페이지가 열리듯 머리, 본문, 아래 띠가 위에서부터 차례로 내려와 쌓인다
//  - 업무 시스템(white): 표 칸 여섯이 줄마다 왼쪽부터 입력되듯 채워진다
//  - 앱 개발(yellow): 앱을 켤 때처럼 판 하나가 아래에서 올라오며 커진다
//  - 유지보수(line): 점검 화면처럼 왼쪽부터 세로 띠가 훑고 지나간다
// 안의 글자도 같은 방향으로 들어오고, 구석 무늬(Motif)는 선이 그려지고 점이 켜진다(Assemble의 asm-draw, asm-pop)
export type Kind = "blue" | "white" | "yellow" | "line";
export type KindSlice = Slice & { ps: number; s: number; w: number };
const box = (x0: number, y0: number, x1: number, y1: number) => `polygon(${x0}% ${y0}%, ${x1}% ${y0}%, ${x1}% ${y1}%, ${x0}% ${y1}%)`;
export function kindSlices(kind: Kind): KindSlice[] {
  if (kind === "blue")
    return [[0, 24], [24, 62], [62, 100]].map(([a, b], i) => ({ clip: box(0, a, 100, b), px: 0, py: -46, pr: 0, ps: 1, s: i * 0.09, w: 0.32 }));
  if (kind === "white")
    return Array.from({ length: 6 }, (_, i) => {
      const r = Math.floor(i / 3), c = i % 3;
      return { clip: box((c * 100) / 3, r * 50, ((c + 1) * 100) / 3 + 0.4, (r + 1) * 50 + 0.4), px: -30, py: 0, pr: 0, ps: 0.96, s: i * 0.036, w: 0.26 };
    });
  if (kind === "yellow") return [{ clip: box(0, 0, 100, 100), px: 0, py: 70, pr: 0, ps: 0.82, s: 0, w: 0.42 }];
  return [0, 1, 2, 3].map((i) => ({ clip: box(i * 25, 0, (i + 1) * 25 + 0.3, 100), px: -22, py: 0, pr: 0, ps: 1, s: i * 0.07, w: 0.26 }));
}
/** 판 안의 글자와 화살표가 들어오는 방향(판과 같은 결) */
export const kindMove: Record<Kind, { px: number; py: number; ps: number }> = {
  blue: { px: 0, py: -28, ps: 1 },
  white: { px: -36, py: 0, ps: 1 },
  yellow: { px: 0, py: 34, ps: 0.9 },
  line: { px: -18, py: 10, ps: 1 },
};
