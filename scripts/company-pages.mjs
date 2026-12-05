// 회사 소개 홈페이지(gompartner.co.kr/company) 다섯 페이지를 만든다: node scripts/company-pages.mjs
// 12-05 대표 "99만 원어치로 만들어야지, 가격에 비해 퀄리티가": 작업 사례의 소개 홈페이지(5페이지, 6일, 99만 원부터) 견본인데 한 장짜리 글 위주 화면이었다.
// 먼저 본 것: 크몽 홈페이지 제작 1위 업체(후기 1,072건, 79만~139만 원)가 납품한 회사 사이트 셋(firstgate.kr, mgkindustry.com, jnllogis.com).
//   공통: 첫 화면을 꽉 채운 큰 그림과 큰 제목, 메뉴 다섯 개 안팎과 하위 페이지, 숫자와 아이콘 칸, 큰 사진 구간.
// 그래서 메인, 회사 소개, 서비스, 작업 사례, 문의 다섯 페이지로 나누고 첫 화면에 실제 작업 화면을 기기에 담아 크게 둔다. 지어낸 사진과 가상 고객사는 쓰지 않는다.
// 문구는 12-03 대표가 통과시킨 짜임(자이닉스 짜임)의 문장을 그대로 옮겼다. "이어받아"는 쓰지 않는다(12-03 대표 재정비).
// 구성과 기간, 시작 금액은 data/classic/pricing.ts 와 같게 맞춘다. 고치면 이 파일을 다시 돌린다.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const OUT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "public", "company");
const V = "1205c";
const SITE = "https://gompartner.co.kr";
const TEL = "0507-1398-4044", MAIL = "contact@gompartner.co.kr", BIZ = "725-40-01614";
const ASK = `${SITE}/contact?utm_source=company`;
const KAKAO = "https://pf.kakao.com/_JxntWX/chat";

const MENU = [["about.html", "회사 소개"], ["service.html", "서비스"], ["works.html", "작업 사례"], ["contact.html", "문의"]];
const PLANS = [
  ["소개 홈페이지", "5페이지", "6일", "2회", "990,000원부터"],
  ["문의와 예약 홈페이지", "10페이지", "9일", "3회", "1,990,000원부터"],
  ["맞춤 기능 홈페이지", "10페이지", "12일", "4회", "3,900,000원부터"],
];
const WORKS = [
  ["수묵화 홈페이지", "매장 홈페이지", "/k-sumuk/", "/images/works/sumuk2-pc.jpg", "상호를 입력하면 현판에 붓글씨로 표시됩니다"],
  ["랜딩페이지", "랜딩페이지", "/trend", "/images/works/landing-pc.jpg", "화면 전체에 모션을 적용한 랜딩페이지"],
  ["거래장부", "업무 시스템", "https://jangbu.gompartner.co.kr/", "/images/works/jangbu-pc.jpg", "거래명세서를 링크로 발송하고 수령 확인을 받습니다"],
  ["사이트 지킴이", "운영 도구", "https://jikimi.gompartner.co.kr/", "/images/works/jikimi-pc.jpg", "사이트 장애와 인증서 만료를 사전에 알립니다"],
];
const LECS = ["gnu-02", "wp-03", "ai-02", "gnu-07", "wp-06", "ai-08", "gnu-09", "wp-10"];
const BUILD = ["업종별 구성: 병원, 식당, 학원, 법률, 부동산 등", "휴대폰과 PC 화면 동시 제작", "직접 고치는 관리자 화면", "검색 등록과 지도 연결", "오픈 뒤 1개월 무상 수정"];
// 12-05 대표 "인수 점검 보고서 말고 이제 관리 도구 제공하잖아": 유지보수 칸의 그림과 첫 줄을 고객 화면(my.gompartner.co.kr)으로 바꿨다.
// 그림은 실제 고객 화면 파일에 예시 자료를 넣어 찍은 것(scripts/company-portal-shot.mjs, 관리 도구가 켜져 있어야 한다). 상호는 예시용 곰파트너치과의원
const CARE = ["수정 요청과 처리 현황을 확인하는 고객 화면", "서버, 도메인, 인증서 관리", "정기 백업과 장애 복구", "문구와 화면 수정", "월간 점검 보고서"];
const LEC = ["그누보드, 워드프레스, AI로 만든 사이트 과정", "편마다 3분 이상, 단계별 진도 기록", "편마다 점검표와 자료 PDF", "퀴즈 3문으로 이해 확인", "과정을 마치면 수료 표시"];

