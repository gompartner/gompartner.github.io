"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { asm } from "@/components/classic/assembleState";

// 11-25 조립형 첫 화면 창 안의 3D 마을.
// 순서: 설계선(등각 바닥과 건물 윤곽)이 그려진다 > 3D가 나타나고 건물이 하나씩 내려앉는다(island ?build=1).
// 휴대폰에서 완성된 마을 사진을 먼저 보여 주고 버튼을 눌러야 3D가 나오던 것은 뺐다(사용자 "이미 다 그려져 있어, 눌러야 하는 게 불편").
// 3D는 글자 조립이 끝날 즈음 미리 불러 두고, 창이 보이면 설계선 다음에 건물을 내린다.
// 새로고침 전에 이미 조립했으면 건물 연출 없이 바로 불러온다.
// 처음 보이는 각도(11-25 사용자가 아이패드에서 돌려 보여 준 화면): 길이 가로로 놓이고 건물 다섯 채가 정면으로 보인다
const BASE = `${process.env.NODE_ENV === "development" ? "/3d/island.html" : "/3d/island"}?az=-0.8&zoom=1`;

type V = CSSProperties & Record<`--${string}`, string>;
const at = (d: number): V => ({ "--d": `${d.toFixed(2)}s` });

/** 등각 상자 윤곽(바닥 가운데 cx, cy, 폭 w, 깊이 d, 높이 h) */
function box(cx: number, cy: number, w: number, d: number, h: number) {
  const u = [w / 2, w / 4], v = [-d / 2, d / 4];
  const N = [cx - u[0] - v[0], cy - u[1] - v[1]], E = [cx + u[0] - v[0], cy + u[1] - v[1]];
  const S = [cx + u[0] + v[0], cy + u[1] + v[1]], W = [cx - u[0] + v[0], cy - u[1] + v[1]];
  const p = (q: number[], up = 0) => `${q[0].toFixed(1)} ${(q[1] - up).toFixed(1)}`;
  return `M${p(W)} L${p(S)} L${p(E)} M${p(W)} L${p(W, h)} M${p(S)} L${p(S, h)} M${p(E)} L${p(E, h)} M${p(N, h)} L${p(E, h)} L${p(S, h)} L${p(W, h)} Z`;
}
const BOXES: [number, number, number, number, number][] = [[128, 132, 70, 60, 34], [196, 104, 60, 56, 50], [272, 140, 64, 60, 38], [150, 196, 78, 64, 28], [246, 204, 66, 60, 56]];
const plan = BOXES.map((b) => box(...b));
/** 상자 윗면(지붕). 3D가 준비될 때까지 한 채씩 번갈아 차오르며 조립이 이어지고 있음을 보여 준다 */
function roof(cx: number, cy: number, w: number, d: number, h: number) {
  const u = [w / 2, w / 4], v = [-d / 2, d / 4];
  const pts = [[cx - u[0] - v[0], cy - u[1] - v[1]], [cx + u[0] - v[0], cy + u[1] - v[1]], [cx + u[0] + v[0], cy + u[1] + v[1]], [cx - u[0] + v[0], cy - u[1] + v[1]]];
  return pts.map((q) => `${q[0].toFixed(1)},${(q[1] - h).toFixed(1)}`).join(" ");
}
const roofs = BOXES.map((b) => roof(...b));

// 11-30 휴대폰 첫 사진은 3D 마을(public/3d/island.html SEASON, XMAS)과 같은 계절 판을 쓴다.
// 한국 시각 기준 3~5월 봄, 6~8월 여름, 9~11월 가을, 12~2월 겨울, 12월 1~26일은 크리스마스 트리.
// 사진은 public/images/town-poster-<판>.webp(island ?season=..&xmas=.. 를 480x360 두 배로 찍음).
function posterKind(now = Date.now()) {
  const k = new Date(now + 9 * 3600e3), m = k.getUTCMonth() + 1, d = k.getUTCDate();
  if (m === 12 && d <= 26) return "xmas";
  return m >= 3 && m <= 5 ? "spring" : m >= 6 && m <= 8 ? "summer" : m >= 9 && m <= 11 ? "autumn" : "winter";
}
const posterSrc = (k: string) => `/images/town-poster-${k}.webp`;
// 정적 빌드 때 정한 판. 빌드 뒤 계절이 바뀌면 화면에서 바로 맞춘다
const BUILD_POSTER = posterKind(Number(process.env.NEXT_PUBLIC_BUILD_AT) || Date.now());

const THREE_URL = "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js";

