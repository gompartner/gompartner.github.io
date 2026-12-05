"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";

// 12-04 메인 첫 화면 오른쪽(대표 "트리 대신 제작 사례", "자동으로 바뀌는 거 컨트롤", "틀을 PC와 휴대폰 두 기기로"):
// 모니터 화면 앞에 휴대폰 화면을 겹쳐 실제 운영 중인 화면 셋의 PC, 모바일 첫 화면을 함께 보인다.
// 5초마다 다음 사례로 넘어가고, 아래에서 이전, 다음, 멈춤과 사례 이름으로 직접 고른다. 손을 올리거나 직접 고르면 멈춘다.
// 움직임 줄이기면 처음부터 멈춰 있다
// 12-04 대표 "가운데 WORKS와 반복 아니냐": 첫 화면은 만드는 것의 폭(기능 있는 홈페이지, 업무 시스템, 운영 도구), WORKS 칸은 홈페이지 사례로 나눴다
// 12-05 "모든 페이지가 최선인가": 3D 견적을 내린 뒤 첫 그림이 거래장부였다. 홈페이지 제작 회사의 첫 그림은 만든 홈페이지여야 해서 회사 소개 홈페이지를 맨 앞에 둔다
const works = [
  { name: "홈페이지", full: "회사 소개 홈페이지", pc: "/images/works/company-pc.jpg?v=1205", m: "/images/works/company-m.jpg?v=1205", href: "/company/" },
  { name: "업무 시스템", full: "거래장부 업무 시스템", pc: "/images/works/jangbu-pc.jpg", m: "/images/works/jangbu-m.jpg", href: "https://jangbu.gompartner.co.kr/" },
  { name: "운영 도구", full: "사이트 지킴이 운영 도구", pc: "/images/works/jikimi-pc.jpg", m: "/images/works/jikimi-m.jpg", href: "https://jikimi.gompartner.co.kr/" },
];

export function WorksWindow() {
  const [i, setI] = useState(0);
  const [play, setPlay] = useState(true);
  const [hover, setHover] = useState(false);
  useEffect(() => {
    if (!play || hover || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => { if (!document.hidden) setI((v) => (v + 1) % works.length); }, 5000);
    return () => clearInterval(id);
  }, [play, hover]);
  const go = (n: number) => { setI((n + works.length) % works.length); setPlay(false); };
  // 휴대폰에서 기기 화면을 좌우로 밀어 넘긴다(12-04 대표 "모바일에서 좌우 슬라이드가 안 돼"). 민 뒤에는 링크로 넘어가지 않게 막는다
  const touch = useRef<{ x: number; y: number; moved: boolean } | null>(null);
  const onTouchStart = (e: React.TouchEvent) => { const t = e.touches[0]; touch.current = { x: t.clientX, y: t.clientY, moved: false }; };
  const onTouchEnd = (e: React.TouchEvent) => {
    const s0 = touch.current; if (!s0) return;
    const t = e.changedTouches[0], dx = t.clientX - s0.x, dy = t.clientY - s0.y;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.2) { s0.moved = true; go(i + (dx < 0 ? 1 : -1)); }
  };
  const onClick = (e: React.MouseEvent) => { if (touch.current?.moved) { e.preventDefault(); touch.current = null; } };
  const w = works[i];
  const btn = "grid h-9 w-9 place-items-center rounded-full border border-white/15 text-white/80 transition-colors hover:border-white/40 hover:text-white";
  return (
    <div onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)} onFocus={() => setHover(true)} onBlur={() => setHover(false)}>
      <a href={w.href} {...(w.href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})} aria-label={`${w.full} 보기`} onTouchStart={onTouchStart} onTouchEnd={onTouchEnd} onClick={onClick} className="group relative block touch-pan-y pb-[6%] pr-[9%]">
        {/* 모니터 */}
        <span className="block rounded-[14px] border border-white/10 bg-[#161a23] p-[1.6%] shadow-[0_30px_70px_-20px_rgba(0,0,0,.7)]">
          <span className="relative block aspect-[16/10] overflow-hidden rounded-[6px] bg-[#0f131b]">
            {works.map((x, k) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={x.pc} src={x.pc} alt={k === i ? `${x.full} PC 첫 화면` : ""} loading={k ? "lazy" : "eager"} className={`absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-700 motion-reduce:transition-none ${k === i ? "opacity-100" : "opacity-0"}`} />
            ))}
          </span>
        </span>
        <span aria-hidden className="mx-auto block h-[18px] w-[16%] bg-[linear-gradient(#1b2030,#12151d)] [clip-path:polygon(18%_0,82%_0,100%_100%,0_100%)]" />
        <span aria-hidden className="mx-auto block h-[5px] w-[30%] rounded-full bg-[#1b2030]" />
        {/* 휴대폰: 모니터 오른쪽 아래에 겹친다 */}
        <span className="absolute bottom-0 right-0 block w-[24%] rounded-[18px] border border-white/15 bg-[#0b0d12] p-[1.1%] shadow-[0_24px_50px_-10px_rgba(0,0,0,.8)]">
          <span className="relative block aspect-[520/1125] overflow-hidden rounded-[13px] bg-[#0f131b]">
            {works.map((x, k) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={x.m} src={x.m} alt={k === i ? `${x.full} 모바일 첫 화면` : ""} loading={k ? "lazy" : "eager"} className={`absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-700 motion-reduce:transition-none ${k === i ? "opacity-100" : "opacity-0"}`} />
            ))}
          </span>
        </span>
        <span aria-hidden className="absolute right-[13%] top-[4%] grid h-10 w-10 place-items-center rounded-full bg-white text-[#0b0d12] opacity-0 shadow-[0_6px_18px_rgba(0,0,0,.35)] transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
          <ArrowUpRight size={18} />
        </span>
      </a>
      {/* 고르기: 이전, 사례 이름, 다음, 멈춤 */}
      <div className="mt-5 flex items-center gap-2">
        <button type="button" onClick={() => go(i - 1)} aria-label="이전 사례" className={btn}><ChevronLeft size={18} /></button>
        <div role="tablist" aria-label="제작 사례" className="flex min-w-0 flex-1 justify-center gap-1">
          {works.map((x, k) => (
            <button key={x.name} type="button" role="tab" aria-selected={k === i} onClick={() => go(k)} className={`relative whitespace-nowrap rounded-full px-2.5 py-1.5 text-[13px] font-bold transition-colors md:px-3 md:text-[14px] ${k === i ? "bg-white text-[#0b0d12]" : "text-white/60 hover:text-white"}`}>
              {x.name}
            </button>
          ))}
        </div>
        <button type="button" onClick={() => go(i + 1)} aria-label="다음 사례" className={btn}><ChevronRight size={18} /></button>
        <button type="button" onClick={() => setPlay((v) => !v)} aria-label={play ? "자동 넘김 멈춤" : "자동 넘김 다시 시작"} className={btn}>
          {play ? <Pause size={15} /> : <Play size={15} />}
        </button>
      </div>
    </div>
  );
}
