"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

// 11-08 공지 분류(사용자: 공지가 계속 늘어난다). 전체, 안내, 이벤트 탭으로 거른다.
// 정적 내보내기라 분류는 화면에서 거르고, 주소 ?c=event 로 이벤트 탭을 바로 열 수 있게 한다.
// 12-02 이벤트 탭은 배너 카드(진행 중이 먼저, 끝난 이벤트는 흐리게 "종료"를 얹어 남긴다. 사용자 "종료된 이벤트도 게시판으로, 배너형").
// 고른 탭 버튼은 흰색(사이트 버튼은 검정과 흰색 두 색, 파랑 금지).
// 한 쪽에 10건씩 넘겨 본다. 검색은 머리글 통합검색이 공지 본문까지 찾으므로 목록에 따로 두지 않는다(11-08 사용자).
export type NoticeRow = {
  id: string;
  title: string;
  date: string;
  status: "진행 중" | "마감" | null;
  end?: string;
  banner?: { src?: string; label: string; big: string; sub: string };
};

const PER = 10;

const TABS = [
  { key: "all", label: "전체" },
  { key: "info", label: "공지" },
  { key: "event", label: "이벤트" },
] as const;
type Tab = (typeof TABS)[number]["key"];

const dot = (d: string) => d.replaceAll("-", ".");