const LD_CSS = `.tl-ld{position:absolute;inset:0;z-index:5;display:grid;place-items:center;background:#0b0d12;clip-path:inset(0 0 0 0);transition:clip-path .5s cubic-bezier(.76,0,.24,1)}.tl-ld.out{clip-path:inset(0 0 100% 0)}.tl-ld .in{width:min(520px,calc(100% - 48px));display:grid;gap:20px}.tl-ld .w{display:flex;flex-wrap:wrap;gap:0 .32em;font-weight:800;letter-spacing:-.03em;line-height:1.05;font-size:clamp(30px,6vw,60px)}.tl-ld .w span{color:rgba(255,255,255,.16);transition:color .4s}.tl-ld .w span.on{background-image:linear-gradient(112deg,#fff 0%,#d5e4ff 30%,#8db4ff 52%,#e8f1ff 74%,#fff 100%);background-size:200% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:tl-ice 2.4s linear infinite}@keyframes tl-ice{from{background-position:100% 0}to{background-position:-100% 0}}.tl-ld .bar{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}.tl-ld .seg{display:grid;gap:8px}.tl-ld .track{height:3px;background:rgba(255,255,255,.12);border-radius:2px;overflow:hidden}.tl-ld .fill{height:100%;width:100%;background:#7aa7ff;transform-origin:0 50%;transform:scaleX(0);transition:transform 1.1s ease-out}.tl-ld .seg.on .fill{transform:scaleX(1)}.tl-ld .lab{font-size:12px;letter-spacing:.08em;color:#8a94a6}.tl-ld .seg.on .lab{color:#c9ced6}@media (prefers-reduced-motion:reduce){.tl-ld{transition:none}.tl-ld .w span.on{animation:none}.tl-ld .fill{transition:none}}`;
/** 공통 로딩(public/3d/gp-loader.js)과 같은 모양: 글자 셋과 막대 셋. step 1~3 만큼 밝아진다 */
function TownLoader({ on, step }: { on: boolean; step: number }) {
  const words = ["Build,", "Run,", "Care."], labs = ["BUILD", "RUN", "CARE"];
  return (
    <div aria-hidden className={`tl-ld ${on ? "" : "out"}`}>
      <style>{LD_CSS}</style>
      <div className="in">
        <div className="w">{words.map((w, i) => <span key={w} className={i < step ? "on" : ""}>{w}</span>)}</div>
        <div className="bar">{labs.map((l, i) => <div key={l} className={`seg ${i < step ? "on" : ""}`}><div className="track"><div className="fill" /></div><div className="lab">{l}</div></div>)}</div>
      </div>
    </div>
  );
}

