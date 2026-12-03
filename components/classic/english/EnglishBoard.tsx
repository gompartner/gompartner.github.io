import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import { BoardShell } from "@/components/classic/board/ui";
import { NEW_TAB, NewTabMark } from "@/components/classic/NewTab";
import { enLead, enServices, enWays, enWorks } from "@/data/classic/english";
import { profile } from "@/data/classic/profile";

// 12-03 영문 한 장(/en). 회사소개 판(BoardShell)과 같은 틀에 하는 일, 작업 사례, 일하는 방식, 연락처만 둔다.
// 문의는 한국어 상담 폼 대신 메일로 받는다.

const h2 = "text-[28px] font-[800] leading-[1.2] tracking-[-0.03em] md:text-[40px]";
const tones = ["bg-[#256ef4] text-white", "bg-white text-[#0b0d12]", "bg-[#ffd84d] text-[#0b0d12]"];
const subs = ["text-white", "text-[#3d4450]", "text-[#2f2c14]"];
const outside = (href: string) => href.startsWith("http");

function More({ href, label, dark }: { href: string; label: string; dark: boolean }) {
  const cls = `inline-flex min-h-11 items-center gap-1 rounded-full border px-4 text-[15px] font-bold ${dark ? "border-white/50 text-white hover:border-white" : "border-[#0b0d12]/30 text-[#0b0d12] hover:border-[#0b0d12]"}`;
  return outside(href) ? (
    <a href={href} {...NEW_TAB} className={cls}>
      {label} <NewTabMark size={15} />
    </a>
  ) : (
    <Link href={href} className={cls}>
      {label} <ArrowUpRight size={16} aria-hidden />
    </Link>
  );
}

export function EnglishBoard() {
  return (
    <div lang="en">
      <BoardShell no="EN" en="GOMPARTNER" ice="Websites, " title="built, run and cared for" lead={enLead}>
        <p className="mt-6">
          <Link href="/" lang="ko" className="inline-flex min-h-11 items-center gap-1 text-[15px] font-bold text-[#7aa7ff] hover:underline">
            한국어 사이트 <ArrowUpRight size={16} aria-hidden />
          </Link>
        </p>

        <ul className="mt-8 grid gap-4 md:mt-12 md:grid-cols-3" role="list">
          {enServices.map((s, i) => (
            <li key={s.en} className={`flex flex-col rounded-[28px] p-7 md:p-9 ${tones[i]}`}>
              <p className="text-[44px] font-[800] leading-none tracking-[-0.05em] md:text-[56px]">{s.en}</p>
              <h2 className="mt-3 text-[20px] font-[800] tracking-[-0.02em] md:text-[22px]">{s.title}</h2>
              <p className={`mt-3 text-[16px] leading-[1.65] ${subs[i]}`}>{s.body}</p>
              <p className="mt-auto pt-7">
                <More href={s.href} label="See more" dark={i === 0} />
              </p>
            </li>
          ))}
        </ul>

        <section aria-labelledby="en-works" className="mt-20 md:mt-28">
          <h2 id="en-works" className={h2}>
            Work we build and run
          </h2>
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 md:mt-10" role="list">
            {enWorks.map((w) => {
              const inner = (
                <>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={w.img} alt={`${w.name} screen`} width={720} height={450} loading="lazy" className="aspect-[16/10] w-full rounded-[18px] border border-white/10 object-cover object-top" />
                  <span className="mt-4 block text-[13px] font-bold tracking-[0.08em] text-[#7aa7ff] uppercase">{w.kind}</span>
                  <span className="mt-1.5 flex items-center gap-1 text-[19px] font-[800] tracking-[-0.02em] group-hover:underline">
                    {w.name} {outside(w.href) ? <NewTabMark size={15} /> : <ArrowUpRight size={17} aria-hidden />}
                  </span>
                  <span className="mt-2 block text-[15px] leading-[1.6] text-[#aab2bf]">{w.line}</span>
                  <span className="mt-2 block text-[13px] text-[#7d8696]">{w.host}</span>
                </>
              );
              return (
                <li key={w.id}>
                  {outside(w.href) ? (
                    <a href={w.href} {...NEW_TAB} className="group block">
                      {inner}
                    </a>
                  ) : (
                    <a href={w.href} className="group block">
                      {inner}
                    </a>
                  )}
                </li>
              );
            })}
          </ul>
        </section>

        <section aria-labelledby="en-ways" className="mt-20 md:mt-28">
          <h2 id="en-ways" className={h2}>
            How we work
          </h2>
          <ul className="mt-8 border-t border-white/25 md:mt-10" role="list">
            {enWays.map((w) => (
              <li key={w.title} className="grid gap-1 border-b border-white/12 py-5 md:grid-cols-[320px_1fr] md:gap-8 md:py-6">
                <b className="text-[19px] font-[800] tracking-[-0.02em] md:text-[21px]">{w.title}</b>
                <span className="text-[16px] leading-[1.65] text-[#aab2bf]">{w.body}</span>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="en-contact" className="mt-16 flex flex-col gap-5 border-t border-white/12 pt-10 md:mt-24 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 id="en-contact" className="text-[22px] font-[800] leading-[1.35] tracking-[-0.03em] md:text-[30px]">
              Tell us what you need in one line.
            </h2>
            <p className="mt-2 text-[16px] text-[#aab2bf]">We reply within one business day, in English or Korean.</p>
            <p className="mt-4 text-[14px] text-[#7d8696]">
              Gompartner, Seoul, Korea. Business registration {profile.bizNo}
            </p>
          </div>
          <a href={`mailto:${profile.email}`} data-gtm-cta="en_email" className="inline-flex min-h-[52px] shrink-0 items-center gap-2 self-start rounded-full bg-white px-6 text-[16px] font-bold text-[#0b0d12] hover:bg-[#dfe9ff] md:self-auto">
            <Mail size={18} aria-hidden /> {profile.email}
          </a>
        </section>
      </BoardShell>
    </div>
  );
}
