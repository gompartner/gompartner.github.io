"use client";
import { useEffect, useRef } from "react";
import { seasons } from "@/data/classic/season";

// 12-03 메인 첫 화면 오른쪽: 3D 마을 대신 그달 시즌(마을은 /3d 맨 위로 옮김, 메인 속도)
// 12-04 대표 "그냥 메리 크리스마스만", "틀에 묶지 말고", "더 자연스럽게 녹여", "별 안 글씨 빼고 애니메이션은?":
// 창틀 없이 바탕 위에서 빛 알갱이가 모여 트리가 되고, 천천히 돌며 반짝인다. 꼭대기 별은 글자 없이 빛줄기가 돈다.
// 3D 라이브러리 없이 2D 캔버스(알갱이 약 1,600개, 미리 그린 빛 점을 찍는다). 화면 밖이거나 탭이 숨으면 멈춘다.
// 움직임 줄이기면 다 모인 트리 한 장만 그린다. 눈은 첫 화면 전체에 내린다(SeasonSnow)
const css = `
@keyframes gp-snowfall { from { background-position: 0 0, 0 0, 0 0; } to { background-position: 60px 900px, -40px 700px, 20px 500px; } }
.gp-snow { background-image: radial-gradient(1.6px 1.6px at 40px 60px, rgba(255,255,255,.7) 50%, transparent 51%), radial-gradient(1.2px 1.2px at 150px 20px, rgba(255,255,255,.5) 50%, transparent 51%), radial-gradient(2px 2px at 260px 140px, rgba(255,255,255,.45) 50%, transparent 51%); background-size: 300px 300px, 220px 260px, 380px 340px; animation: gp-snowfall 24s linear infinite; }
@keyframes gp-in { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
.gp-mc { opacity: 0; animation: gp-in 1s ease-out 2.4s both; }
html.gp-light .gp-snow { background-image: radial-gradient(1.8px 1.8px at 40px 60px, rgba(120,150,210,.75) 50%, transparent 51%), radial-gradient(1.4px 1.4px at 150px 20px, rgba(120,150,210,.6) 50%, transparent 51%), radial-gradient(2.2px 2.2px at 260px 140px, rgba(120,150,210,.5) 50%, transparent 51%); }
html.gp-light .gp-mc { color: #9a6a12; text-shadow: none; }
html.gp-light .gp-treeglow { opacity: .55; }
@media (prefers-reduced-motion: reduce) { .gp-snow { animation: none; } .gp-mc { animation: none; opacity: 1; } }
`;

export function SeasonSnow() {
  return <div aria-hidden className="gp-snow pointer-events-none absolute inset-0 -z-10 opacity-60" />;
}

type P = { tx: number; ty: number; tz: number; sx: number; sy: number; c: string; s: number; kind: 0 | 1 | 2; ph: number; d: number };
const GOLD = ["#fff3c4", "#ffd98a", "#f6c56a"];
const ORN = ["#ff4d5e", "#ffd34d", "#5ea0ff", "#7ef0b3", "#ff8fd0", "#ffffff"];

// 12-05 대표가 보낸 휴대폰 화면(밝은 화면): 빛을 더하는 방식이라 흰 바탕에서는 트리가 날아가 보였다.
// 밝은 화면(html.gp-light)에서는 진한 색 알갱이를 그대로 찍는다(더하기 없이, 가운데 흰 점 없이)
const LIGHT: Record<string, string> = { "#fff3c4": "#d99a1e", "#ffd98a": "#c9861a", "#f6c56a": "#e0a530", "#3f9d6a": "#1c7a48", "#7fd6a0": "#36a066", "#ff4d5e": "#e02d42", "#ffd34d": "#e8a400", "#5ea0ff": "#2f6fe0", "#7ef0b3": "#12a56a", "#ff8fd0": "#e0489a", "#ffffff": "#f08a24" };
function makeDot(color: string, light = false, ball = false) {
  const c = document.createElement("canvas");
  c.width = c.height = 32;
  const g = c.getContext("2d")!;
  const r = g.createRadialGradient(16, 16, 0, 16, 16, 16);
  if (light) {
    // 밝은 화면: 번지지 않는 또렷한 점. 장식 구슬은 왼쪽 위에 빛이 맺힌 유리알처럼
    const q = ball ? g.createRadialGradient(12, 11, 0, 16, 16, 15) : r;
    if (ball) { q.addColorStop(0, "#ffffff"); q.addColorStop(0.22, color); q.addColorStop(0.82, color); q.addColorStop(0.94, color + "88"); q.addColorStop(1, color + "00"); }
    else { q.addColorStop(0, color); q.addColorStop(0.5, color); q.addColorStop(0.68, color + "55"); q.addColorStop(1, color + "00"); }
    g.fillStyle = q;
    g.fillRect(0, 0, 32, 32);
    return c;
  }
  r.addColorStop(0, "#ffffff");
  r.addColorStop(0.18, color);
  r.addColorStop(0.5, color + "55");
  r.addColorStop(1, color + "00");
  g.fillStyle = r;
  g.fillRect(0, 0, 32, 32);
  return c;
}

