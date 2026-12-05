import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { BoardClose, BoardShell } from "@/components/classic/board/ui";
import { plans, type Plan } from "@/data/classic/pricing";
import { workCases } from "@/data/classic/workCases";

// 12-05 작업 판(/works)을 상품으로 묶음. 대표 "제작 사례가 팔릴 만한 상품으로 포장 필요", "하고 싶은 대로 해 봐".
// 지금까지 온 문의 다섯 건이 모두 평범한 홈페이지 제작과 관리여서, 화면을 나열하던 판을 홈페이지 상품 셋과 유지보수로 바꿨다.
// 상품마다 직접 만들어 운영 중인 화면 하나를 붙이고 구성, 제작 기간, 수정 횟수, 시작 금액을 같은 자리에 둔다(값은 data/classic/pricing.ts 그대로).
// 먼저 본 것: 크몽 "회사 홈페이지 제작" 후기 1,072건과 968건 상품. 둘 다 페이지 수, 작업일, 수정 횟수 표와 금액을 보여 준다. 그래서 11-30에 내렸던 금액을 시작 금액으로 다시 싣는다.
// 거래장부, 사이트 지킴이, 랜딩페이지는 상품이 아니라 "직접 만들어 운영하는 것"으로 맨 아래에 둔다. 통합검색이 쓰는 주소(/works#id)는 그대로 살린다.
type Shot = { id: string; host: string; href: string; pc: string; m: string; alt: string };
const byId = (id: string): Shot => {
  const c = workCases.find((x) => x.id === id)!;
  return { id: c.id, host: c.host, href: c.href, pc: c.pc, m: c.m, alt: c.alt };
};
const PRODUCTS: { plan: Plan; fit: string; shot: Shot }[] = [
  { plan: plans[0], fit: "회사와 매장을 처음 소개하는 곳에 적합합니다", shot: { id: "company", host: "gompartner.co.kr/company", href: "/company/", pc: "/images/works/company-pc.jpg?v=1205", m: "/images/works/company-m.jpg?v=1205", alt: "회사 소개 홈페이지 첫 화면" } },
  { plan: plans[1], fit: "홈페이지로 문의와 예약을 받으려는 곳에 적합합니다", shot: byId("sumuk") },
  { plan: plans[2], fit: "거래명세서 발송이나 주문 관리처럼 업종 맞춤 기능이 필요한 곳에 적합합니다", shot: byId("jangbu") },
];
const MORE = ["landing", "jikimi"].map((id) => workCases.find((c) => c.id === id)!);
const pages = (p: Plan) => p.includes[0].match(/(\d+)페이지/)?.[1] ?? "";
const ask = (text: string) => `/contact?msg=${encodeURIComponent(text)}`;
const btn = "inline-flex min-h-[56px] items-center justify-center gap-1.5 rounded-[16px] bg-white px-6 text-[17px] font-[800] text-[#0b0d12] transition-colors hover:bg-[#e6eeff] max-md:w-full";
const ghost = "inline-flex min-h-[56px] items-center justify-center gap-1.5 rounded-[16px] px-5 text-[16px] font-bold border border-white/25 transition-colors hover:border-white max-md:w-full";

