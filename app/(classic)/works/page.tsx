import type { Metadata } from "next";
import { WorksBoard } from "@/components/classic/works/WorksBoard";
import { LdScript } from "@/components/seo/JsonLd";
import { breadcrumbLd, pageMeta } from "@/lib/seo";

// 11-26 작업 판. 가상 브랜드 카탈로그(components/classic/catalog)를 내리고 직접 만들어 운영하는 작업 네 개만 둔다(data/classic/workCases.ts).
export const metadata: Metadata = pageMeta({
  title: "작업 사례",
  description: "회사 홈페이지 제작 구성 세 가지를 운영 중인 실제 화면과 함께 보여 드립니다. 페이지 수와 제작 기간, 시작 금액을 확인하고 견적을 받을 수 있습니다.",
  path: "/works",
  alt: "곰파트너 작업 사례. 회사 홈페이지 제작 구성 세 가지와 운영 중인 화면",
});

export default function WorksPage() {
  return (
    <>
      <LdScript data={[breadcrumbLd([{ name: "작업 사례", path: "/works" }])]} />
      <WorksBoard />
    </>
  );
}
