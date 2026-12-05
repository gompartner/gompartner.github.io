// 12-03 대표 "메인에 3D 마을은 /3d 위로 옮기고 시즌으로", 12-04 "트리 달고 크리스마스까지, 지금 화면(제작 사례 기기)은 평소에":
// 시즌 기간에만 메인 첫 화면 오른쪽이 시즌 장면(트리)이 되고, 기간이 지나면 평소 화면(WorksWindow)으로 저절로 돌아간다.
// 기간은 한국 시간 기준 날짜로 판단한다(빌드한 날이 아니라 보는 날). 다시 배포하지 않아도 12월 26일부터 평소 화면
export interface SeasonItem {
  /** 시작과 끝(월-일, 끝 날 포함) */
  from: string;
  to: string;
  /** 시즌 장면 아래 인사 한 줄 */
  title: string;
}

// 12-05 밤: 밝은 화면에서 흐려 보여 한때 내렸다가(대표 "그럼 트리 내려야지"), 밝은 화면용 그리기를 완성해 다시 걸었다(SeasonWindow 의 light 분기)
export const seasons: SeasonItem[] = [{ from: "12-01", to: "12-25", title: "Merry Christmas" }];

/** 지금(한국 시간) 걸려 있는 시즌. 없으면 null */
export function activeSeason(now = Date.now()): SeasonItem | null {
  const d = new Date(now + 9 * 3600 * 1000);
  const md = `${String(d.getUTCMonth() + 1).padStart(2, "0")}-${String(d.getUTCDate()).padStart(2, "0")}`;
  return seasons.find((s) => s.from <= md && md <= s.to) ?? null;
}
