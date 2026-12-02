"use client";

import { useState, type ReactNode } from "react";
import Image from "next/image";
import { Check } from "lucide-react";
import { BoardClose, BoardShell } from "@/components/classic/board/ui";
import { EventCallout } from "@/components/classic/EventCallout";
import { NEW_TAB, NewTabMark } from "@/components/classic/NewTab";
import { kinds } from "@/components/classic/make/kinds";

// 11-26 제작 한 판(사용자 "제작 한 판, 유지보수 한 판, 비용 한 판, 카탈로그 한 판", "각자 유닛으로 만들어 일원화가 안 됨").
// 방향 셋을 놓고 골랐다: (1) 기존 긴 문서 페이지 6개를 색만 어둡게 (2) 한 화면에서 종류를 고르면 구성, 금액, 기간이 바뀌는 판 (3) 메인에 전부 넣기.
// (1)은 여전히 따로 노는 긴 문서, (3)은 메인이 길어져서 (2)로 했다. 메인과 같은 바탕, 같은 글자, 같은 색 판.
// 금액과 구성은 비용 데이터(data/classic/pricing)를 그대로 읽는다. 자세한 조건은 각 상세 페이지로 잇는다.

/** children: 판 아래 안내 칸(app/(classic)/make/page.tsx 가 MakeGuide를 넣는다. 서버에서 그려 검색에 그대로 읽힌다) */
export function MakeBoard({ children }: { children?: ReactNode }) {
  const [on, setOn] = useState(0);
  const k = kinds[on];
  return (
    <BoardShell no="01" en="BUILD" kw="홈페이지 제작" ice="무엇을" title=" 만들까요" lead="종류를 선택하면 제작 사례와 구성, 기간을 바로 확인할 수 있습니다. 금액은 상담 뒤 견적서로 드립니다.">
          {/* 12-02 진행 중 이벤트 둘. 끝나면 지운다 */}
          <div className="mt-8 grid gap-3 md:mt-10 lg:grid-cols-2">
            <EventCallout img="/notice/onepage-free.png" title="원페이지 홈페이지 무료 제작 (1곳)" sub="후기 세 곳 작성 조건, 1월 31일까지" href="https://bizformplus.kakao.com?formId=BP-5144" />
            <EventCallout img="/notice/kakao-coupon-friend.png" title="채널 친구 3만원 할인 쿠폰" sub="제작이나 유지보수 계약 때 사용" href="/notice/kakao-friend-coupon-2026-12" />
          </div>
          <div className="mt-10 grid gap-6 md:mt-14 lg:grid-cols-[300px_1fr] lg:gap-10">
            {/* 종류 고르기: 넓은 화면은 세로 목록, 좁은 화면은 옆으로 넘기는 줄 */}
            <div role="tablist" aria-label="제작 종류" className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2 [scrollbar-width:none] lg:mx-0 lg:block lg:space-y-1 lg:overflow-visible lg:px-0 lg:pb-0 [&::-webkit-scrollbar]:hidden">
              {kinds.map((x, i) => (
                <button
                  key={x.id}
                  type="button"
                  role="tab"
                  id={`mk-tab-${x.id}`}
                  aria-selected={on === i}
                  aria-controls="mk-panel"
                  onClick={() => setOn(i)}
                  className={`group flex shrink-0 items-baseline gap-3 rounded-full border px-5 py-2.5 text-left transition-colors lg:w-full lg:rounded-[18px] lg:border-0 lg:px-5 lg:py-4 ${
                    on === i ? "border-white bg-white text-[#0b0d12]" : "border-white/20 text-white/55 hover:text-white lg:hover:bg-white/[0.06]"
                  }`}
                >
                  <span className={`hidden text-[13px] font-bold tabular-nums lg:inline ${on === i ? "text-[#256ef4]" : "text-white/40"}`}>{String(i + 1).padStart(2, "0")}</span>
                  <span className="whitespace-nowrap text-[17px] font-[800] tracking-[-0.03em] lg:text-[26px]">{x.name}</span>
                  <span className={`ml-auto hidden text-[13px] font-bold tracking-[0.08em] lg:inline ${on === i ? "text-[#256ef4]" : "text-white/30"}`}>{x.en}</span>
                </button>
              ))}
            </div>

            {/* 고른 종류의 판. key로 다시 그려 들어오는 움직임을 준다 */}
            <div id="mk-panel" role="tabpanel" aria-labelledby={`mk-tab-${k.id}`} key={k.id} className="min-w-0">
              <div className="bd-in rounded-[28px] border border-white/12 bg-[#121722] p-6 md:p-9">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="text-[14px] font-bold tracking-[0.1em]" style={{ color: k.c }}>
                      {k.en.toUpperCase()}
                    </p>
                    <h2 className="mt-2 break-keep text-[26px] font-[800] leading-[1.25] tracking-[-0.045em] md:text-[36px]">{k.line}</h2>
                  </div>
                </div>
                <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2" role="list">
                  {k.who.map((w) => (
                    <li key={w} className="flex items-center gap-2 text-[15px] text-[#c9ced6] md:text-[16px]">
                      <i aria-hidden className="h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: k.c }} />
                      {w}
                    </li>
                  ))}
                </ul>
              </div>

              {/* 만든 화면: 눌러 들어가는 데모가 아니라 그림으로 보여 준다(데모, 샘플 주소는 내린다) */}
              {k.shots.length > 0 ? (
              <ul className={`mt-4 grid gap-4 ${k.shots.length === 1 ? "grid-cols-1 md:grid-cols-2" : k.shots.length === 2 ? "grid-cols-2" : "grid-cols-2 md:grid-cols-3"}`} role="list">
                {k.shots.map((sh, i) => (
                  <li key={sh.img} className={`bd-in overflow-hidden rounded-[20px] border border-white/12 bg-[#121722] ${k.shots.length === 3 && i === 0 ? "col-span-2 md:col-span-1" : ""}`} style={{ "--d": `${0.04 + i * 0.05}s` } as React.CSSProperties}>
                    <span className="relative block aspect-[16/10]">
                      <Image src={sh.img} alt={`${sh.name} 화면`} fill sizes="(min-width: 1024px) 300px, 50vw" className="object-cover object-top" />
                    </span>
                    <span className="flex flex-wrap items-center gap-x-2 gap-y-1 px-4 py-3 text-[14px] font-bold text-[#c9ced6] md:text-[15px]">
                      {sh.ours ? <span className="rounded-full border border-white/40 px-2 py-0.5 text-[12px] font-[800] text-white">{sh.ours}</span> : null}
                      {sh.href ? (
                        <a href={sh.href} {...NEW_TAB} className="inline-flex items-center gap-1 text-white underline underline-offset-4">
                          {sh.name}
                          <NewTabMark size={13} />
                        </a>
                      ) : (
                        sh.name
                      )}
                    </span>
                  </li>
                ))}
              </ul>
              ) : null}

              {k.plans.length > 0 ? (
                <ul className="mt-4 grid gap-4 md:grid-cols-3" role="list">
                  {k.plans.map((p, i) => (
                    <li key={p.id} className={`bd-in flex flex-col rounded-[24px] p-6 md:p-7 ${i === 1 ? "bg-[#256ef4] text-white" : "border border-white/12 bg-[#121722]"}`} style={{ "--d": `${0.06 + i * 0.06}s` } as React.CSSProperties}>
                      <h3 className="text-[19px] font-[800] tracking-[-0.03em] md:text-[21px]">{p.name}</h3>
                      <p className={`mt-1 break-keep text-[15px] leading-[1.6] ${i === 1 ? "text-white" : "text-[#aab2bf]"}`}>{p.summary}</p>
                      <p className={`mt-6 text-[15px] font-bold ${i === 1 ? "text-white" : "text-[#7aa7ff]"}`}>제작 기간</p>
                      <p className="mt-2 text-[34px] font-[800] leading-none tracking-[-0.05em] md:text-[40px]">{p.period ?? `${p.days}일`}</p>
                      <ul className={`mt-6 space-y-2.5 border-t pt-5 ${i === 1 ? "border-white/30" : "border-white/12"}`} role="list">
                        {p.includes.map((t) => (
                          <li key={t} className="flex items-start gap-2 break-keep text-[15px] leading-[1.5]">
                            <Check aria-hidden size={16} strokeWidth={3} className={`mt-0.5 shrink-0 ${i === 1 ? "text-[#ffd84d]" : "text-[#7aa7ff]"}`} />
                            {t}
                          </li>
                        ))}
                      </ul>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="bd-in mt-4 rounded-[24px] bg-[#256ef4] p-6 md:p-9" style={{ "--d": "0.06s" } as React.CSSProperties}>
                  <p className="text-[34px] font-[800] leading-none tracking-[-0.05em] md:text-[40px]">요구사항 확인 후 견적</p>
                  <p className="mt-4 max-w-[560px] break-keep text-[16px] leading-[1.7] text-white md:text-[17px]">
                    업무마다 화면과 계산 방식이 달라 정해진 패키지가 없습니다. 지금 쓰는 엑셀이나 양식을 보여 주시면 범위와 금액, 일정을 견적서로 드립니다.
                  </p>
                </div>
              )}
              <p className="mt-4 break-keep text-[14px] text-[#8a94a6]">금액은 범위와 일정을 확인한 뒤 견적서로 드립니다(부가세 별도).</p>
            </div>
          </div>

          {children}

          <BoardClose text="어떤 것이 맞는지 모르겠다면 한 줄만 남겨 주세요." />
    </BoardShell>
  );
}
