import type { Metadata } from "next";
import { EnglishBoard } from "@/components/classic/english/EnglishBoard";
import { pageMeta } from "@/lib/seo";

// 12-03 영문 한 장. 지원서를 본 해외, 외국계 담당자가 볼 첫 화면
const base = pageMeta({
  title: "Gompartner in English",
  description: "Gompartner is a web studio in Seoul. We build websites and business tools, keep them running after launch, and take over sites that other vendors left behind.",
  path: "/en",
  alt: "Gompartner. Websites, built, run and cared for",
});
export const metadata: Metadata = {
  ...base,
  title: { absolute: "Gompartner | Web studio in Seoul" },
  openGraph: { ...base.openGraph, locale: "en_US", siteName: "Gompartner", title: "Gompartner | Web studio in Seoul" },
};

export default function EnglishPage() {
  return <EnglishBoard />;
}
