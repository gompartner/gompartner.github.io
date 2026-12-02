import { aboutLead, aboutTitle, principles } from "@/data/classic/about";
import { faq } from "@/data/classic/faq";
import { industries } from "@/data/classic/industries";
import { insights } from "@/data/classic/insights";
import { topics, trendDocs, termHref } from "@/data/classic/archive";
import { termGroups } from "@/data/classic/glossary";
import { maintenanceServices, replyTerm } from "@/data/classic/maintenance";
import { landingPlans, planCommon, plans } from "@/data/classic/pricing";
import { profile } from "@/data/classic/profile";
import { siteUrl } from "@/lib/site";

export const dynamic = "force-static";

// AI 검색(ChatGPT, Perplexity, Claude 등)이 읽는 사이트 요약. llmstxt.org 형식.
// 11-01 서비스: 유지보수, 제작(홈페이지, 랜딩, 업무 프로그램). 유지보수를 앞에 둔다. 11-30 대표 "가격 모두 내려": 금액은 싣지 않고 인수 점검 무료만 싣는다(11-08 AI 검색 답변이 업체별 비용을 뽑아 감).
// 데이터 문구에 가운뎃점이 섞여 들어와도 쉼표로 바꿔 내보낸다.
const plain = (t: string) => t.replaceAll("·", ", ").replace(/\s+/g, " ").trim();

