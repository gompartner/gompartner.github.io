"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";

// 12-02 머리글 위 이벤트 띠. 원페이지 무료 제작 1곳(채널 추가와 후기 세 곳 조건)을 알리고 이벤트 게시판으로 보낸다(사용자 "조건 달린 무료나 할인").
// 참고: 아임웹, 카페24, 크몽 상단 띠(한 줄 문구, 강조 숫자, 받기 버튼, 닫기). 사이트 색 규칙대로 흰 띠, 검은 글자, 검은 버튼.
// 닫으면 7일 동안 다시 안 보인다(이 브라우저에만). 1곳이 차면 ON을 false로 바꾸고 data/classic/notices.ts 의 이벤트 끝 날짜를 그날로 고친다.
const ON = true;
const COUPON_URL = "/notice?c=event";
const KEY = "gp-promo-1202-closed";
const WEEK = 7 * 24 * 60 * 60 * 1000;

export function PromoBar() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    let closedAt = 0;
    try {
      closedAt = Number(localStorage.getItem(KEY) ?? 0);
    } catch {}
    setShow(Date.now() - closedAt > WEEK);
  }, []);

  if (!ON || !show) return null;

  const close = () => {
    setShow(false);
    try {
      localStorage.setItem(KEY, String(Date.now()));
    } catch {}
  };

  return (
    <div className="relative border-b border-[#e3e5ea] bg-white text-[#15171c]">
      <div className="mx-auto flex min-h-[48px] max-w-[1200px] items-center justify-center gap-3 py-2 pl-4 pr-12 text-[14px] sm:gap-4 sm:text-[15px]">
        <span className="shrink-0 rounded-full border border-[#15171c] px-2.5 py-0.5 text-[12px] font-bold sm:text-[13px]">1곳 모집</span>
        <p className="min-w-0 font-semibold leading-snug">
          <span className="hidden sm:inline">채널 추가하고 후기 남기면 원페이지 홈페이지 무료 제작</span>
          <span className="sm:hidden">후기 쓰면 원페이지 무료 제작</span>
        </p>
        <a
          href={COUPON_URL}
          className="shrink-0 rounded-full bg-[#15171c] px-3.5 py-1.5 text-[13px] font-bold text-white hover:bg-black sm:text-[14px]"
        >
          이벤트 보기
        </a>
      </div>
      <button
        type="button"
        onClick={close}
        aria-label="이벤트 안내 닫기"
        className="absolute right-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full text-[#6a7180] hover:bg-[#f2f3f5]"
      >
        <X size={18} aria-hidden />
      </button>
    </div>
  );
}