const ic = {
  build: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4M7 9h6M7 12.5h10"/></svg>',
  run: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="6" rx="1.5"/><rect x="3" y="14" width="18" height="6" rx="1.5"/><path d="M7 7h.01M7 17h.01M11 7h6M11 17h6"/></svg>',
  care: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l8 3v6c0 4.5-3.2 8-8 9-4.800-1-8-4.500-8-9V6l8-3z"/><path d="M8.500 12l2.500 2.500 4.500-5"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17L17 7M9 7h8v8"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.500l4.500 4.500L19 7.500"/></svg>',
  phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.800" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h4l2 5-2.500 1.500a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z"/></svg>',
  mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.800" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>',
  chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.800" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.500a8.500 8.500 0 01-12.700 7.400L3 20l1.200-4.800A8.500 8.500 0 1121 11.500z"/></svg>',
};
const list = (rows) => `<ul class="ck">${rows.map((t) => `<li>${ic.check}<span>${t}</span></li>`).join("")}</ul>`;
const browser = (src, alt, host) => `<span class="bw"><i><b></b><b></b><b></b><em>${host}</em></i><img src="${src}" alt="${alt}" loading="lazy"></span>`;

const css = `
:root{--ink:#0e1116;--sub:#5b6472;--line:#e7e9ee;--soft:#f5f6f8;--blue:#256ef4;--dark:#0b0d12}
*{box-sizing:border-box}html{scroll-behavior:smooth}
body{margin:0;background:#fff;color:var(--ink);font-family:Pretendard,-apple-system,"Apple SD Gothic Neo",sans-serif;word-break:keep-all;-webkit-font-smoothing:antialiased;line-height:1.5}
a{color:inherit;text-decoration:none}img{display:block;max-width:100%}h1,h2,h3,p,ul,ol,dl,dd,figure{margin:0;padding:0}ul,ol{list-style:none}
.wrap{max-width:1240px;margin:0 auto;padding:0 32px}
.hd{position:fixed;inset:0 0 auto;z-index:20;transition:background .25s,box-shadow .25s,color .25s;color:#fff}
.hd .wrap{display:flex;align-items:center;height:76px;gap:40px}
.hd .logo{font-weight:800;font-size:22px;letter-spacing:-.04em;margin-right:auto}
.gnb{display:flex;gap:6px;font-size:16px;font-weight:700}
.gnb a{position:relative;padding:10px 16px;border-radius:99px;opacity:.86}.gnb a:hover,.gnb a.on{opacity:1}
.gnb a.on::after{content:"";position:absolute;left:16px;right:16px;bottom:4px;height:2px;border-radius:2px;background:currentColor}
.hd .cta{display:inline-flex;align-items:center;height:44px;padding:0 20px;border-radius:99px;background:#fff;color:var(--ink);font-weight:800;font-size:15px}
.hd.solid{background:rgba(255,255,255,.96);color:var(--ink);box-shadow:0 1px 0 var(--line);backdrop-filter:blur(8px)}
.hd.solid .cta{background:var(--ink);color:#fff}
.burger{display:none;width:44px;height:44px;border:0;background:none;color:inherit;padding:10px;cursor:pointer}
.burger i{display:block;height:2px;background:currentColor;border-radius:2px;margin:5px 0;transition:transform .2s,opacity .2s}
.hero{position:relative;overflow:hidden;background:var(--dark);color:#fff;min-height:760px;display:flex;align-items:center}
.hero::before{content:"";position:absolute;inset:0;background:radial-gradient(60% 70% at 78% 38%,#1b3a8a 0%,rgba(27,58,138,.25) 45%,transparent 70%),linear-gradient(rgba(122,167,255,.06) 1px,transparent 1px) 0 0/56px 56px,linear-gradient(90deg,rgba(122,167,255,.06) 1px,transparent 1px) 0 0/56px 56px}
.hero .wrap{position:relative;display:grid;grid-template-columns:1fr 1.08fr;gap:36px;align-items:center;width:100%;padding-top:96px;padding-bottom:64px}
.eb{font-size:14px;font-weight:800;letter-spacing:.2em;color:#9db9ff}
.hero h1{margin-top:20px;font-size:62px;line-height:1.16;letter-spacing:-.05em;font-weight:800}
.hero p{margin-top:22px;font-size:19px;line-height:1.75;color:#cfd5df;max-width:500px}
.btns{margin-top:36px;display:flex;flex-wrap:wrap;gap:10px}
.btn{display:inline-flex;align-items:center;gap:8px;height:58px;padding:0 28px;border-radius:14px;font-size:17px;font-weight:800;transition:transform .15s,background .2s}
.btn{white-space:nowrap}.btn svg{width:18px;height:18px}.btn:hover{transform:translateY(-2px)}
.btn.w{background:#fff;color:var(--ink)}.btn.k{background:var(--ink);color:#fff}.btn.o{box-shadow:inset 0 0 0 1.500px rgba(255,255,255,.4);color:#fff}.btn.l{box-shadow:inset 0 0 0 1.500px #cfd4dc}
.stage{position:relative;aspect-ratio:1/.74}
.stage .d{position:absolute;border-radius:12px;overflow:hidden;background:#151922;box-shadow:0 0 0 1px rgba(255,255,255,.14),0 40px 80px -24px rgba(0,0,0,.75)}
.stage .d img{width:100%;height:100%;object-fit:cover;object-position:top}
.stage .d i{display:flex;gap:5px;align-items:center;height:26px;padding:0 10px;background:#1a1f2b}.stage .d i b{width:8px;height:8px;border-radius:50%;background:rgba(255,255,255,.22)}
.stage .d i+img{height:calc(100% - 26px)}
.stage .d1{left:6%;top:0;width:88%;height:74%;animation:up .9s .1s both cubic-bezier(.2,.8,.2,1)}
.stage .d2{left:0;bottom:0;width:46%;height:42%;animation:up .9s .3s both cubic-bezier(.2,.8,.2,1)}
.stage .d3{right:2%;bottom:2%;width:19%;aspect-ratio:9/19;border-radius:20px;padding:5px;background:#0b0d12;animation:up .9s .45s both cubic-bezier(.2,.8,.2,1)}
.stage .d3 img{border-radius:15px}
@keyframes up{from{opacity:0;transform:translateY(40px)}to{opacity:1;transform:none}}
.nums{position:relative;z-index:2;margin-top:-56px}
.nums ul{display:grid;grid-template-columns:repeat(3,1fr);background:#fff;border-radius:22px;box-shadow:0 24px 60px -20px rgba(14,17,22,.25),0 0 0 1px var(--line)}
.nums li{padding:34px 36px;border-left:1px solid var(--line)}.nums li:first-child{border-left:0}
.nums b{display:block;font-size:46px;font-weight:800;letter-spacing:-.04em;line-height:1.1;font-variant-numeric:tabular-nums}.nums b small{font-size:24px;margin-left:2px}
.nums span{display:block;margin-top:6px;color:var(--sub);font-size:16px;font-weight:600}
section{padding:120px 0}
.kick{font-size:14px;font-weight:800;letter-spacing:.18em;color:var(--blue)}
h2{margin-top:14px;font-size:44px;line-height:1.24;letter-spacing:-.045em;font-weight:800}
.lead{margin-top:20px;font-size:19px;line-height:1.8;color:var(--sub);max-width:720px}
.tri{margin-top:56px;display:grid;grid-template-columns:repeat(3,1fr);gap:18px}
.tri li{border-radius:22px;padding:36px 32px 38px;background:var(--soft);transition:transform .2s,box-shadow .2s}
.tri li:hover{transform:translateY(-6px);box-shadow:0 24px 50px -24px rgba(14,17,22,.3)}
.tri .i{width:56px;height:56px;border-radius:16px;display:grid;place-items:center;background:var(--ink);color:#fff}.tri .i svg{width:28px;height:28px}
.tri em{display:block;margin-top:26px;font-style:normal;font-size:13px;font-weight:800;letter-spacing:.16em;color:var(--blue)}
.tri b{display:block;margin-top:6px;font-size:26px;letter-spacing:-.03em}
.tri p{margin-top:10px;color:var(--sub);font-size:16.500px;line-height:1.7}
.tri li.dk{background:var(--ink);color:#fff}.tri li.dk p{color:#b9c0cc}.tri li.dk .i{background:#fff;color:var(--ink)}.tri li.dk em{color:#9db9ff}
.soft{background:var(--soft)}
.duo{display:grid;grid-template-columns:1.1fr 1fr;gap:72px;align-items:center}.duo+.duo{margin-top:120px}.duo.rev .pic{order:2}.duo.rev .ph{right:auto;left:-4%}
.pic{position:relative}
.bw{display:block;border-radius:14px;overflow:hidden;background:#151922;box-shadow:0 30px 70px -28px rgba(14,17,22,.45),0 0 0 1px rgba(14,17,22,.08)}
.bw i{display:flex;gap:6px;align-items:center;height:32px;padding:0 12px;background:#1a1f2b}.bw i b{width:9px;height:9px;border-radius:50%;background:rgba(255,255,255,.22)}.bw i em{margin-left:8px;font-style:normal;font-size:12px;color:#8a94a6}
.bw img{width:100%;aspect-ratio:16/10;object-fit:cover;object-position:top}
.ph{position:absolute;right:-4%;bottom:-8%;width:24%;border-radius:20px;padding:5px;background:#0b0d12;box-shadow:0 24px 50px -12px rgba(14,17,22,.5)}.ph img{border-radius:15px;aspect-ratio:9/19;object-fit:cover;object-position:top;width:100%}
.paper{display:block;border-radius:14px;overflow:hidden;background:#fff;box-shadow:0 30px 70px -28px rgba(14,17,22,.4),0 0 0 1px var(--line);padding:18px}.paper img{width:100%;border-radius:6px}
.tag{font-size:14px;font-weight:800;color:var(--blue)}
h3{margin-top:10px;font-size:34px;line-height:1.3;letter-spacing:-.04em;font-weight:800}
.duo p{margin-top:14px;color:var(--sub);font-size:17.500px;line-height:1.75}
.ck{margin-top:26px;display:grid;gap:13px}.ck li{display:flex;gap:12px;align-items:flex-start;font-size:17px;font-weight:600}
.ck svg{flex:none;width:22px;height:22px;padding:4px;border-radius:50%;background:var(--ink);color:#fff;margin-top:2px}
.more{margin-top:30px;display:inline-flex;align-items:center;gap:6px;font-weight:800;font-size:16px;border-bottom:2px solid var(--ink);padding-bottom:3px}.more svg{width:16px;height:16px}
.wk{margin-top:52px;display:grid;grid-template-columns:repeat(3,1fr);gap:20px}.wk.two{grid-template-columns:repeat(2,1fr);gap:28px}
.wk a{display:block;border-radius:18px;overflow:hidden;background:#fff;box-shadow:0 0 0 1px var(--line);transition:transform .2s,box-shadow .2s}
.wk a:hover{transform:translateY(-6px);box-shadow:0 30px 60px -28px rgba(14,17,22,.35),0 0 0 1px var(--line)}
.wk .im{display:block;overflow:hidden;aspect-ratio:16/10;background:#151922}.wk img{width:100%;height:100%;object-fit:cover;object-position:top;transition:transform .5s}.wk a:hover img{transform:scale(1.04)}
.wk div{padding:20px 22px 24px;display:grid;grid-template-columns:1fr auto;gap:4px 12px;align-items:center}
.wk small{font-size:13.500px;font-weight:800;color:var(--blue)}.wk b{grid-column:1;font-size:21px;letter-spacing:-.03em}.wk p{grid-column:1;color:var(--sub);font-size:15.500px}
.wk svg{grid-row:1/4;grid-column:2;width:40px;height:40px;padding:11px;border-radius:50%;background:var(--soft);color:var(--ink)}
.row{display:flex;justify-content:space-between;align-items:flex-end;gap:20px;flex-wrap:wrap}
.lec{margin-top:44px;display:grid;grid-template-columns:repeat(4,1fr);gap:12px}.lec img{border-radius:12px;aspect-ratio:16/9;object-fit:cover;width:100%;box-shadow:0 0 0 1px var(--line)}
.band{background:var(--dark);color:#fff;position:relative;overflow:hidden}
.band::before{content:"";position:absolute;inset:0;background:radial-gradient(50% 120% at 85% 50%,rgba(37,110,244,.35),transparent 70%)}
.band .wrap{position:relative;display:flex;justify-content:space-between;align-items:center;gap:32px;flex-wrap:wrap}
.band h2{margin:0;font-size:40px}.band p{margin-top:12px;color:#c3cad6;font-size:18px}
.ph1{position:relative;background:var(--dark);color:#fff;padding:176px 0 76px;overflow:hidden}
.ph1::before{content:"";position:absolute;inset:0;background:radial-gradient(50% 90% at 82% 30%,rgba(37,110,244,.4),transparent 70%),linear-gradient(rgba(122,167,255,.06) 1px,transparent 1px) 0 0/56px 56px,linear-gradient(90deg,rgba(122,167,255,.06) 1px,transparent 1px) 0 0/56px 56px}
.ph1 .wrap{position:relative}.ph1 h1{margin-top:14px;font-size:56px;letter-spacing:-.05em;line-height:1.15}.ph1 p{margin-top:16px;color:#cfd5df;font-size:19px;max-width:640px;line-height:1.7}
.crumb{font-size:14px;font-weight:700;color:#9db9ff;letter-spacing:.04em}
.flow{margin-top:56px;display:grid;grid-template-columns:1fr auto 1fr auto 1fr;gap:14px;align-items:stretch}
.flow li{border-radius:20px;padding:32px 28px;background:#fff;box-shadow:0 0 0 1px var(--line)}.flow li.ar{background:none;box-shadow:none;padding:0;display:grid;place-items:center;color:#9aa1ad;font-weight:800;font-size:22px}
.flow em{font-style:normal;font-size:13px;font-weight:800;letter-spacing:.16em;color:var(--blue)}.flow b{display:block;margin-top:8px;font-size:24px}.flow p{margin-top:10px;color:var(--sub);font-size:16px;line-height:1.7}
.info{margin-top:44px;border-top:2px solid var(--ink)}.info div{display:grid;grid-template-columns:200px 1fr;padding:20px 4px;border-bottom:1px solid var(--line);font-size:17px}.info dt{color:var(--sub);font-weight:700}.info dd{font-weight:700}
.tbl{margin-top:44px;overflow-x:auto}.tbl table{width:100%;border-collapse:collapse;min-width:640px}
.tbl th{font-size:14px;color:var(--sub);font-weight:800;text-align:left;padding:14px 16px;border-bottom:2px solid var(--ink)}
.tbl td{padding:22px 16px;border-bottom:1px solid var(--line);font-size:17px;font-weight:600}.tbl td:first-child{font-weight:800;font-size:19px}.tbl td:last-child{font-weight:800}
.note{margin-top:14px;color:var(--sub);font-size:14.500px}
.cards{margin-top:52px;display:grid;grid-template-columns:repeat(3,1fr);gap:18px}
.cards a{display:block;border-radius:22px;padding:34px 30px;background:var(--soft);transition:transform .2s,background .2s,color .2s}.cards a:hover{transform:translateY(-6px);background:var(--ink);color:#fff}
.cards .i{width:52px;height:52px;border-radius:15px;display:grid;place-items:center;background:var(--ink);color:#fff}.cards a:hover .i{background:#fff;color:var(--ink)}.cards .i svg{width:26px;height:26px}
.cards small{display:block;margin-top:22px;font-size:14px;font-weight:800;color:var(--sub)}.cards a:hover small{color:#b9c0cc}.cards b{display:block;margin-top:4px;font-size:22px;letter-spacing:-.02em;word-break:break-all}
footer{background:#07090d;color:#8891a0;font-size:14px;padding:56px 0 44px}
footer .wrap{display:flex;justify-content:space-between;gap:32px;flex-wrap:wrap}footer b{display:block;color:#fff;font-size:20px;letter-spacing:-.03em;margin-bottom:12px}
footer nav{display:flex;gap:22px;font-weight:700;color:#c3cad6}footer p{line-height:1.8}
.rv{opacity:0;transform:translateY(28px);transition:opacity .7s cubic-bezier(.2,.8,.2,1),transform .7s cubic-bezier(.2,.8,.2,1)}.rv.in{opacity:1;transform:none}
@media(max-width:960px){
.wrap{padding:0 20px}.hd .wrap{height:64px;gap:8px}.gnb,.hd .cta{display:none}.burger{display:block}
.hd.open{background:#fff;color:var(--ink);bottom:0;overflow:auto}.hd.open .wrap{flex-wrap:wrap;height:auto;padding-top:10px;padding-bottom:32px}
.hd.open .gnb{display:grid;width:100%;order:3;font-size:24px;gap:0;margin-top:14px}.hd.open .gnb a{padding:18px 4px;border-bottom:1px solid var(--line);border-radius:0;opacity:1}.hd.open .gnb a.on::after{display:none}
.hd.open .cta{display:flex;order:4;width:100%;height:58px;justify-content:center;margin-top:24px;background:var(--ink);color:#fff;font-size:17px;border-radius:14px}
.hd.open .burger i:nth-child(1){transform:translateY(7px) rotate(45deg)}.hd.open .burger i:nth-child(2){opacity:0}.hd.open .burger i:nth-child(3){transform:translateY(-7px) rotate(-45deg)}
.hero{min-height:0}.hero .wrap{grid-template-columns:1fr;padding-top:104px;padding-bottom:84px;gap:44px}.hero h1{font-size:38px}.hero p{font-size:17px}
.btn{height:54px;font-size:16px;flex:1;justify-content:center;padding:0 18px}
.nums{margin-top:-44px}.nums ul{grid-template-columns:1fr}.nums li{border-left:0;border-top:1px solid var(--line);padding:22px 24px;display:flex;align-items:baseline;gap:14px}.nums li:first-child{border-top:0}.nums b{font-size:34px}.nums b small{font-size:18px}.nums span{margin:0;font-size:15px}
section{padding:76px 0}h2{font-size:30px}.lead{font-size:17px}
.tri,.wk,.wk.two,.cards{grid-template-columns:1fr}.tri{margin-top:36px}.tri li{padding:28px 24px}
.duo{grid-template-columns:1fr;gap:44px}.duo+.duo{margin-top:76px}.duo.rev .pic{order:0}.duo.rev .ph{left:auto;right:-4%}h3{font-size:26px}
.lec{grid-template-columns:repeat(2,1fr)}.band h2{font-size:28px}.band .btns{width:100%;flex-direction:column}.band .btn{flex:none}
.ph1{padding:128px 0 52px}.ph1 h1{font-size:36px}.ph1 p{font-size:17px}
.flow{grid-template-columns:1fr}.flow li.ar{transform:rotate(90deg);height:26px}
.info div{grid-template-columns:110px 1fr;font-size:16px}
}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}.rv{opacity:1;transform:none}html{scroll-behavior:auto}}
`;