export function SeasonWindow() {
  const s = seasons[0];
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const small = innerWidth < 768;
    let W = 0, H = 0;
    const size = () => {
      const dpr = Math.min(2, devicePixelRatio || 1);
      W = cv.clientWidth; H = cv.clientHeight;
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    size();
    // 알갱이: 금빛 나선 두 줄(1), 원뿔 안 잎(0), 장식 구슬(2)
    const sprites: Record<string, HTMLCanvasElement> = {};
    let light = document.documentElement.classList.contains("gp-light");
    const dot = (c: string, ball = false) => (light ? (sprites[`L${ball ? "b" : ""}${c}`] ??= makeDot(LIGHT[c] ?? c, true, ball)) : (sprites[c] ??= makeDot(c)));
    const ps: P[] = [];
    const rnd = Math.random;
    const N1 = small ? 520 : 760, N0 = small ? 520 : 820, N2 = small ? 60 : 90;
    for (let i = 0; i < N1; i++) {
      const t = i / N1, off = i % 2 ? Math.PI : 0, a = t * 7.5 * Math.PI * 2 + off;
      ps.push({ tx: Math.cos(a) * t, ty: t, tz: Math.sin(a) * t, sx: rnd() * 2 - 1, sy: rnd() * 2 - 0.5, c: GOLD[i % 3], s: 0.9 + rnd() * 0.5, kind: 1, ph: rnd() * 6.28, d: t * 0.7 + rnd() * 0.3 });
    }
    for (let i = 0; i < N0; i++) {
      const t = Math.pow(rnd(), 0.75), a = rnd() * 6.28, r = t * Math.sqrt(rnd()) * 0.95;
      ps.push({ tx: Math.cos(a) * r, ty: t, tz: Math.sin(a) * r, sx: rnd() * 2 - 1, sy: rnd() * 2 - 0.5, c: rnd() < 0.7 ? "#3f9d6a" : "#7fd6a0", s: 0.55 + rnd() * 0.4, kind: 0, ph: rnd() * 6.28, d: t * 0.7 + rnd() * 0.3 });
    }
    for (let i = 0; i < N2; i++) {
      const t = 0.08 + rnd() * 0.88, a = rnd() * 6.28, r = t * 0.9;
      ps.push({ tx: Math.cos(a) * r, ty: t, tz: Math.sin(a) * r, sx: rnd() * 2 - 1, sy: rnd() * 2 - 0.5, c: ORN[i % ORN.length], s: 1.7 + rnd() * 0.8, kind: 2, ph: rnd() * 6.28, d: t * 0.7 + rnd() * 0.3 });
    }
    const ease = (x: number) => 1 - Math.pow(1 - x, 3);
    const t0 = performance.now();
    let raf = 0, on = true;
    const draw = (now: number) => {
      const el = reduce ? 10 : (now - t0) / 1000;
      ctx.clearRect(0, 0, W, H);
      // 캔버스는 자리보다 사방으로 넓게 깔려 있다(빛이 가장자리에서 잘리지 않게). w, h는 원래 자리 크기
      const w = W / 1.6, h = H / 1.5, oy = H * (0.25 / 1.5);
      const cx = W / 2, top = oy + h * 0.17, th = h * 0.66, R = Math.min(w * 0.3, th * 0.42), dsz = Math.max(4, w / 150);
      const rot = reduce ? 0.6 : el * 0.35;
      const cr = Math.cos(rot), sr = Math.sin(rot);
      ctx.globalCompositeOperation = light ? "source-over" : "lighter";
      if (light) {
        // 12-05 밝은 화면 완성: 흰 바탕에서는 점만으로 나무가 서지 않는다. 옅은 초록 몸통을 겹겹이 깔고 바닥에 그림자를 둔다(점이 모이는 속도에 맞춰 나타남)
        const body = ease(Math.min(1, Math.max(0, (el - 0.9) / 1.8)));
        if (body > 0) {
          const bw = R * 1.06, by = top + th;
          const sh = ctx.createRadialGradient(cx, by + th * 0.03, 0, cx, by + th * 0.03, bw * 1.1);
          sh.addColorStop(0, `rgba(40,60,45,${0.16 * body})`); sh.addColorStop(1, "rgba(40,60,45,0)");
          ctx.globalAlpha = 1; ctx.fillStyle = sh;
          ctx.save(); ctx.translate(cx, by + th * 0.03); ctx.scale(1, 0.16); ctx.translate(-cx, -(by + th * 0.03)); ctx.fillRect(cx - bw * 1.2, by - bw, bw * 2.4, bw * 2.2); ctx.restore();
          for (let i = 0; i < 5; i++) {
            const k2 = 1 - i * 0.13, g2 = ctx.createLinearGradient(0, top, 0, by);
            g2.addColorStop(0, `rgba(54,160,102,${0.05 * body})`); g2.addColorStop(1, `rgba(20,110,66,${0.11 * body})`);
            ctx.fillStyle = g2; ctx.beginPath(); ctx.moveTo(cx, top - th * 0.02); ctx.lineTo(cx + bw * k2, by); ctx.quadraticCurveTo(cx, by + th * 0.05 * k2, cx - bw * k2, by); ctx.closePath(); ctx.fill();
          }
        }
      }
      for (const p of ps) {
        const k = ease(Math.min(1, Math.max(0, (el - p.d) / 1.6)));
        const x0 = p.tx * cr - p.tz * sr, z0 = p.tx * sr + p.tz * cr;
        const depth = (z0 + 1) / 2; // 0 뒤, 1 앞
        const fx = cx + p.sx * w * 0.6, fy = oy + p.sy * h;
        const x = fx + (cx + x0 * R - fx) * k, y = fy + (top + p.ty * th - fy) * k;
        let a = (0.35 + depth * 0.65) * (0.25 + 0.75 * k);
        if (p.kind === 1) a *= 0.55 + 0.45 * Math.max(0, Math.sin(p.ty * 40 - el * 4));
        if (p.kind === 2) a *= 0.55 + 0.45 * Math.sin(el * 2.4 + p.ph);
        if (p.kind === 0) a *= light ? 0.95 : 0.55;
        if (light) a *= 1.25;
        // 밝은 화면 휴대폰에서는 트리 윗부분이 제목 글자 뒤에 깔린다. 글자가 읽히게 그 구간의 점은 옅게
        if (light && small && p.ty < 0.42) a *= 0.35 + (p.ty / 0.42) * 0.65;
        const sz = dsz * p.s * (0.7 + depth * 0.5) * (!light || p.kind === 2 ? 1 : p.kind === 0 ? 1.1 : 0.78);
        ctx.globalAlpha = Math.max(0, Math.min(1, a));
        ctx.drawImage(dot(p.c, p.kind === 2), x - sz, y - sz, sz * 2, sz * 2);
      }
      // 꼭대기 별: 글자 없이 금빛 별, 빛 번짐, 도는 빛줄기
      const so = ease(Math.min(1, Math.max(0, (el - 1.9) / 1.2)));
      if (so > 0) {
        const sy = top - th * 0.02, SR = Math.max(16, w * 0.045) * (0.6 + 0.4 * so) * (1 + 0.04 * Math.sin(el * 3));
        const halo = ctx.createRadialGradient(cx, sy, 0, cx, sy, SR * 4.2);
        halo.addColorStop(0, light ? `rgba(240,176,48,${0.42 * so})` : `rgba(255,226,150,${0.5 * so})`);
        halo.addColorStop(0.35, light ? `rgba(240,176,48,${0.14 * so})` : `rgba(255,200,110,${0.16 * so})`);
        halo.addColorStop(1, light ? "rgba(240,176,48,0)" : "rgba(255,200,110,0)");
        ctx.globalAlpha = 1;
        ctx.fillStyle = halo;
        ctx.fillRect(cx - SR * 4.2, sy - SR * 4.2, SR * 8.4, SR * 8.4);
        ctx.save();
        ctx.translate(cx, sy);
        ctx.rotate(reduce ? 0 : el * 0.2);
        for (let i = 0; i < 14; i++) {
          ctx.rotate((Math.PI * 2) / 14);
          const L = SR * (i % 2 ? 2.4 : 3.6);
          const g = ctx.createLinearGradient(0, 0, L, 0);
          g.addColorStop(0, light ? `rgba(226,160,40,${0.3 * so})` : `rgba(255,240,200,${0.45 * so})`);
          g.addColorStop(1, light ? "rgba(226,160,40,0)" : "rgba(255,240,200,0)");
          ctx.fillStyle = g;
          ctx.beginPath(); ctx.moveTo(0, -SR * 0.08); ctx.lineTo(L, 0); ctx.lineTo(0, SR * 0.08); ctx.fill();
        }
        ctx.restore();
        ctx.globalCompositeOperation = "source-over";
        ctx.save();
        ctx.translate(cx, sy);
        ctx.beginPath();
        for (let i = 0; i < 10; i++) { const r = i % 2 ? SR * 0.42 : SR, a = (i / 10) * Math.PI * 2 - Math.PI / 2; ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r); }
        ctx.closePath();
        const sg = ctx.createLinearGradient(0, -SR, 0, SR);
        sg.addColorStop(0, "#fff4c8"); sg.addColorStop(0.5, "#f2c35c"); sg.addColorStop(1, "#b9832c");
        ctx.globalAlpha = so;
        ctx.shadowColor = "rgba(255,210,120,.9)"; ctx.shadowBlur = SR * 0.8;
        ctx.fillStyle = sg; ctx.fill();
        ctx.restore();
      }
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";
      if (!reduce && on) raf = requestAnimationFrame(draw);
    };
    const start = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(draw); };
    const io = new IntersectionObserver(([e]) => { on = e.isIntersecting && !document.hidden; if (on) start(); });
    io.observe(cv);
    const vis = () => { on = !document.hidden; if (on) start(); };
    document.addEventListener("visibilitychange", vis);
    const ro = new ResizeObserver(() => { size(); if (reduce) start(); });
    ro.observe(cv);
    // 머리글의 밝은 화면, 어두운 화면 단추를 누르면 그 자리에서 바꿔 그린다
    const mo = new MutationObserver(() => { const l = document.documentElement.classList.contains("gp-light"); if (l !== light) { light = l; start(); } });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    start();
    return () => { cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); mo.disconnect(); document.removeEventListener("visibilitychange", vis); };
  }, []);
  // 12-04 대표 "모바일에서는 위 글자와 겹쳐도 되니 트리 크게", "pc도": 자리보다 크게, 위로 끌어올려 글자 뒤에 깐다(HeroBuild 쪽 -mt, -z)
  return (
    <div className="relative mx-auto aspect-[4/3] max-w-none max-lg:-ml-[35%] max-lg:w-[170%] lg:-ml-[32%] lg:w-[155%]">
      <style>{css}</style>
      <span aria-hidden className="gp-treeglow absolute left-1/2 top-[46%] -z-10 h-[90%] w-[90%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(243,190,110,.16),rgba(243,190,110,.05)_45%,transparent)] blur-2xl" />
      <canvas ref={ref} aria-hidden className="pointer-events-none absolute -inset-x-[30%] -inset-y-[25%] h-[150%] w-[160%]" />
      <p className="gp-mc absolute inset-x-0 bottom-[3%] text-center text-[26px] font-[500] italic tracking-[0.02em] text-[#f1d49a] [text-shadow:0_0_18px_rgba(243,211,138,.25)] md:text-[34px]" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
        {s.title}
      </p>
    </div>
  );
}
