"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { ArrowRight, X } from "lucide-react";

// 12-02 머리글 위 이벤트 띠. 원페이지 무료 제작 1곳(채널 추가와 후기 세 곳 조건)을 알리고 이벤트 게시판으로 보낸다(사용자 "조건 달린 무료나 할인").
// 참고: 아임웹, 카페24, 크몽 상단 띠(한 줄 문구, 강조 숫자, 받기 버튼, 닫기). 12-02 사용자 "띠 자체를 이벤트 컨셉에 맞춰서, 메인 색상 말고": 쿠폰 그림과 같은 카카오 노랑 바탕에 색종이 점, 검은 EVENT 꼬리표, 검은 버튼에 노란 화살표, 아래 검은 선. 다크 화면 색 바꿈을 받지 않게 keep-light.
// 움직임(사용자 "메인 컨셉이 인터랙션인데 마퀴 같은 이상한 거 말고, 선물 띠 만들듯"):
//  - 처음 뜰 때 띠가 위에서 내려오며 살짝 튄다
//  - 왼쪽 선물 상자(이벤트 쿠폰 그림과 같은 선물 이모지 그림, 흰 바탕 없음)가 몇 초마다 들썩이며 흔들리고 0원 쿠폰이 쏙 올라왔다 들어간다. 띠에 손을 올리면 쿠폰이 나와 있다
//  - 버튼 위로 빛이 한 번씩 지나간다
//  - 움직임 줄이기 설정이면 모두 멈춘다
// 닫으면 7일 동안 다시 안 보인다(이 브라우저에만). 1곳이 차면 ON을 false로 바꾸고 data/classic/notices.ts 의 이벤트 끝 날짜를 그날로 고친다.
// 12-04 대표 "노란 띠 제거": 띠를 내렸다(이벤트는 공지 게시판에 그대로)
const ON = false;
const EVENT_URL = "/notice?c=event";
const KEY = "gp-promo-1202-closed";
const WEEK = 7 * 24 * 60 * 60 * 1000;

const CSS = `
.gpb{animation:gpb-in .7s cubic-bezier(.2,1.4,.4,1) both;color:#15171c;background-color:#FEE500;background-image:radial-gradient(circle,rgba(255,255,255,.55) 1.4px,transparent 1.6px),radial-gradient(circle,rgba(232,49,47,.35) 1.2px,transparent 1.4px);background-size:46px 46px,62px 62px;background-position:8px 10px,30px 28px;border-bottom:3px solid #15171c}
.gpb-tag{align-items:center;height:22px;padding:0 9px;border-radius:6px;background:#15171c;color:#FEE500;font:900 11px/1 system-ui,sans-serif;letter-spacing:.12em}
.gpb-txt b{font-weight:900;background:linear-gradient(transparent 58%,rgba(255,255,255,.75) 58%)}
.gpb-cta{display:inline-flex;align-items:center;gap:6px;height:32px;padding:0 6px 0 14px;border-radius:999px;background:#15171c;color:#fff;font-size:13px;font-weight:800}
.gpb-cta i{display:inline-flex;align-items:center;justify-content:center;width:21px;height:21px;border-radius:50%;background:#FEE500;color:#15171c;font-style:normal;font-weight:900;font-size:12px;transition:transform .2s}
.gpb:hover .gpb-cta i{transform:translateX(2px)}
@media (min-width:640px){.gpb-cta{font-size:14px;height:34px}}
.gpb-x{color:#15171c}.gpb-x:hover{background:rgba(0,0,0,.08)}
@keyframes gpb-in{from{transform:translateY(-100%);opacity:0}to{transform:none;opacity:1}}
.gpb-gift{position:relative;display:block;width:34px;height:34px;flex:none}
.gpb-gift img{position:relative;z-index:2;display:block;width:34px;height:34px;transform-origin:50% 90%;animation:gpb-wig 4.2s ease-in-out infinite}
.gpb-gift .tkt{position:absolute;z-index:3;left:50%;top:2px;width:26px;margin-left:-13px;padding:1px 0;border-radius:4px;background:#fff;border:1.5px solid #15171c;font:900 9px/11px system-ui,sans-serif;color:#e8312f;text-align:center;opacity:0;animation:gpb-tkt 4.2s cubic-bezier(.3,1.5,.5,1) infinite}
.gpb-gift .spk{position:absolute;z-index:3;font:700 10px/1 system-ui,sans-serif;opacity:0;animation:gpb-spk 4.2s ease-out infinite}
.gpb-gift .spk.a{left:-6px;top:-2px;color:#FFC400}.gpb-gift .spk.b{right:-6px;top:-4px;color:#e8312f;animation-delay:.12s}.gpb-gift .spk.c{right:-8px;top:12px;color:#FFC400;font-size:7px;animation-delay:.24s}
@keyframes gpb-wig{0%,50%,100%{transform:none}54%{transform:scale(1.08,.9)}58%{transform:translateY(-3px) rotate(-10deg)}62%{transform:translateY(-3px) rotate(9deg)}66%{transform:translateY(-1px) rotate(-5deg)}70%{transform:none}}
@keyframes gpb-tkt{0%,58%,92%,100%{transform:translateY(6px) scale(.6);opacity:0}66%{opacity:1}70%,84%{transform:translate(16px,-7px) rotate(14deg) scale(.95);opacity:1}}
@keyframes gpb-spk{0%,62%{opacity:0;transform:scale(.2)}70%{opacity:1;transform:scale(1.2)}84%,100%{opacity:0;transform:scale(.4) translateY(-4px)}}
.gpb:hover .gpb-gift .tkt{animation:none;transform:translate(16px,-7px) rotate(14deg) scale(.95);opacity:1;transition:transform .35s cubic-bezier(.3,1.5,.5,1),opacity .2s}
.gpb-cta{position:relative;overflow:hidden}
.gpb-cta:after{content:"";position:absolute;top:0;bottom:0;left:-60%;width:40%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.55),transparent);transform:skewX(-20deg);animation:gpb-shine 4.2s ease-in-out infinite}
@keyframes gpb-shine{0%,70%{left:-60%}88%,100%{left:130%}}
html[data-gp-promo=off] .gpb{display:none}
.gpb.idle *,.gpb.idle *:after{animation-play-state:paused!important}
@media (prefers-reduced-motion:reduce){.gpb,.gpb-gift *,.gpb-cta:after{animation:none!important}.gpb-gift .tkt,.gpb-gift .spk{display:none}}
`;