const js = `
(function(){
  var hd=document.querySelector(".hd"),top=document.body.dataset.top==="1";
  function solid(){hd.classList.toggle("solid",!top||scrollY>40)}
  addEventListener("scroll",solid,{passive:true});solid();
  document.querySelector(".burger").addEventListener("click",function(){var o=hd.classList.toggle("open");this.setAttribute("aria-expanded",o);document.body.style.overflow=o?"hidden":""});
  var still=matchMedia("(prefers-reduced-motion: reduce)").matches;
  if(!("IntersectionObserver" in window)||still){document.querySelectorAll(".rv").forEach(function(e){e.classList.add("in")});return}
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;e.target.classList.add("in");io.unobserve(e.target);
    e.target.querySelectorAll("[data-n]").forEach(function(b){var to=+b.dataset.n,t0=performance.now();(function f(t){var p=Math.min(1,(t-t0)/900);b.firstChild.nodeValue=Math.round(to*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)})(t0)})})},{rootMargin:"0px 0px -8% 0px"});
  document.querySelectorAll(".rv").forEach(function(e,i){e.style.transitionDelay=(e.dataset.d||0)+"ms";io.observe(e)});
})();
`;

const page = ({ file, title, desc, top = false, body }) => `<!doctype html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title>
<meta name="description" content="${desc}">
<link rel="canonical" href="${SITE}/company${file === "index.html" ? "" : "/" + file}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">
<meta property="og:image" content="${SITE}/company/img/og.jpg?v=1204b">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="${SITE}/company/img/og.jpg?v=1204b">
<link rel="icon" href="/favicon.ico">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css">
<link rel="stylesheet" href="/company/style.css?v=${V}">
<!-- 이 파일은 scripts/company-pages.mjs 가 만든다. 직접 고치지 않는다 -->
</head>
<body data-top="${top ? 1 : 0}">
<header class="hd${top ? "" : " solid"}">
  <div class="wrap">
    <a class="logo" href="/company/">곰파트너</a>
    <nav class="gnb" aria-label="주 메뉴">${MENU.map(([h, n]) => `<a href="/company/${h}"${h === file ? ' class="on" aria-current="page"' : ""}>${n}</a>`).join("")}</nav>
    <a class="cta" href="${ASK}">견적 문의</a>
    <button class="burger" type="button" aria-label="메뉴" aria-expanded="false"><i></i><i></i><i></i></button>
  </div>
</header>
<main>
${body}
</main>
<footer>
  <div class="wrap">
    <div><b>곰파트너</b><p>상호 곰파트너 | 사업자등록번호 ${BIZ} | 서울특별시 관악구<br>전화 ${TEL} | 메일 ${MAIL}</p><p>Copyright 2026 곰파트너. All rights reserved.</p></div>
    <nav aria-label="바닥 메뉴">${MENU.map(([h, n]) => `<a href="/company/${h}">${n}</a>`).join("")}</nav>
  </div>
</footer>
<script src="/company/app.js?v=${V}" defer></script>
</body>
</html>
`;

