import type { Metadata } from "next";
import { PageHead, wrap } from "@/components/classic/ui";
import { SupportTabs } from "@/components/classic/support/SupportTabs";
import { NoticeList } from "@/components/classic/support/NoticeList";
import { eventStatus, notices } from "@/data/classic/notices";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "공지사항과 이벤트",
  description: "곰파트너의 서비스 운영 안내와 진행 중인 쿠폰, 무료 지원 이벤트를 알려 드립니다. 끝난 이벤트도 함께 남깁니다.",
  path: "/notice",
});

// 공지사항 목록. 일반 회사 게시판처럼 번호, 제목, 날짜를 두고 제목을 누르면 글로 간다.
export default function ClassicNoticePage() {
  return (
    <>
      <PageHead en="NOTICE" ice="공지" title="공지사항과 이벤트" lead="서비스 운영 안내와 진행 중인 쿠폰, 이벤트 소식을 알려 드립니다." trail={[{ href: "/notice", label: "공지사항" }]} />
      <SupportTabs current="/notice" />
      <div className={`${wrap} pb-20 pt-8 md:pb-28 md:pt-12`}>
        <NoticeList rows={notices.map((n) => ({ id: n.id, title: n.title, date: n.date, status: eventStatus(n), end: n.event?.end, banner: n.banner }))} />
      </div>
    </>
  );
}