function Spec({ cells }: { cells: [string, string][] }) {
  return (
    <dl className="mt-6 grid overflow-hidden rounded-[18px] border border-white/12" style={{ gridTemplateColumns: `repeat(${cells.length}, minmax(0, 1fr))` }}>
      {cells.map(([k, v], i) => (
        <div key={k} className={`px-3 py-4 text-center ${i ? "border-l border-white/12" : ""}`}>
          <dt className="text-[13px] font-bold text-[#aab2bf]">{k}</dt>
          <dd className="mt-1 break-keep text-[20px] font-[800] tracking-[-0.03em] md:text-[25px]">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

export function WorksBoard() {
  return (
    <BoardShell no="04" en="WORKS" kw="홈페이지 제작 사례" ice="회사 홈페이지, " title="이렇게 만들어 드립니다" lead="">
      <nav aria-label="상품 바로가기" className="mt-8 flex flex-wrap gap-2 md:mt-10">
        {PRODUCTS.map(({ plan, shot }) => (
          <a key={plan.id} href={`#${shot.id}`} className="rounded-full px-4 py-2.5 text-[15px] font-bold border border-white/25 hover:border-white md:text-[16px]">
            {plan.name} <span className="ml-1 text-[#aab2bf]">{plan.days}일</span>
          </a>
        ))}
        <a href="#care" className="rounded-full px-4 py-2.5 text-[15px] font-bold border border-white/25 hover:border-white md:text-[16px]">유지보수와 업체 변경</a>
      </nav>

      <ol className="mt-10 md:mt-14" role="list">
        {PRODUCTS.map(({ plan, fit, shot }, i) => (
          <li key={plan.id} id={shot.id} className="grid scroll-mt-24 items-center gap-7 border-t border-white/12 py-10 md:gap-11 md:py-14 lg:grid-cols-[1.25fr_1fr]">
            <a href={shot.href} target="_blank" rel="noopener" aria-label={`${plan.name} 사례 사이트 바로가기`} className={`group relative block pb-[7%] pr-[9%] ${i % 2 ? "lg:order-2" : ""}`}>
              <span className="block overflow-hidden rounded-[12px] bg-[#151922] shadow-[0_0_0_1px_rgba(255,255,255,.1),0_30px_70px_-20px_rgba(0,0,0,.7)]">
                <span className="flex h-8 items-center gap-1.5 border-b border-white/8 px-3">
                  <span aria-hidden className="h-2.5 w-2.5 rounded-full bg-white/20" />
                  <span aria-hidden className="h-2.5 w-2.5 rounded-full bg-white/20" />
                  <span aria-hidden className="h-2.5 w-2.5 rounded-full bg-white/20" />
                  <span className="ml-2 truncate text-[12px] text-[#8a94a6]">{shot.host}</span>
                </span>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={shot.pc} alt={shot.alt} loading={i ? "lazy" : "eager"} className="block aspect-[16/10] w-full object-cover object-top" />
              </span>
              <span className="absolute bottom-0 right-0 block w-[23%] rounded-[18px] bg-[#0b0d12] p-[1.1%] shadow-[0_0_0_1px_rgba(255,255,255,.16),0_24px_50px_-10px_rgba(0,0,0,.8)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={shot.m} alt="" loading="lazy" className="block aspect-[9/19] w-full rounded-[13px] object-cover object-top" />
              </span>
              <span className="absolute bottom-[calc(7%+14px)] left-3.5 rounded-full bg-white px-3 py-1 text-[13px] font-[800] text-[#0b0d12] shadow-[0_6px_18px_rgba(0,0,0,.35)]">운영 중인 화면</span>
            </a>
            <div>
              <p className="text-[15px] font-[800] tabular-nums text-[#7aa7ff]">{String(i + 1).padStart(2, "0")}</p>
              <h2 className="mt-2 break-keep text-[32px] font-[800] leading-[1.15] tracking-[-0.05em] md:text-[44px]">{plan.name}</h2>
              <p className="mt-2.5 break-keep text-[17px] leading-[1.6] text-[#aab2bf] md:text-[18px]">{fit}</p>
              <Spec cells={[["페이지 수", `${pages(plan)}페이지`], ["제작 기간", `${plan.days}일`], ["수정 횟수", `${plan.revisions}회`]]} />
              <ul className="mt-5 space-y-2.5" role="list">
                {plan.includes.slice(1).map((t) => (
                  <li key={t} className="flex items-center gap-2.5 break-keep text-[16px] font-semibold md:text-[17px]">
                    <span aria-hidden className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#7aa7ff] text-[#0b0d12]">
                      <Check size={13} strokeWidth={3.5} />
                    </span>
                    {t}
                  </li>
                ))}
              </ul>
              <p className="mt-6 flex items-baseline gap-2">
                <b className="text-[30px] font-[800] tracking-[-0.04em] tabular-nums md:text-[34px]">{plan.price.toLocaleString("ko-KR")}원</b>
                <span className="text-[17px] font-bold">부터</span>
                <span className="text-[14px] text-[#8a94a6]">부가세 별도</span>
              </p>
              <p className="mt-5 flex flex-wrap gap-2.5">
                <Link href={ask(`${plan.name}(${pages(plan)}페이지, 제작 ${plan.days}일) 구성으로 견적 문의`)} data-gtm-cta={`works_quote_${plan.id}`} className={btn}>
                  이 구성으로 견적 문의
                </Link>
                <a href={shot.href} target="_blank" rel="noopener" className={ghost}>
                  사이트 바로가기 <ArrowUpRight size={17} aria-hidden />
                </a>
              </p>
            </div>
          </li>
        ))}
      </ol>

      <section id="care" aria-labelledby="w-care" className="grid scroll-mt-24 items-center gap-7 rounded-[28px] border border-white/12 bg-[#121722] p-6 md:p-11 lg:grid-cols-[1fr_auto]">
        <div>
          <p className="text-[15px] font-[800] tabular-nums text-[#7aa7ff]">04</p>
          <h2 id="w-care" className="mt-2 break-keep text-[32px] font-[800] leading-[1.15] tracking-[-0.05em] md:text-[44px]">유지보수와 업체 변경</h2>
          <p className="mt-2.5 break-keep text-[17px] leading-[1.6] text-[#aab2bf] md:text-[18px]">제작 업체와 연락이 닿지 않는 홈페이지도 인수해 관리합니다</p>
          <div className="max-w-[600px]">
            <Spec cells={[["계약 전", "인수 점검 무료"], ["수정 발생 시", "건별 수정"], ["월 계약", "월 유지관리"]]} />
          </div>
          {/* 12-05 대표 "인수 점검 보고서 말고 이제 관리 도구 제공하잖아" */}
          <p className="mt-5 flex items-center gap-2.5 break-keep text-[16px] font-semibold md:text-[17px]">
            <span aria-hidden className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#7aa7ff] text-[#0b0d12]">
              <Check size={13} strokeWidth={3.5} />
            </span>
            수정 요청과 처리 현황을 확인하는 고객 화면 제공
          </p>
        </div>
        <p className="flex flex-wrap gap-2.5 lg:flex-col">
          <Link href={ask("유지보수와 업체 변경, 무료 인수 점검 신청")} data-gtm-cta="works_quote_care" className={btn}>
            무료 인수 점검 신청
          </Link>
          <Link href="/maintenance" className={ghost}>
            유지보수 바로가기
          </Link>
        </p>
      </section>

      <section aria-labelledby="w-more" className="mt-14 md:mt-20">
        <h2 id="w-more" className="text-[15px] font-[800] text-[#aab2bf]">자체 개발해 운영 중인 서비스</h2>
        <ul className="mt-4 grid gap-3.5 md:grid-cols-2" role="list">
          {MORE.map((c) => (
            <li key={c.id} id={c.id} className="scroll-mt-24">
              <a href={c.href} target="_blank" rel="noopener" className="group block overflow-hidden rounded-[16px] border border-white/12 bg-[#121722]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={c.pc} alt={c.alt} loading="lazy" className="block aspect-[16/9] w-full object-cover object-top opacity-85 transition-opacity group-hover:opacity-100" />
                <span className="flex items-center justify-between gap-2 px-4 py-3.5 text-[16px] font-[800]">
                  {c.name}
                  <ArrowUpRight size={17} aria-hidden className="shrink-0" />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>
      <BoardClose text="이런 화면이 필요하시면 문의해 주세요." />
    </BoardShell>
  );
}