export function TownWindow({ aspect = "aspect-[4/3]", zoom }: { aspect?: string; zoom?: number } = {}) {
  // 12-03 /3d 맨 위 넓은 띠에서는 마을을 더 당겨 보인다(island의 zoom은 0.55 가까이 ~ 1.5 멀리)
  // 휴대폰(좁은 화면)은 원래 거리 그대로
  const base = zoom && typeof window !== "undefined" && window.innerWidth >= 1024 ? BASE.replace("zoom=1", `zoom=${zoom}`) : BASE;
  const [built] = useState(() => asm.hero);
  const [src, setSrc] = useState<string | null>(null);
  const [poster, setPoster] = useState(BUILD_POSTER);
  const [lite, setLite] = useState(true); // 휴대폰에서 3D 전, 사진만 보이는 동안
  const [loaded, setLoaded] = useState(false); // 3D 첫 장면이 그려졌다
  const [lines, setLines] = useState(false); // 창이 보인 뒤 설계선이 그려질 시간이 지났다
  const root = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  // 설계선에서 3D로 바꾸는 때: 3D가 준비됐고, 설계선도 보여 줬을 때
  const ready = loaded && (built || lines);

  // 11-26 3D는 창이 보이기를 기다리지 않고 미리 불러 둔다(사용자 "3D가 만들어지기 전에 기다릴지가 관건").
  // 글자 조립과 겹쳐 버벅이지 않게 조금 뒤에 시작하고(휴대폰은 더 뒤), 건물은 창이 보일 때 내린다(island ?wait=1).
  useEffect(() => {
    const k = posterKind();
    if (k !== BUILD_POSTER) setPoster(k);
  }, []);

  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "modulepreload";
    link.href = THREE_URL;
    // 11-30 대표 "바꿔, 최적화 100 목표": 휴대폰, 태블릿(lg 미만)은 완성된 마을 사진을 먼저 보여 주고,
    // 화면을 내리거나 만지는 순간 3D를 불러온다(버튼 없음). 3D가 처음부터 계속 그려져 휴대폰 속도 점수가 45였다.
    // 사진이 완성된 마을이라 휴대폰은 조립 연출 없이 바로 완성된 3D로 바꾼다. PC는 지금처럼 바로 불러온다.
    if (window.innerWidth < 1024) {
      const evs = ["scroll", "pointerdown", "touchstart", "keydown", "wheel"] as const;
      const wake = () => {
        evs.forEach((e) => window.removeEventListener(e, wake));
        document.head.appendChild(link);
        setLite(false);
        setSrc(base);
      };
      evs.forEach((e) => window.addEventListener(e, wake, { passive: true }));
      return () => {
        evs.forEach((e) => window.removeEventListener(e, wake));
        link.remove();
      };
    }
    document.head.appendChild(link);
    setLite(false);
    // 11-27 대표 "메인에 3D는 2초 이내": 미리 기다리던 시간(휴대폰 0.9초, PC 0.4초)을 없애고 바로 불러온다
    const timer = window.setTimeout(() => setSrc(built ? BASE : `${base}&build=1&wait=1`), 0);
    return () => {
      window.clearTimeout(timer);
      link.remove();
    };
  }, [built, base]);

  // 창이 절반 넘게 보이면 설계선이 그려지고, 1초 뒤부터 3D로 바꿀 수 있다
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let timer = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      timer = window.setTimeout(() => setLines(true), 250); // 11-27 설계선은 잠깐만(2초 안에 마을이 다 지어지게)
    }, { threshold: 0.5 });
    io.observe(el);
    return () => {
      io.disconnect();
      window.clearTimeout(timer);
    };
  }, []);

  // 3D 첫 장면이 그려지면(마을 화면이 body에 gl-on을 붙인다) 설계선을 걷을 수 있다
  useEffect(() => {
    if (!src) return;
    const started = Date.now();
    const id = window.setInterval(() => {
      let on = false;
      try {
        on = !!frame.current?.contentDocument?.body?.classList.contains("gl-on");
      } catch {
        on = false;
      }
      if (on || Date.now() - started > 8000) {
        window.clearInterval(id);
        setLoaded(true);
      }
    }, 100);
    return () => window.clearInterval(id);
  }, [src]);

  // 3D로 바뀌는 순간 건물을 내리기 시작한다. 다섯 채가 앉으면(약 1.3초) 조립 끝
  useEffect(() => {
    if (!ready || built) return;
    frame.current?.contentWindow?.postMessage("gp-build", window.location.origin);
  }, [ready, built]);

  return (
    <div ref={root}>
      <div className={`relative ${aspect} w-full overflow-hidden bg-[#0f1b3d]`}>
        {/* 0. 휴대폰, 태블릿: 3D 전에 보이는 완성된 마을 사진(계절 판, 위 posterKind) */}
        <img src={posterSrc(poster)} alt="" aria-hidden width={960} height={720} fetchPriority="high" decoding="async" className={`absolute inset-0 h-full w-full object-cover lg:hidden ${ready ? "invisible" : ""}`} />
        {/* 1. 12-03 대표 "배너 로딩도 공통 로딩으로": 3D 페이지들이 쓰는 공통 로딩(gp-loader)과 같은 모양을 배너 안에 띄운다.
            Build, Run, Care 글자가 차례로 밝아지고 세 칸 막대가 찬다. 3D가 그려지면 위로 걷힌다 */}
        <TownLoader on={!ready && (!!src || !lite)} step={src ? (loaded ? 3 : 2) : 1} />
        {/* 2. 3D 마을: 건물이 하나씩 내려앉는다 */}
        {src && (
          <iframe
            ref={frame}
            src={src}
            title="3D 마을. 건물 이름표를 누르면 해당 서비스 화면으로 이동합니다."
            className={`absolute inset-0 h-full w-full border-0 transition-opacity duration-300 ${ready ? "opacity-100" : "opacity-0"}`}
          />
        )}
      </div>
      <p className="sr-only">{/* 12-03 대표: 화면 설명 문구 금지. 화면 읽기 프로그램에만 남긴다 */}
        <i aria-hidden className={`h-2 w-2 shrink-0 rounded-full ${ready ? "bg-[#28c840]" : "bg-[#7aa7ff]"}`} />
        {ready || lite ? "건물 이름표를 누르면 해당 서비스 화면으로 이동합니다. 화면을 끌면 마을이 회전합니다." : "3D 마을을 조립하고 있습니다."}
      </p>
    </div>
  );
}