const sub = (crumb, h1, p) => `<section class="ph1"><div class="wrap"><p class="crumb">곰파트너 / ${crumb}</p><h1>${h1}</h1><p>${p}</p></div></section>`;
const band = `<section class="band"><div class="wrap"><div class="rv"><h2>홈페이지 문의</h2><p>문의는 전화나 메일로 받습니다. 24시간 이내에 회신합니다.</p></div><p class="btns rv" data-d="120"><a class="btn w" href="${ASK}">견적 문의 ${ic.arrow}</a><a class="btn o" href="tel:${TEL}">${TEL}</a></p></div></section>`;
const tri = `<ul class="tri">
  <li class="rv"><span class="i">${ic.build}</span><em>BUILD</em><b>제작</b><p>업종에 맞는 구성으로 휴대폰과 PC 화면을 함께 만듭니다.</p></li>
  <li class="rv" data-d="100"><span class="i">${ic.run}</span><em>RUN</em><b>운영</b><p>서버, 도메인, 인증서를 맡아 사이트가 멈추지 않게 운영합니다.</p></li>
  <li class="rv dk" data-d="200"><span class="i">${ic.care}</span><em>CARE</em><b>관리</b><p>수정 요청과 점검 결과를 매달 보고서로 정리해 드립니다.</p></li>
</ul>`;
const workCards = (rows, two) => `<div class="wk${two ? " two" : ""}">${rows.map(([n, k, h, img, line], i) => `<a class="rv" data-d="${(i % 3) * 100}" href="${h}" target="_blank" rel="noopener"><span class="im"><img src="${img}" alt="${n} 화면" loading="lazy"></span><div><small>${k}</small><b>${n}</b><p>${line}</p>${ic.arrow}</div></a>`).join("")}</div>`;
const duoBuild = `<div class="duo"><div class="pic rv">${browser("/images/works/sumuk2-pc.jpg", "수묵화 홈페이지 첫 화면", "gompartner.co.kr/k-sumuk")}<span class="ph"><img src="/images/works/sumuk2-m.jpg" alt="" loading="lazy"></span></div>
  <div class="rv" data-d="120"><p class="tag">홈페이지 제작</p><h3>업종에 맞춘 홈페이지를<br>한 번에 제대로</h3><p>고객이 먼저 찾는 정보를 첫 화면에 둡니다.</p>${list(BUILD)}MORE</div></div>`;
