import type { CSSProperties } from "react";
import Link from "next/link";
import { ArrowUpRight, FileCheck2, Scale, ShieldCheck } from "lucide-react";
import { BoardClose, BoardShell } from "@/components/classic/board/ui";
import { promises, storyLead, ways, works } from "@/data/classic/storyline";
import { profile } from "@/data/classic/profile";
import { NEW_TAB, NewTabMark } from "@/components/classic/NewTab";

// 11-26 회사소개 한 판(사용자 "변천사와 서사 스토리도 녹일 거지", "우린 어떤 고민을 해서 결과를 만들었다", "이미지 대충 넣지 말고", "경력팔이 그만").
// 대표 경력, 수상, 연차는 쓰지 않는다. 회사가 하는 일과, 이 사이트와 상품을 어떤 고민으로 바꿔 왔는지를 쓴다.
// 구조 셋을 놓고 골랐다.
// (1) 날짜 연표에 작은 그림: 옛 연혁 모양. 기록으로만 읽히고 화면이 작아 무엇이 바뀌었는지 보이지 않는다.
// (2) 단계마다 판 하나를 아래로 쌓기: 그림은 크지만 카탈로그 판과 같은 모양이 되고, 여덟 장이 서로 다른 사이트처럼 보인다.
// (3) 창 하나를 붙여 두고 글을 내리면 그 창의 화면이 바뀌기: 같은 사이트가 여덟 번 바뀐 것이 한눈에 보이고, 고민과 결정이 그 옆에서 순서대로 읽힌다.
// (3)으로 했다. 11-27 사이트 변천사 칸과 연혁 주소(/history)를 내렸다. 흐름은 하는 일(Build, Run, Care) > 일하는 방식 > 문의 링크 하나(11-27 지금의 페이지와 결론 칸은 내림).

// 12-05 "모든 페이지가 최선인가": 색 판 셋과 제목 세 줄뿐이던 판에 약속하는 기준(숫자 넷), 일하는 방식의 내용, 운영 중인 화면, 사업자 정보를 더했다
const wayIcons = [Scale, FileCheck2, ShieldCheck];
const made = [
  { name: "회사 소개 홈페이지", href: "/company/", img: "/images/works/company-pc.jpg?v=1205" },
  { name: "수묵화 홈페이지", href: "/k-sumuk/", img: "/images/works/sumuk2-pc.jpg" },
  { name: "랜딩페이지", href: "/trend", img: "/images/works/landing-pc.jpg" },
];
const biz: [string, string, string?][] = [
  ["상호", profile.name],
  ["사업자등록번호", profile.bizNo],
  ["소재지", "서울 관악구"],
  ["이메일", profile.email, `mailto:${profile.email}`],
  ["전화", profile.phone, `tel:${profile.phone}`],
];

const h2 = "break-keep text-[28px] font-[800] leading-[1.25] tracking-[-0.045em] md:text-[40px]";
const tones = [
  { box: "bg-[#256ef4] text-white", sub: "text-white", link: "border-white/50 text-white hover:border-white" },
  { box: "bg-white text-[#0b0d12]", sub: "text-[#3d4450]", link: "border-[#0b0d12]/30 text-[#0b0d12] hover:border-[#0b0d12]" },
  { box: "bg-[#ffd84d] text-[#0b0d12]", sub: "text-[#2f2c14]", link: "border-[#0b0d12]/35 text-[#0b0d12] hover:border-[#0b0d12]" },
];

