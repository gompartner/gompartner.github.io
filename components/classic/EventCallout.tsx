import Link from "next/link";
import { ArrowRight } from "lucide-react";

// 12-02 제작, 유지보수 판 안의 이벤트 칸(사용자 "제작하고 여기에 넣어야지?").
// 머리글 위 이벤트 띠(PromoBar)는 눈에 띄게 노랑으로 키웠고, 판 안 칸은 그 톤을 반복하지 않는다(사용자 "띠랑 같은 톤 말고, 텍스트만 있으니 느낌 다르다, 다른 느낌으로").
// 그래서 판과 같은 어두운 카드 안에 이벤트 쿠폰 그림을 작게 넣고, 노랑은 EVENT 꼬리표와 화살표에만 쓴다. 자세한 조건은 공지 이벤트 글로 보낸다.
// 이벤트가 끝나면 넣은 자리에서 지운다.
const CSS = `
.gpe{display:flex;align-items:center;gap:16px;padding:12px 18px 12px 12px;border-radius:22px;border:1px solid rgba(255,255,255,.14);background:#121722;color:#fff;transition:border-color .2s,transform .2s}
.gpe:hover{border-color:rgba(254,229,0,.7);transform:translateY(-2px)}
.gpe-img{position:relative;width:84px;height:84px;flex:none;border-radius:14px;overflow:hidden;box-shadow:0 8px 20px rgba(0,0,0,.35);transform:rotate(-4deg);transition:transform .3s}
.gpe:hover .gpe-img{transform:rotate(0) scale(1.04)}
.gpe-img img{width:100%;height:100%;object-fit:cover;display:block}
.gpe-tag{display:inline-flex;align-items:center;gap:5px;height:20px;padding:0 8px;border-radius:999px;background:rgba(254,229,0,.14);color:#FEE500;font:800 11px/1 system-ui,sans-serif;letter-spacing:.1em}
.gpe-tag:before{content:"";width:6px;height:6px;border-radius:50%;background:#FEE500;box-shadow:0 0 0 3px rgba(254,229,0,.25)}
.gpe-t{margin-top:7px;font-size:17px;font-weight:800;letter-spacing:-.03em;line-height:1.35;word-break:keep-all}
.gpe-s{margin-top:3px;font-size:14px;color:#aab2bf;word-break:keep-all}
.gpe-go{margin-left:auto;flex:none;display:inline-flex;align-items:center;justify-content:center;width:38px;height:38px;border-radius:50%;background:#FEE500;color:#15171c;font-weight:900;transition:transform .2s}
.gpe:hover .gpe-go{transform:translateX(3px)}
@media (max-width:520px){.gpe-img{width:68px;height:68px}.gpe-go{width:32px;height:32px}}
@media (min-width:768px){.gpe-t{font-size:19px}}
`;

export function EventCallout({ title, sub, href, img, className = "" }: { title: string; sub: string; href: string; img: string; className?: string }) {
  return (
    <>
      <style>{CSS}</style>
      <Link href={href} className={`gpe keep-light ${className}`} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})}>
        <span className="gpe-img">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={img} alt="" width={84} height={84} loading="lazy" decoding="async" />
        </span>
        <span className="min-w-0">
          <span className="gpe-tag">진행 중 이벤트</span>
          <span className="gpe-t block">{title}</span>
          <span className="gpe-s block">{sub}</span>
        </span>
        <span className="gpe-go" aria-hidden>
          <ArrowRight size={18} strokeWidth={2.6} />
        </span>
      </Link>
    </>
  );
}
