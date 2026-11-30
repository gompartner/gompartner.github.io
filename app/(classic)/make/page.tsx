import type { Metadata } from "next";
import { MakeBoard } from "@/components/classic/make/MakeBoard";
import { MakeGuide } from "@/components/classic/make/MakeGuide";
import { kinds } from "@/components/classic/make/kinds";
import { LdScript } from "@/components/seo/JsonLd";
import { breadcrumbLd, boardServiceLd, pageMeta } from "@/lib/seo";

const path = "/make";
// 11-26 검색어 그대로("홈페이지 제작"). 예전 제목 "홈페이지, 랜딩페이지, 앱 제작"은 구글 "홈페이지 제작" 검색에 잡히지 않았다
// 12-01 대표 "단가 공개가 맞나": 제작 금액은 공개하지 않고 상담 뒤 견적서로 드린다(기간과 구성만 공개)
const description = "홈페이지 제작 종류별 구성과 기간을 안내합니다. 소개 홈페이지는 6일부터이며 업무 시스템과 앱, 랜딩페이지도 제작합니다. 금액은 상담 뒤 견적서로 드립니다.";

export const metadata: Metadata = pageMeta({
  title: "홈페이지 제작",
  description,
  alt: "곰파트너 홈페이지 제작. 종류별 화면과 제작 기간",
  path,
});

// Service: 제작은 금액을 공개하지 않아 offers 없이 종류 이름만 catalog에
const ld = [
  boardServiceLd({
    name: "홈페이지 제작",
    description,
    path,
    offers: [],
    catalog: kinds.map((k) => ({ name: `${k.name} 제작` })),
  }),
  breadcrumbLd([{ name: "홈페이지 제작", path }]),
];

export default function MakePage() {
  return (
    <>
      <LdScript data={ld} />
      <MakeBoard>
        <MakeGuide />
      </MakeBoard>
    </>
  );
}