export function NoticeList({ rows }: { rows: NoticeRow[] }) {
  const [tab, setTab] = useState<Tab>("all");
  const [page, setPage] = useState(1);

  useEffect(() => {
    const c = new URLSearchParams(window.location.search).get("c");
    // 주소의 ?c= 는 브라우저에서만 읽을 수 있어(정적 내보내기) 화면이 뜬 뒤 한 번 맞춘다
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (c === "event" || c === "info") setTab(c);
  }, []);

  const pick = (t: Tab) => {
    setTab(t);
    setPage(1);
    const url = t === "all" ? window.location.pathname : `${window.location.pathname}?c=${t}`;
    window.history.replaceState(null, "", url);
  };

  const found = rows.filter((r) => (tab === "all" ? true : tab === "event" ? r.status : !r.status));
  const pages = Math.max(1, Math.ceil(found.length / PER));
  const cur = Math.min(page, pages);
  const shown = found.slice((cur - 1) * PER, cur * PER);

  return (
    <>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        {/* 11-26 판의 필터 버튼과 같은 알약 모양 */}
        <div role="group" aria-label="공지 분류" className="flex flex-wrap gap-2">
          {TABS.map((t) => (
            <button
              key={t.key}
              type="button"
              aria-pressed={tab === t.key}
              onClick={() => pick(t.key)}
              style={tab === t.key ? { background: "#fff", color: "#0b0d12" } : undefined}
              className={`min-h-11 rounded-full border px-5 text-[15px] font-bold transition-colors ${tab === t.key ? "border-transparent" : "border-white/30 text-white hover:border-white/90"}`}
            >
              {t.label}
            </button>
          ))}
        </div>
        <p className="text-[15px] text-[#aab2bf]">
          <span className="font-[800] tabular-nums text-white">{found.length}</span>건
        </p>
      </div>
      {tab === "event" ? (
        <EventGrid rows={[...found].sort((a, b) => (a.status === b.status ? 0 : a.status === "진행 중" ? -1 : 1))} />
      ) : (
      <>
      <table className="w-full border-collapse border-t border-white/15">
        <caption className="sr-only">공지사항 목록</caption>
        <thead className="hidden md:table-header-group">
          <tr className="border-b border-white/10 text-[14px] text-[#aab2bf]">
            <th scope="col" className="w-20 py-3 font-bold">
              번호
            </th>
            <th scope="col" className="py-3 text-left font-bold">
              제목
            </th>
            <th scope="col" className="w-32 py-3 font-bold">
              날짜
            </th>
          </tr>
        </thead>
        <tbody>
          {shown.map((n, i) => (
            <tr key={n.id} className="border-b border-white/10">
              <td className="hidden py-5 text-center text-[15px] tabular-nums text-[#8a94a6] md:table-cell">{found.length - (cur - 1) * PER - i}</td>
              <td className="py-5 pr-4 md:pr-6">
                {/* 이벤트 말머리: 이벤트 글만 제목 위에 "이벤트"와 진행 상태 */}
                {n.status && (
                  <p className="mb-1 flex gap-2 text-[14px] font-bold">
                    <span className="text-[#7aa7ff]">이벤트</span>
                    <span className={n.status === "마감" ? "text-[#8a94a6]" : "text-[#ffd84d]"}>{n.status}</span>
                  </p>
                )}
                <Link href={`/notice/${n.id}`} className="break-keep text-[17px] font-[800] leading-[1.45] tracking-[-0.03em] text-white hover:text-[#7aa7ff] md:text-[19px]">
                  {n.title}
                </Link>
                <time dateTime={n.date} className="mt-1 block text-[14px] tabular-nums text-[#8a94a6] md:hidden">
                  {dot(n.date)}
                </time>
              </td>
              <td className="hidden py-5 text-center text-[15px] tabular-nums text-[#8a94a6] md:table-cell">
                <time dateTime={n.date}>{dot(n.date)}</time>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {found.length === 0 && <p className="border-b border-white/10 py-12 text-center text-[16px] text-[#aab2bf]">등록된 공지가 없습니다.</p>}
      </>
      )}
      {tab !== "event" && pages > 1 && (
        <nav aria-label="공지 목록 쪽" className="mt-8 flex justify-center gap-1">
          {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
            <button
              key={n}
              type="button"
              aria-current={n === cur ? "page" : undefined}
              onClick={() => {
                setPage(n);
                window.scrollTo({ top: 0 });
              }}
              className={`h-11 min-w-11 rounded-full px-3 text-[15px] font-bold tabular-nums ${n === cur ? "bg-white text-[#0b0d12]" : "text-[#aab2bf] hover:text-white"}`}
            >
              {n}
            </button>
          ))}
        </nav>
      )}
    </>
  );
}

// 이벤트 배너 카드. 그림 배너가 있으면 그림, 없으면 글자 배너(라벨, 큰 글씨, 한 줄). 끝난 이벤트는 흑백으로 흐리고 "종료"를 얹는다.
function EventGrid({ rows }: { rows: NoticeRow[] }) {
  return (
    <ul role="list" className="grid gap-5 border-t border-white/15 pt-6 sm:grid-cols-2 lg:grid-cols-3">
      {rows.map((n) => {
        const ended = n.status === "마감";
        return (
          <li key={n.id}>
            <Link href={`/notice/${n.id}`} className="group block">
              <div className={`relative aspect-square overflow-hidden rounded-2xl border border-white/10 ${ended ? "grayscale" : ""}`}>
                {n.banner?.src ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={n.banner.src} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
                ) : (
                  <div className="flex h-full flex-col justify-between bg-[#15171c] p-7 text-white">
                    <span className="w-fit rounded-full border border-white/40 px-3 py-1 text-[14px] font-bold">{n.banner?.label ?? "이벤트"}</span>
                    <div>
                      <p className="break-keep text-[34px] font-[900] leading-[1.15] tracking-[-0.04em] md:text-[38px]">{n.banner?.big ?? n.title}</p>
                      {n.banner?.sub && <p className="mt-3 break-keep text-[17px] font-semibold text-[#c9ced6]">{n.banner.sub}</p>}
                    </div>
                  </div>
                )}
                {ended && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/55">
                    <span className="rounded-full border-2 border-white px-6 py-2 text-[20px] font-[900] tracking-[0.1em] text-white">종료</span>
                  </div>
                )}
              </div>
              <p className="mt-3 flex gap-2 text-[14px] font-bold">
                <span className={ended ? "text-[#8a94a6]" : "text-[#ffd84d]"}>{ended ? "종료" : "진행 중"}</span>
                <span className="tabular-nums text-[#8a94a6]">
                  {dot(n.date)} - {n.end ? dot(n.end) : ""}
                </span>
              </p>
              <p className="mt-1 break-keep text-[17px] font-[800] leading-[1.45] tracking-[-0.03em] text-white group-hover:underline">{n.title}</p>
            </Link>
          </li>
        );
      })}
      {rows.length === 0 && <li className="py-12 text-center text-[16px] text-[#aab2bf]">등록된 이벤트가 없습니다.</li>}
    </ul>
  );
}