// 12-02 최적화: 띠를 서버에서 처음부터 그려 두고(나중에 끼어들어 본문이 밀리던 문제, 휴대폰 CLS 0.063), 7일 안에 닫은 사람은 그리기 전 스크립트가 html에 표시를 달아 CSS로 숨긴다.
// 띠가 화면 밖으로 스크롤되면 움직임을 멈춘다.
const HIDE_SCRIPT = `try{if(Date.now()-(+localStorage.getItem("${KEY}")||0)<${WEEK})document.documentElement.dataset.gpPromo="off"}catch(e){}`;

export function PromoBar() {
  const pathname = usePathname();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([e]) => el.classList.toggle("idle", !e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // 12-03 영문 페이지(/en)에는 한국어 이벤트 띠를 띄우지 않는다
  if (!ON || pathname === "/en") return null;

  const close = () => {
    document.documentElement.dataset.gpPromo = "off";
    try {
      localStorage.setItem(KEY, String(Date.now()));
    } catch {}
  };

  return (
    <div ref={ref} className="gpb keep-light relative">
      <style>{CSS}</style>
      <script dangerouslySetInnerHTML={{ __html: HIDE_SCRIPT }} />
      <a href={EVENT_URL} className="gpb-row mx-auto flex min-h-[52px] max-w-[1200px] items-center justify-center gap-2.5 py-2 pl-3 pr-12 text-[14px] sm:gap-4 sm:text-[15px]">
        {/* 이벤트 쿠폰 그림 속 선물 이모지와 같은 상자(public/notice/gift-emoji.png). 흔들리다가 0원 쿠폰이 튀어나온다 */}
        <span className="gpb-gift" aria-hidden>
          <span className="tkt">0원</span>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/notice/gift-emoji.png" alt="" width={34} height={34} decoding="async" />
          <span className="spk a">✦</span>
          <span className="spk b">✦</span>
          <span className="spk c">●</span>
        </span>
        <span className="gpb-tag hidden shrink-0 sm:inline-flex">EVENT</span>
        <span className="gpb-txt min-w-0 font-semibold leading-snug">
          <span className="hidden sm:inline">
            채널 추가하고 후기 남기면 <b className="font-[900]">원페이지 홈페이지 무료 제작</b> (1곳)
          </span>
          <span className="sm:hidden">
            후기 쓰면 <b className="font-[900]">원페이지 무료 제작</b>
          </span>
        </span>
        <span className="gpb-cta shrink-0">
          이벤트 보기
          <i aria-hidden>
            <ArrowRight size={13} strokeWidth={3} />
          </i>
        </span>
      </a>
      <button
        type="button"
        onClick={close}
        aria-label="이벤트 안내 닫기"
        className="gpb-x absolute right-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full"
      >
        <X size={18} aria-hidden />
      </button>
    </div>
  );
}