export function GET() {
  const url = (path: string) => `${siteUrl}${path}`;

  const text = `# ${profile.name} (${profile.nameEn})

> ${profile.name}는 ${aboutTitle} 업체입니다. ${aboutLead} 곰앤컴퍼니의 곰랩 파트너스와 관계없습니다.

- 사이트: ${siteUrl}
- 회사소개: ${url("/story")}
- 상담 신청: ${url("/contact")} (${replyTerm})
- 전화 ${profile.phone}, 이메일 ${profile.email}
- 사업자: ${profile.name}, 사업자등록번호 ${profile.bizNo}, 서울 관악구

## 유지보수

다른 업체가 만든 홈페이지도 맡습니다(긴급 오류 수정, 연락 두절 업체 인수). 업체 변경 시 인수 점검과 인수 점검 보고서는 무료입니다. 작업 전 고객 동의를 받아 변경 대상을 백업하고, 작업 뒤 작업 내역 문서를 드립니다. 유지보수(건별 수정)는 작업 전 금액을 먼저 안내하고 동의 후 작업, 유지관리(월 계약)는 범위 확인 후 견적이고 1년 계약, 영업일 기준 24시간 이내 회신(회신 시 원인, 처리 기간, 금액 안내), 접속 불가, 접수 불가, 악성코드 의심 같은 긴급 장애는 다른 요청보다 먼저 처리(주말, 공휴일 대응과 더 빠른 회신은 계약 등급에 따라), 콘텐츠 수정은 2영업일 이내 반영. 작업 계정은 고객 명의 유지, 작업 전 보안서약서 작성, 재위탁 없이 직접 작업, 결과물은 고객 동의 없이 포트폴리오에 활용하지 않고 동의를 받은 경우에도 블러와 마스킹 처리해 외부에 노출되지 않도록 관리, 고객 핵심 기능은 경쟁사에 제공하지 않음, 모든 자료는 목적 달성 후 파기, 계약 종료 시 안내한 절차대로 인계를 마친 뒤 작업용 계정과 보관 자료 파기. 월 유지보수는 3개월 단위 계약, 계정은 처음부터 고객 명의, 계약 종료 시 원본 소스, DB 백업, 계정 목록, 작업 내역 인계. 맞는 곳: 만든 업체와 연락이 끊긴 곳, PHP와 CMS 업데이트가 밀린 곳, 매달 수정과 점검을 맡길 곳. 자세히: [홈페이지 유지보수](${url("/maintenance")})

${maintenanceServices.map((s) => `- [${plain(s.h1)}](${url("/maintenance")}): ${plain(s.metaDescription)}`).join("\n")}

## 홈페이지 제작

${plain(industries.map((i) => i.label).join(", "))} 업종의 반응형 홈페이지를 만듭니다. 자세히: [홈페이지 제작](${url("/make")})

${plans.map((p) => `- ${plain(p.title)}: ${plain(p.summary)}. ${plain(p.includes.join(", "))}.`).join("\n")}
- 모든 구성 공통: ${plain(planCommon.join(", "))}. 도메인과 호스팅은 고객 명의로 계약합니다.

## 랜딩페이지 제작

광고로 들어온 고객의 상담, 예약 신청을 받는 홍보용 페이지를 만듭니다. 신청이 들어오면 담당자 메일과 구글 시트에 바로 기록됩니다. 자세히: [랜딩페이지 제작](${url("/make")})

${landingPlans.map((p) => `- ${plain(p.title)}: ${plain(p.summary)}. ${plain(p.includes.join(", "))}.`).join("\n")}

## 업무 프로그램 제작

엑셀로 하던 주문 취합, 관리자 화면, 결과지 출력 같은 반복 업무를 웹 프로그램으로 만듭니다. 자세히: [업무 프로그램 제작](${url("/make")})

금액과 일정은 상담 신청을 받은 뒤 견적서로 안내합니다.

맞춤 제작과 사이트 빌더, 워드프레스의 차이와 계약 전에 확인할 것은 [홈페이지 제작 업체 고르는 법](${url("/knowledge/choose-builder")})에 정리했습니다.

## 3D 홈페이지 제작

스크롤에 따라 장면이 바뀌는 브랜드 3D 홈페이지와 인테리어 공간 3D 뷰어, 가구나 중문을 고객이 직접 구성하고 견적을 받는 3D 컨피규레이터를 만듭니다. 고객이 고른 구성은 품목과 금액이 채워진 견적서로 거래장부에 작성되고, 운영 중인 홈페이지(아임웹, 카페24, 워드프레스)에 연동합니다. 원본 소스와 3D 원본 파일은 고객에게 드립니다. 화면: [3D 웹](${url("/3d")}), 구현 범위와 진행 절차: [3D 홈페이지 제작 안내](${url("/knowledge/3d-web")})

## 위키

홈페이지 화면 부품, 디자인 용어, 운영 용어를 와이어프레임과 요청 문장, 넘겨받을 때 확인할 것으로 정리한 문서 공간입니다. 자세히: [위키](${url("/knowledge")}), [용어](${url("/knowledge/terms")}), [점검표](${url("/knowledge/checklists")}), [디자인](${url("/knowledge/design")}), [개발](${url("/knowledge/dev")}), [한국 웹 30년](${url("/knowledge/history")}), [운영과 유지보수](${url("/knowledge/ops")}), [데이터](${url("/knowledge/data")})

주제별 문서 목록:

${topics().map((t) => `- [${plain(t.label)}](${url(`/knowledge/${t.id}`)}): ${plain(t.desc)}`).join("\n")}
- [화면 예시](${url("/knowledge/screens")}): 페이지 종류별 와이어프레임
- [운영 노트](${url("/knowledge/notes")}): 실제 사례와 점검 글 목록

위키 문서(차트와 연표, 출처, 넘겨받을 때 확인 사항, 곰파트너 전망이 들어 있습니다):

${trendDocs.map((d) => `- [${plain(d.title)}](${url(d.href)}): ${plain(d.desc)}`).join("\n")}

용어 문서(화면 부품과 운영 용어의 형태, 적용 사례, 와이어프레임, 업체와 AI에 요청하는 문장):

${termGroups.map((g) => `- [${plain(g.title)}](${url(termHref(g))}): ${g.terms.map((t) => plain(t.name)).join(", ")}`).join("\n")}

## 운영 노트

운영과 유지보수, 보안 경보 대응을 실제 인수 경험으로 정리한 글입니다.

${insights.map((n) => `- [${plain(n.title)}](${url(`/insight/${n.slug}`)}) (${n.date}): ${plain(n.summary)}`).join("\n")}

## 일하는 원칙

${principles.map((p) => `- ${plain(p.title)}: ${plain(p.body)}`).join("\n")}
- 경력 확인: 공공기관, 대학, 기업 홈페이지와 앱 제작, 운영 경력. 요청 시 한국소프트웨어산업협회 소프트웨어기술자 경력증명서로 확인
- 포트폴리오: 사이트의 포트폴리오는 상담 때 보여 드리는 업종별 화면 견본입니다. 고객에게 납품한 결과물은 비밀유지 원칙에 따라 고객 동의 없이 공개하지 않으며, 상담 때 경력증명서와 함께 설명합니다.
- 금액 기준: 유지보수(문구, 이미지 수정, 오류 수정)는 내용을 확인한 뒤 금액을 먼저 안내합니다. 유지관리(월 계약)와 홈페이지 제작은 범위를 확인한 뒤 견적서로 금액을 드립니다. 다른 업체 가격을 비교한 운영 노트의 금액은 곰파트너 가격이 아닙니다.

## 자주 묻는 질문

${faq.map((f) => `- ${plain(f.q)} ${plain(f.a)}`).join("\n")}

## Optional

- [공지사항과 이벤트](${url("/notice")})
- [개인정보처리방침](${url("/privacy")})
`;

  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