export function StoryBoard() {
  return (
    <BoardShell no="06" en="ABOUT" ice="말씀하신 대로 " title="끝까지 맞춰 드립니다" lead={storyLead}>
      {/* 하는 일: 메인 첫 문장과 같은 순서, 같은 색 판 */}
      <ul className="mt-10 grid gap-4 md:mt-14 md:grid-cols-3" role="list">
        {works.map((w, i) => (
          <li key={w.en} className={`bd-in flex flex-col rounded-[28px] p-7 md:p-9 ${tones[i].box}`} style={{ "--d": `${0.5 + i * 0.08}s` } as CSSProperties}>
            <p className="text-[44px] font-[800] leading-none tracking-[-0.05em] md:text-[56px]">{w.en.charAt(0) + w.en.slice(1).toLowerCase()}</p>
            <h2 className="mt-3 text-[20px] font-[800] tracking-[-0.03em] md:text-[22px]">{w.name}</h2>
            <p className={`mt-3 break-keep text-[16px] leading-[1.7] ${tones[i].sub}`}>{w.body}</p>
            <p className="mt-auto flex flex-wrap gap-2 pt-7">
              {w.links.map((l) => {
                const cls = `inline-flex min-h-11 items-center gap-1 rounded-full border px-4 text-[15px] font-bold ${tones[i].link}`;
                return l.href.startsWith("http") ? (
                  <a key={l.href} href={l.href} {...NEW_TAB} className={cls}>
                    {l.label} <NewTabMark size={15} />
                  </a>
                ) : (
                  <Link key={l.href} href={l.href} className={cls}>
                    {l.label} <ArrowUpRight size={16} aria-hidden />
                  </Link>
                );
              })}
            </p>
          </li>
        ))}
      </ul>

      {/* 약속: 사이트 곳곳에 적은 조건을 숫자 넷으로 */}
      <section aria-labelledby="st-promise" className="mt-20 md:mt-28">
        <h2 id="st-promise" className={h2}>
          약속드리는 기준
        </h2>
        <dl className="mt-8 grid grid-cols-2 overflow-hidden rounded-[28px] border border-white/25 md:mt-10 lg:grid-cols-4">
          {promises.map((p, i) => (
            <div key={p.name} className={`flex flex-col p-6 md:p-8 ${i % 2 ? "border-l border-white/15" : ""} ${i > 1 ? "border-t border-white/15 lg:border-t-0" : ""} ${i === 2 ? "lg:border-l" : ""}`}>
              <dt className="order-2 mt-3 text-[17px] font-[800] tracking-[-0.03em] md:text-[19px]">
                {p.name}
                <span className="mt-1 block text-[14px] font-medium tracking-normal text-[#aab2bf]">{p.note}</span>
              </dt>
              <dd className="order-1 flex items-baseline gap-1 font-[800] leading-none tracking-[-0.05em]">
                <span className="text-[56px] md:text-[76px]">{p.num}</span>
                <span className="text-[22px] md:text-[26px]">{p.unit}</span>
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* 일하는 방식 */}
      <section aria-labelledby="st-ways" className="mt-20 md:mt-28">
        <h2 id="st-ways" className={h2}>
          일하는 방식
        </h2>
        <ul className="mt-8 grid gap-4 md:mt-10 md:grid-cols-3" role="list">
          {ways.map((w, i) => {
            const Icon = wayIcons[i];
            return (
              <li key={w.title} className="rounded-[24px] border border-white/25 bg-[#121722] p-6 md:p-8">
                <span aria-hidden className="grid h-12 w-12 place-items-center rounded-[14px] bg-white text-[#0b0d12]"><Icon size={23} /></span>
                <h3 className="mt-5 break-keep text-[20px] font-[800] tracking-[-0.03em] md:text-[22px]">{w.title}</h3>
                <p className="mt-2 break-keep text-[15px] leading-[1.65] text-[#aab2bf] md:text-[16px]">{w.body}</p>
              </li>
            );
          })}
        </ul>
      </section>

      {/* 만든 것: 말이 아니라 운영 중인 화면으로 */}
      <section aria-labelledby="st-made" className="mt-20 md:mt-28">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 id="st-made" className={h2}>
            제작 사례
          </h2>
          <Link href="/works" className="inline-flex min-h-11 items-center gap-1 text-[16px] font-bold text-[#c9ced6] hover:text-white">
            작업 사례 전체 <ArrowUpRight size={17} aria-hidden />
          </Link>
        </div>
        <ul className="mt-8 grid gap-4 md:mt-10 md:grid-cols-3" role="list">
          {made.map((m) => (
            <li key={m.href}>
              <a href={m.href} {...NEW_TAB} className="group block overflow-hidden rounded-[24px] border border-white/25 bg-[#121722] hover:border-white">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={m.img} alt={`${m.name} 첫 화면`} loading="lazy" className="block aspect-[16/10] w-full object-cover object-top" />
                <span className="flex items-center justify-between gap-3 p-5">
                  <span className="text-[18px] font-[800] tracking-[-0.03em]">{m.name}</span>
                  <NewTabMark size={16} />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      {/* 사업자 정보: 바닥글과 같은 항목 */}
      <section aria-labelledby="st-biz" className="mt-20 md:mt-28">
        <h2 id="st-biz" className={h2}>
          사업자 정보
        </h2>
        <dl className="mt-8 border-t border-white/25 md:mt-10">
          {biz.map(([k, v, href]) => (
            <div key={k} className="grid grid-cols-[120px_1fr] gap-4 border-b border-white/12 py-4 text-[16px] md:grid-cols-[200px_1fr] md:py-5 md:text-[18px]">
              <dt className="text-[#aab2bf]">{k}</dt>
              <dd className="font-bold">{href ? <a href={href} className="underline underline-offset-4">{v}</a> : v}</dd>
            </div>
          ))}
        </dl>
      </section>

      <BoardClose text="원하시는 것을 한 줄만 남겨 주세요." />
    </BoardShell>
  );
}