const duoCare = `<div class="duo rev"><div class="pic rv">${browser(`/company/img/portal.jpg?v=${V}`, "곰파트너 고객 화면 예시", "my.gompartner.co.kr")}<span class="ph"><img src="/company/img/portal-m.jpg?v=${V}" alt="" loading="lazy"></span></div>
  <div class="rv" data-d="120"><p class="tag">유지보수</p><h3>다른 업체가 제작한 홈페이지도<br>인수해 관리</h3><p>수정 요청과 처리 현황을 고객 화면에서 확인할 수 있습니다.</p>${list(CARE)}MORE</div></div>`;
const more = `<a class="more" href="/company/service.html">서비스 보기 ${ic.arrow}</a>`;

const pages = [
  {
    file: "index.html", top: true,
    title: "곰파트너 | 홈페이지 제작과 유지보수",
    desc: "곰파트너는 회사와 매장의 홈페이지를 만들고 오픈 뒤 관리까지 맡습니다. 다른 업체가 제작한 홈페이지도 인수해 관리합니다.",
    body: `<section class="hero"><div class="wrap">
  <div><p class="eb">BUILD, RUN, CARE</p><h1>홈페이지를 만들고,<br>오픈 뒤에도<br>맡아서 관리합니다</h1><p>곰파트너는 작은 회사와 매장의 홈페이지를 만들고 운영합니다. 다른 업체가 제작한 홈페이지도 인수해 관리합니다.</p>
    <p class="btns"><a class="btn w" href="${ASK}">견적 문의 ${ic.arrow}</a><a class="btn o" href="/company/works.html">작업 사례</a></p></div>
  <div class="stage" aria-hidden="true">
    <span class="d d1"><i><b></b><b></b><b></b></i><img src="/images/works/sumuk2-pc.jpg" alt=""></span>
    <span class="d d2"><i><b></b><b></b><b></b></i><img src="/images/works/landing-pc.jpg" alt=""></span>
    <span class="d d3"><img src="/images/works/sumuk2-m.jpg" alt=""></span>
  </div>
</div></section>
<div class="nums"><div class="wrap"><ul class="rv">
  <li><b data-n="17">17<small>년</small></b><span>웹 구축과 운영 경력</span></li>
  <li><b data-n="6">6<small>일</small></b><span>소개 홈페이지 제작 기간</span></li>
  <li><b data-n="32">32<small>편</small></b><span>무료로 공개한 운영 강의</span></li>
</ul></div></div>
<section><div class="wrap"><p class="kick rv">ABOUT</p><h2 class="rv">홈페이지 한 곳을<br>끝까지 맡는 회사</h2><p class="lead rv">만드는 사람과 관리하는 사람이 같습니다. 오픈한 뒤 생기는 수정과 장애, 서버와 도메인까지 한 곳에서 처리합니다.</p>${tri}</div></section>
<section class="soft"><div class="wrap">${duoBuild.replace("MORE", more)}${duoCare.replace("MORE", more)}</div></section>
<section><div class="wrap"><div class="row"><div><p class="kick rv">WORK</p><h2 class="rv">작업 사례</h2></div><a class="more rv" href="/company/works.html">전체 보기 ${ic.arrow}</a></div>${workCards(WORKS.slice(0, 3))}</div></section>
${band}`,
  },
  {
    file: "about.html",
    title: "회사 소개 | 곰파트너",
    desc: "곰파트너는 만드는 사람과 관리하는 사람이 같은 홈페이지 제작 회사입니다. 제작과 운영, 관리가 한 팀 안에서 이어집니다.",
    body: `${sub("회사 소개", "홈페이지 한 곳을<br>끝까지 맡는 회사", "만드는 사람과 관리하는 사람이 같습니다. 운영하며 배운 것은 강의로 공개합니다.")}
<section><div class="wrap"><p class="kick rv">WHAT WE DO</p><h2 class="rv">Build, Run, Care</h2><p class="lead rv">오픈한 뒤 생기는 수정과 장애, 서버와 도메인까지 한 곳에서 처리합니다.</p>${tri}</div></section>
<section class="soft"><div class="wrap"><p class="kick rv">FLOW</p><h2 class="rv">만들고, 운영하고,<br>관리하는 한 흐름</h2><p class="lead rv">세 가지 일이 한 팀 안에서 이어집니다. 관리하며 나온 문제는 다음 제작에 반영합니다.</p>
<ol class="flow">
  <li class="rv"><em>BUILD</em><b>제작</b><p>상담에서 오픈까지. 업종별 구성과 관리자 화면을 함께 넘깁니다.</p></li><li class="ar" aria-hidden="true">&gt;</li>
  <li class="rv" data-d="100"><em>RUN</em><b>운영</b><p>서버, 백업, 인증서 만료를 미리 챙기고 장애는 바로 복구합니다.</p></li><li class="ar" aria-hidden="true">&gt;</li>
  <li class="rv" data-d="200"><em>CARE</em><b>관리</b><p>문구와 화면 수정, 월간 운영 리포트, 다음 개선 제안.</p></li>
</ol></div></section>
<section><div class="wrap"><p class="kick rv">COMPANY</p><h2 class="rv">회사 정보</h2>
<dl class="info rv"><div><dt>상호</dt><dd>곰파트너</dd></div><div><dt>사업자등록번호</dt><dd>${BIZ}</dd></div><div><dt>소재지</dt><dd>서울특별시 관악구</dd></div><div><dt>전화</dt><dd><a href="tel:${TEL}">${TEL}</a></dd></div><div><dt>메일</dt><dd><a href="mailto:${MAIL}">${MAIL}</a></dd></div></dl></div></section>
${band}`,
  },
  {
    file: "service.html",
    title: "서비스 | 곰파트너",
    desc: "홈페이지 제작과 유지보수, 무료 운영 강의를 소개합니다. 소개 홈페이지는 5페이지 6일, 990,000원부터입니다.",
    body: `${sub("서비스", "제작과 관리", "홈페이지를 만들고, 오픈 뒤에도 맡아서 관리합니다.")}
<section><div class="wrap">${duoBuild.replace("MORE", "")}
<div class="tbl rv"><table><thead><tr><th>상품</th><th>페이지 수</th><th>제작 기간</th><th>수정 횟수</th><th>금액</th></tr></thead><tbody>${PLANS.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div><p class="note rv">금액은 부가세 별도이며 범위를 확인한 뒤 견적서로 확정합니다.</p>
</div></section>
<section class="soft"><div class="wrap">${duoCare.replace("MORE", "")}</div></section>
<section><div class="wrap"><div class="row"><div><p class="kick rv">LECTURE</p><h2 class="rv">직접 운영하는 분을 위한<br>무료 운영 강의</h2><p class="lead rv">실제 질문을 연습 서버에서 그대로 재현해 풀어 드립니다.</p></div></div>
<div class="duo" style="margin-top:44px;align-items:start"><div class="rv">${list(LEC)}</div><div class="lec rv" data-d="120" style="margin-top:0;grid-template-columns:repeat(2,1fr)">${LECS.slice(0, 4).map((k) => `<img src="/company/img/lec-${k}.jpg" alt="운영 강의 화면" loading="lazy">`).join("")}</div></div>
<div class="lec rv">${LECS.slice(4).map((k) => `<img src="/company/img/lec-${k}.jpg" alt="운영 강의 화면" loading="lazy">`).join("")}</div></div></section>
${band}`,
  },
  {
    file: "works.html",
    title: "작업 사례 | 곰파트너",
    desc: "곰파트너가 자체 개발해 운영 중인 홈페이지와 업무 시스템입니다.",
    body: `${sub("작업 사례", "작업 사례", "자체 개발해 운영 중인 서비스입니다. 선택하면 해당 사이트로 이동합니다.")}
<section><div class="wrap">${workCards(WORKS, true).replace('class="wk two"', 'class="wk two" style="margin-top:0"')}</div></section>
${band}`,
  },
  {
    file: "contact.html",
    title: "문의 | 곰파트너",
    desc: "곰파트너 홈페이지 제작과 유지보수 문의. 전화와 메일, 카카오톡으로 받고 24시간 이내에 회신합니다.",
    body: `${sub("문의", "문의", "문의는 전화나 메일로 받습니다. 24시간 이내에 회신합니다.")}
<section><div class="wrap"><p class="kick rv">CONTACT</p><h2 class="rv">편한 방법으로 연락해 주세요</h2>
<div class="cards">
  <a class="rv" href="tel:${TEL}"><span class="i">${ic.phone}</span><small>전화</small><b>${TEL}</b></a>
  <a class="rv" data-d="100" href="mailto:${MAIL}"><span class="i">${ic.mail}</span><small>메일</small><b>${MAIL}</b></a>
  <a class="rv" data-d="200" href="${KAKAO}" target="_blank" rel="noopener"><span class="i">${ic.chat}</span><small>카카오톡</small><b>채팅 상담</b></a>
</div>
<p class="btns rv" style="margin-top:36px"><a class="btn k" href="${ASK}">견적 문의하기 ${ic.arrow}</a></p>
<dl class="info rv" style="margin-top:72px"><div><dt>상호</dt><dd>곰파트너</dd></div><div><dt>사업자등록번호</dt><dd>${BIZ}</dd></div><div><dt>소재지</dt><dd>서울특별시 관악구</dd></div></dl>
</div></section>`,
  },
];

fs.writeFileSync(path.join(OUT, "style.css"), css.trim() + "\n");
fs.writeFileSync(path.join(OUT, "app.js"), js.trim() + "\n");
for (const p of pages) fs.writeFileSync(path.join(OUT, p.file), page(p));
console.log("회사 소개", pages.map((p) => p.file).join(", "));
