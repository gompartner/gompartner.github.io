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
    return () => io.disconnect();
  }, []);

  return (
    <span ref={ref} className="absolute inset-0 block">
      {near && <Image {...props} />}
    </span>
  );
}
