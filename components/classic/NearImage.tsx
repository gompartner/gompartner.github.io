"use client";

import Image, { type ImageProps } from "next/image";
import { useEffect, useRef, useState } from "react";

// 11-30 속도 개선: 브라우저 기본 지연 로딩(loading=lazy)은 화면 아래 1~2화면 거리까지 미리 받아
// 메인 첫 화면과 함께 아래쪽 작업 그림(약 77KB)까지 받았다. 화면에 300px 가까워졌을 때만 그림을 싣는다.
export function NearImage(props: ImageProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      setNear(true);
      io.disconnect();
    }, { rootMargin: "300px 0px" });
    io.observe(el);
    // 11-30 화면 전체 캡처나 링크로 건너뛸 때 그림 칸이 비어 보이지 않게, 첫 화면을 다 그린 뒤(로드 후 2초)에는 스크롤과 상관없이 싣는다
    let timer = 0;
    const late = () => { timer = window.setTimeout(() => { setNear(true); io.disconnect(); }, 2000); };
    if (document.readyState === "complete") late();
    else window.addEventListener("load", late, { once: true });
    return () => {
      io.disconnect();
      window.removeEventListener("load", late);
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <span ref={ref} className="absolute inset-0 block">
      {near && <Image loading="eager" {...props} />}
    </span>
  );
}
