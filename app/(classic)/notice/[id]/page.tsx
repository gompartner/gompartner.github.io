import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHead, btnLine, wrap } from "@/components/classic/ui";
import { SupportTabs } from "@/components/classic/support/SupportTabs";
import { eventStatus, noticeById, notices } from "@/data/classic/notices";
import { LdScript } from "@/components/seo/JsonLd";
import { breadcrumbLd, pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return notices.map((n) => ({ id: n.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const n = noticeById(id);
  if (!n) return {};
  return pageMeta({ title: n.title, description: n.summary, path: `/notice/${id}`, article: true });
}

const dot = (d: string) => d.replaceAll("-", ".");

// 공지사항 글. 글 제목이 페이지 큰 제목(h1)이고, 목록 이름 "공지사항"은 이동 경로에 둔다. 제목, 날짜, 본문, 그림, 이전 글과 다음 글, 목록 버튼.
export default async function ClassicNoticeDetailPage({ params }: Props) {
  const { id } = await params;
  const n = noticeById(id);
  if (!n) notFound();
  const i = notices.indexOf(n);
  const newer = notices[i - 1];
  const older = notices[i + 1];

  return (
    <>
      <LdScript
        data={breadcrumbLd([
          { name: "공지사항", path: "/notice" },
          { name: n.title, path: `/notice/${id}` },
        ])}
      />
      <PageHead
        title={n.title}
        trail={[
          { href: "/notice", label: "공지사항" },
          { href: `/notice/${id}`, label: n.title },
        ]}
      />
      <SupportTabs current="/notice" />
      <article className={`${wrap} pb-20 pt-8 md:pb-28 md:pt-12`}>
        {/* 본문 폭은 읽기 좋게 860px */}
        <div className="max-w-[860px]">
        <header className="border-y border-white/15 py-4">
          {n.event ? (
            <p className="flex flex-wrap gap-x-3 text-[15px]">
              <span className="font-bold text-[#7aa7ff]">이벤트</span>
              <span className="font-bold text-white">{eventStatus(n)}</span>
              <span className="tabular-nums text-[#aab2bf]">
                기간 <time dateTime={n.date}>{dot(n.date)}</time> - <time dateTime={n.event.end}>{dot(n.event.end)}</time>
              </span>
            </p>
          ) : (
            <time dateTime={n.date} className="block text-[15px] tabular-nums text-[#aab2bf]">
              {dot(n.date)}
            </time>
          )}
        </header>
        {/* 12-02 이벤트 배너와 참여 버튼(진행 중일 때만 버튼) */}
        {n.banner?.src && (
          <div className={`mt-8 max-w-[520px] overflow-hidden rounded-2xl border border-white/10 ${eventStatus(n) === "마감" ? "grayscale" : ""}`}>
            <Image src={n.banner.src} alt={`${n.banner.big}, ${n.banner.sub}`} width={720} height={720} sizes="(min-width: 768px) 520px, 100vw" className="block w-full" />
          </div>
        )}
        {n.cta && eventStatus(n) === "진행 중" && (
          <a href={n.cta.href} target="_blank" rel="noopener" style={{ background: "#fff", color: "#0b0d12" }} className="mt-6 inline-flex h-12 items-center rounded-full px-7 text-[16px] font-[800] hover:opacity-90">
            {n.cta.label}
          </a>
        )}
        <div className="space-y-8 py-8 md:py-10">
          {n.sections.map((sec) => (
            <section key={sec.h}>
              {sec.h && <h2 className="text-[19px] font-[800] tracking-[-0.02em] text-white md:text-[21px]">{sec.h}</h2>}
              <div className="mt-3 space-y-2 text-[16px] leading-[1.8] text-[#c9ced6] md:text-[17px]">
                {sec.p?.map((t) => <p key={t}>{t}</p>)}
                {sec.list && (
                  <ul className="space-y-1.5" role="list">
                    {sec.list.map((t) => (
                      <li key={t} className="flex gap-2.5">
                        <span aria-hidden className="mt-[11px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#7aa7ff]" />
                        {t}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </section>
          ))}
        </div>
        {n.image && (
          <figure className="keep-light max-w-[600px] pb-10">
            {/* 첫 화면 전체 캡처를 브라우저 창 틀에 넣어 페이지 한 장으로 보여 준다 */}
            <div className="overflow-hidden rounded-lg border border-[#d9dee5] bg-white shadow-[0_12px_32px_rgba(21,23,28,.08)]">
              <div className="flex h-9 items-center gap-1.5 border-b border-[#e6e9ee] bg-[#f1f3f6] px-4">
                <span className="h-2.5 w-2.5 rounded-full bg-[#c5cbd4]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#c5cbd4]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#c5cbd4]" />
                <span className="ml-3 truncate text-[13px] text-[#6b7280]">gompartner.co.kr</span>
              </div>
              <Image src={n.image.src} alt={n.image.alt} width={n.image.w} height={n.image.h} sizes="(min-width: 768px) 600px, 100vw" className="block w-full" />
            </div>
            <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-[14px] text-[#aab2bf] md:text-[15px]">
              <span>당시 첫 화면 전체입니다.{n.image.note && ` ${n.image.note}`}</span>
              <a href={n.image.src} target="_blank" rel="noopener noreferrer" className="font-bold text-[#7aa7ff] hover:underline">
                원본 크기로 보기
              </a>
            </figcaption>
          </figure>
        )}
        <nav aria-label="이전 글과 다음 글" className="border-t border-white/15 text-[16px]">
          {[
            { label: "다음 글", item: newer },
            { label: "이전 글", item: older },
          ].map((r) => (
            <div key={r.label} className="flex gap-4 border-b border-white/10 py-4 md:gap-8">
              <span className="w-16 shrink-0 font-bold text-[#aab2bf]">{r.label}</span>
              {r.item ? (
                <Link href={`/notice/${r.item.id}`} className="min-w-0 truncate font-bold text-white hover:text-[#7aa7ff]">
                  {r.item.title}
                </Link>
              ) : (
                <span className="text-[#8a94a6]">없음</span>
              )}
            </div>
          ))}
        </nav>
        <div className="mt-8">
          <Link href="/notice" className={btnLine}>
            목록
          </Link>
        </div>
        </div>
      </article>
    </>
  );
}
