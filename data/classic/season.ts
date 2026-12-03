// 12-03 대표 "메인에 3D 마을은 /3d 위로 옮기고 시즌으로": 메인 첫 화면 오른쪽 창에 그달 시즌 그림을 건다.
// 12-04 대표 "랜딩 빼고, 그냥 메리 크리스마스만": 시즌 랜딩과 상품 문구는 접고, 캔버스로 그리는 트리(SeasonWindow)와 인사 한 줄만.
export interface SeasonItem {
  /** 걸어 두는 달(1~12). 지금 달과 같은 것을 고르고, 없으면 가장 최근 것 */
  months: number[];
  /** 창 아래 인사 한 줄 */
  title: string;
}

export const seasons: SeasonItem[] = [{ months: [12], title: "Merry Christmas" }];

export function currentSeason(now = new Date()): SeasonItem {
  const m = now.getMonth() + 1;
  return seasons.find((s) => s.months.includes(m)) ?? seasons[seasons.length - 1];
}
