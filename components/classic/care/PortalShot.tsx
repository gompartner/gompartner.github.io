// 12-05 월 유지관리 고객에게 주는 고객 화면(my.gompartner.co.kr)의 그림. 유지보수 판과 메인의 관리 칸이 함께 쓴다.
// 그림은 실제 화면 파일에 예시 자료를 넣어 찍은 것(scripts/company-portal-shot.mjs)이라 "예시 화면" 표시를 붙인다
export function PortalShot({ className = "" }: { className?: string }) {
  return (
    <div className={`relative pb-[7%] pl-[9%] ${className}`}>
      <span className="block overflow-hidden rounded-[12px] bg-[#151922] shadow-[0_0_0_1px_rgba(255,255,255,.1),0_30px_70px_-20px_rgba(0,0,0,.7)]">
        <span className="flex h-8 items-center gap-1.5 border-b border-white/8 px-3">
          <span aria-hidden className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span aria-hidden className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span aria-hidden className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="ml-2 truncate text-[12px] text-[#8a94a6]">my.gompartner.co.kr</span>
        </span>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/care/portal-pc.jpg?v=1205" alt="곰파트너 고객 화면 예시. 사이트 상태와 이번 달 숫자, 만료일, 요청 내역" loading="lazy" className="block aspect-[16/10] w-full object-cover object-left-top" />
      </span>
      <span className="absolute bottom-0 left-0 block w-[23%] rounded-[18px] bg-[#0b0d12] p-[1.1%] shadow-[0_0_0_1px_rgba(255,255,255,.16),0_24px_50px_-10px_rgba(0,0,0,.8)]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/care/portal-m.jpg?v=1205" alt="" loading="lazy" className="block aspect-[9/19] w-full rounded-[13px] object-cover object-top" />
      </span>
      <span className="absolute right-3.5 top-11 rounded-full bg-white px-3 py-1 text-[13px] font-[800] text-[#0b0d12] shadow-[0_6px_18px_rgba(0,0,0,.35)]">예시 화면</span>
    </div>
  );
}
