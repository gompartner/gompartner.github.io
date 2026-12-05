// 고객 화면(my)을 예시 자료로 띄워 찍는다. 실제 화면 파일을 그대로 쓰고 /my/api 응답만 예시로 바꾼다(서버 자료를 건드리지 않는다)
import { createRequire } from "module";
const require = createRequire(process.cwd()+"/package.json");
const { chromium } = require("playwright-core");
const OUT = process.argv[2] || "public/company/img";   // node scripts/company-portal-shot.mjs
const at = (d, h, m) => new Date(`2026-12-0${d}T${String(h).padStart(2,"0")}:${String(m).padStart(2,"0")}:00+09:00`).toISOString();
const cells = Array.from({ length: 31 }, (_, i) => (i < 4 ? "ok" : i === 4 ? "today" : ""));
const me = { name: "곰파트너치과의원", site: "https://example.com", email: "office@example.com", owner: false,
  snap: { promo: null, plan: { cycle: "day", label: "매일 점검" },
    // 12-05 사이트 상태(곰파트너-관리 portal.mjs siteStatus 가 만드는 모양 그대로)
    status: { site: "https://example.com", now: { state: "ok", text: "정상 운영 중" },
      tiles: [{ k: "down", name: "이번 달 장애 시간", value: 0, unit: "분", tone: "ok" }, { k: "done", name: "이번 달 요청 처리", value: 2, unit: "건", tone: "" }, { k: "load", name: "첫 화면 로딩 시간", value: 1.8, unit: "초", tone: "ok" }, { k: "backup", name: "이번 달 백업", value: 4, unit: "회", tone: "ok" }],
      expiry: [{ name: "SSL 인증서", date: "2026-12-28", days: 23, tone: "warn" }, { name: "도메인", date: "2027-03-14", days: 99, tone: "ok" }, { name: "호스팅", date: "2027-08-01", days: 239, tone: "ok" }] },
    care: { label: "이번 달 관리", title: "오늘까지 4일 모두 이상 없습니다", cells, from: "12/1", to: "12/31" },
    requests: [
      { rid: "5", title: "의료진 소개 사진 교체", sub: "접수", source: "mail", status: "work", date: "2026-12-05" },
      { rid: "4", title: "연말 휴진 안내 팝업 등록", sub: "포함 작업, 진행 중", source: "portal", status: "work", date: "2026-12-04" },
      { rid: "3", title: "진료 시간 안내 문구 수정", sub: "12월 3일 처리", source: "kakao", status: "done", date: "2026-12-03" },
      { rid: "2", title: "오시는 길 지도 주소 변경", sub: "12월 1일 처리", source: "tel", status: "done", date: "2026-12-01" },
    ],
    reports: [{ ym: "2026-11", title: "11월 점검 보고서", sub: "장애 시간 0분, 패치 3개" }, { ym: "2026-10", title: "10월 점검 보고서", sub: "장애 시간 0분, 패치 2개" }] },
  messages: [
    { id: 1, who: "c", text: "연말 휴진 안내를 첫 화면 팝업으로 등록해 주세요.", files: [], quote: null, at: at(4, 10, 12), read_at: at(4, 10, 20), rid: null },
    { id: 2, who: "g", text: "문구 확인했습니다. 오늘 오후에 등록하고 회신드리겠습니다.", files: [], quote: null, at: at(4, 10, 21), read_at: at(4, 10, 30), rid: null },
    { id: 3, who: "c", text: "의료진 사진도 메일로 보냈습니다.", files: [], quote: null, at: at(5, 9, 40), read_at: at(5, 9, 50), rid: null },
    { id: 4, who: "g", text: "접수했습니다. 요청 내역에 등록했습니다.", files: [], quote: null, at: at(5, 9, 52), read_at: at(5, 9, 55), rid: null },
  ] };
const b = await chromium.launch({ channel:"chrome", headless:true });
for (const [f,w,h,s] of [["portal.jpg",1440,900,1],["portal-m.jpg",390,844,2]]) {
  const ctx = await b.newContext({ viewport:{width:w,height:h}, deviceScaleFactor:s });
  const p = await ctx.newPage();
  p.on("pageerror", e=>console.log("ERR",e.message));
  await p.route("**/my/api/**", (r) => { const u = new URL(r.request().url()).pathname; r.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify(u.endsWith("/config") ? { google: "", dev: false } : u.endsWith("/me") ? me : {}) }); });
  await p.goto("http://127.0.0.1:8095/my/", { waitUntil:"networkidle" });
  await p.waitForTimeout(1500);
  await p.screenshot({ path: `${OUT}/${f}`, type:"jpeg", quality: 86 });
  await ctx.close();
}
await b.close();
