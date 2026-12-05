"use client";
import { useSyncExternalStore } from "react";
import { activeSeason } from "@/data/classic/season";
import { SeasonSnow, SeasonWindow } from "@/components/classic/SeasonWindow";
import { WorksWindow } from "@/components/classic/WorksWindow";

// 12-04 메인 첫 화면 오른쪽: 시즌 기간(12-01~12-25)에는 트리, 평소에는 제작 사례 기기 화면(12-05 Build, Run, Care 장면을 만들었다가 대표 "7월에 만든 것과 큰 차이가 없네"로 올리지 않음).
// 정적 파일이라 처음 그림은 빌드한 날 기준이고, 브라우저에서 보는 날(한국 시간)로 다시 맞춘다
// 서버 그림과 처음 붙일 때(hydration)는 빌드한 시각(next.config의 NEXT_PUBLIC_BUILD_AT)으로 같은 값을 써야 어긋나지 않는다
const BUILT = activeSeason(Number(process.env.NEXT_PUBLIC_BUILD_AT) || undefined) !== null;
const subscribe = () => () => {};
// 주소에 ?season=off 를 붙이면 시즌 중에도 평소 화면(공유 미리보기 그림을 찍을 때, scripts/page-cards.mjs)
const onNow = () => activeSeason() !== null && !/[?&]season=off/.test(location.search);
const useSeasonOn = () => useSyncExternalStore(subscribe, onNow, () => BUILT);

/** 시즌 동안 첫 화면 전체에 내리는 눈(HeroBuild 바탕 자리에 둔다) */
export function HeroSnow() {
  return useSeasonOn() ? <SeasonSnow /> : null;
}

export function HeroSide({ style }: { style?: React.CSSProperties }) {
  if (useSeasonOn())
    return (
      // 트리는 틀 없이 크게, 글자 뒤에 깐다(휴대폰에서는 위로 끌어올려 제목과 겹친다)
      <div className="gp-fade relative order-4 mt-6 -z-[5] max-lg:-mt-56 lg:order-none lg:-my-16" style={style}>
        <SeasonWindow />
      </div>
    );
  return (
    <div className="gp-fade relative order-4 mt-10 lg:order-none lg:mt-0" style={style}>
      <WorksWindow />
    </div>
  );
}
