// 인사이트(/insight). 영역별로 이어지는 묶음 글.
// 11-30 글이 늘어도 관리되게 한 편을 파일 하나로 나눴다(사용자 "글감이 늘어나면 관리 가능해?"): data/classic/insights/<slug>.json
// 새 글은 그 폴더에 json 하나를 더하면 빌드에 들어간다. 목록 순서는 공개일, 묶음(SERIES 순서), 편 번호 순이다.
// 11-02 운영과 유지보수 15편부터. 목차는 01_Work/01_Active/곰파트너-마케팅/아티클/목차-운영과-유지보수.md
// 재료는 실제 경력의 익명 장면만 쓴다. 지어낸 사례 금지, 기관명과 현 직장 단서 금지.
import fs from "node:fs";
import path from "node:path";

export interface InsightBlock {
  h?: string;
  p?: string[];
  /** 굵은 머리말과 설명. 순서가 있는 목록 */
  steps?: { b: string; t: string }[];
  /** 표가 있으면 p는 표 아래에 나온다. 표 위에 둘 글은 앞 블록으로 나눈다 */
  table?: { head: string[]; rows: string[][] };
  /** 명령과 출력 인용(실측 그대로) */
  code?: string;
}

export interface Insight {
  slug: string;
  /** YYYY-MM-DD */
  date: string;
  /** 공개 뒤 본문을 고친 날(최종 수정일). 없으면 date */
  updated?: string;
  series: string;
  /** 묶음 안 순서 */
  no: number;
  title: string;
  /** 목록과 검색 설명에 쓰는 한 줄 요약 */
  summary: string;
  /** 검색, 공유 설명(80자 이내). 요약이 길어 80자에서 문장 중간이 잘리는 글에만 적는다. 화면에는 나오지 않는다 */
  metaDescription?: string;
  blocks: InsightBlock[];
  /** 다음 편 예고 한두 문장 */
  next?: string;
  /** 기술 블로그(gompartner.tistory.com)로 옮긴 글의 새 주소. 있으면 검색 대표 주소(canonical)를 그쪽으로 넘기고 글 위에 옮겼다는 줄을 보인다(12-05) */
  movedTo?: string;
  /** 글 끝에 잇는 유지보수 메뉴 */
  service: { href: string; label: string };
  /** 대표 이미지 1200x630. 공유 미리보기, 구글 디스커버, 구조화 데이터용. 새 글을 넣으면 node scripts/insight-cards.mjs 로 만든다 */
  image: { src: string; alt: string };
}

// 예약 공개: date가 오늘(한국 시간) 이후인 글은 빌드에서 뺀다. 배포 워크플로가 매일 09:15에 다시 빌드한다. 개발 서버에서는 모두 보인다.
const todayKst = new Date(Date.now() + 9 * 3600_000).toISOString().slice(0, 10);

/** 묶음 순서. 새 묶음을 시작하면 끝에 더한다 */
const SERIES = ["업체 선정", "운영과 유지보수", "보안 경보", "관리 비용", "AI로 만든 서비스 운영", "해외와 국내 동향"];
const DIR = path.join(process.cwd(), "data/classic/insights");
const rank = (s: string) => (SERIES.includes(s) ? SERIES.indexOf(s) : SERIES.length);

const allInsights: Insight[] = fs
  .readdirSync(DIR)
  .filter((f) => f.endsWith(".json"))
  .map((f) => {
    const n = JSON.parse(fs.readFileSync(path.join(DIR, f), "utf8")) as Insight;
    if (`${n.slug}.json` !== f) throw new Error(`insights/${f}: 파일 이름과 slug가 다릅니다`);
    return n;
  })
  .sort((a, b) => a.date.localeCompare(b.date) || rank(a.series) - rank(b.series) || a.no - b.no);

/** 예약된 다음 편(아직 공개 전)의 공개일. 글 끝 "다음 편"에 날짜만 보여 준다 */
export const scheduledNext = (series: string, no: number) => {
  const x = allInsights.find((n) => n.series === series && n.no === no);
  return x && x.date > todayKst ? x.date : null;
};

export const insights = allInsights.filter(
  (n) => process.env.NODE_ENV === "development" || n.date <= todayKst,
);

/** 읽는 시간(분). 한글 본문 1분에 500자 기준 */
export const readMinutes = (n: Insight) => {
  const text = n.blocks
    .flatMap((b) => [
      b.h ?? "",
      ...(b.p ?? []),
      ...(b.steps ?? []).flatMap((s) => [s.b, s.t]),
      ...(b.table?.rows.flat() ?? []),
    ])
    .join("");
  return Math.max(1, Math.round(text.replace(/\s/g, "").length / 500));
};

export const insightBySlug = (slug: string) =>
  insights.find((n) => n.slug === slug);
