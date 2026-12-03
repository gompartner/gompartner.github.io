// 12-03 영문 한 장(/en). 사용자 "지원서 열람해서 우리 사이트 볼 수도 있으니 영문 상단 푸터에 원페이지".
// 한국어 사이트에 이미 있는 사실만 옮긴다(작업 사례 data/classic/workCases.ts, 일하는 방식 data/classic/storyline.ts, 하자보수와 명의는 make, maintenance 페이지). 가격은 싣지 않는다.

export const enLead = "Gompartner is a web studio in Seoul. We build websites and business tools, keep them running after launch, and take over sites that other vendors left behind.";

export const enServices = [
  {
    en: "Build",
    title: "Websites and web apps",
    body: "Company websites, landing pages, booking and order systems, and 3D web pages. Korean and English screens.",
    href: "/make",
  },
  {
    en: "Run",
    title: "After launch",
    body: "Uptime checks, SSL and domain expiry alerts, and our own tools for invoices and delivery confirmation.",
    href: "https://jikimi.gompartner.co.kr/",
  },
  {
    en: "Care",
    title: "Maintenance and takeover",
    body: "From a single fix to taking over a site whose original vendor stopped answering. The takeover review is free.",
    href: "/maintenance",
  },
];

/** 작업 사례 여섯 개(그림은 한국어 /works 와 같은 실제 화면) */
export const enWorks = [
  { id: "site", kind: "Website", name: "Gompartner website", line: "Pick a type or situation and see the screens, price and schedule right away.", href: "/", host: "gompartner.co.kr", img: "/images/works/site-pc.jpg" },
  { id: "landing", kind: "Landing page", name: "Build, Run, Care landing", line: "Full-screen motion scenes layered with real working screens such as bookings and orders.", href: "/trend", host: "gompartner.co.kr/trend", img: "/images/works/landing-pc.jpg" },
  { id: "sumuk", kind: "Landing page", name: "Ink painting website", line: "Type a business name and a brush writes it on the gate sign, stroke by stroke.", href: "/k-sumuk/", host: "gompartner.co.kr/k-sumuk", img: "/images/works/sumuk2-pc.jpg" },
  { id: "jangbu", kind: "Business tool", name: "Jangbu invoices", line: "Send a statement as a link and get a receipt confirmed with fingerprint or Face ID.", href: "https://jangbu.gompartner.co.kr/", host: "jangbu.gompartner.co.kr", img: "/images/works/jangbu-pc.jpg" },
  { id: "jikimi", kind: "Monitoring", name: "Site Jikimi", line: "Checks a site every 10 minutes and warns before SSL certificates and domains expire.", href: "https://jikimi.gompartner.co.kr/", host: "jikimi.gompartner.co.kr", img: "/images/works/jikimi-pc.jpg" },
  { id: "3d", kind: "3D quote", name: "3D living room planner", line: "Customers place sofas and shelves in their own room size and see the price as they go.", href: "/3d/room/", host: "gompartner.co.kr/3d/room", img: "/images/works/room-pc.jpg?v=11272" },
];

export const enWays = [
  { title: "Accounts in your name", body: "Domain, hosting account, source code and data are registered and handed over in your name." },
  { title: "Industry notice check", body: "Items that a business must post by law, such as price lists for clinics or academies, are checked before we build." },
  { title: "QA report and handover", body: "You receive screen and accessibility check results, an account list and a how-to-edit document." },
  { title: "One month of free fixes", body: "Defects found within one month after launch are fixed at no cost." },
  { title: "Confidential by default", body: "We sign an NDA on request, never subcontract, and never show your project without your consent." },
];
