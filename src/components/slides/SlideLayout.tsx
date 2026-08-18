import { ReactNode } from "react";
import { useBrand } from "@/lib/brand";
import vbAccentStripe from "@/assets/vb-forum/accent-stripe.png.asset.json";


interface SlideLayoutProps {
  children: ReactNode;
  backgroundImage?: string;
  overlay?: "dark" | "side" | "none";
  className?: string;
  anchor?: string;
}

export default function SlideLayout({ children, backgroundImage, overlay = "dark", className = "", anchor }: SlideLayoutProps) {
  // Get viewer email from sessionStorage for watermark
  const viewerEmail = typeof window !== "undefined" ? sessionStorage.getItem("deck_viewer_email") : null;
  const brand = useBrand();
  const isVB = brand.key === "vb";


  return (
    <div className={`relative w-full h-full overflow-hidden bg-slide-dark ${className}`}>
      {backgroundImage && (
        <img
          src={backgroundImage}
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
        />
      )}
      {overlay === "dark" && backgroundImage && (
        <div className="absolute inset-0 gradient-dark-overlay" />
      )}
      {overlay === "side" && backgroundImage && (
        <div className="absolute inset-0 gradient-side-overlay-enhanced" />
      )}
      {!backgroundImage && (
        <div className="absolute inset-0 slide-ambient-glow" />
      )}
      {backgroundImage && (
        <div className="absolute inset-0 gradient-bottom-vignette" />
      )}
      {isVB && (
        <img
          src={vbAccentStripe.url}
          alt=""
          aria-hidden
          className="absolute inset-y-0 right-0 z-[1] w-[96px] object-cover pointer-events-none"
        />
      )}
      <div className="relative z-10 w-full h-full">
        {children}
      </div>
      {isVB && (
        <div className="absolute top-[28px] right-[32px] z-30 pointer-events-none flex items-center gap-[10px] bg-white/95 rounded-[10px] px-[14px] py-[8px] shadow-[0_2px_10px_rgba(27,58,87,0.08)] ring-1 ring-[hsl(205_25%_88%)]">
          <img src={brand.logoUrl} alt="VB Greenhouses" className="h-[36px] w-auto object-contain" />
        </div>
      )}

      <span className="absolute bottom-[20px] right-[32px] z-20 font-display text-[13px] tracking-[0.25em] text-slide-cream/20 select-none uppercase">
        Confidential
      </span>
      {anchor && (
        <div className="absolute bottom-[52px] left-1/2 -translate-x-1/2 z-20 max-w-[78%] pointer-events-none">
          <p className="font-display italic text-[15px] leading-[1.4] text-slide-cream/35 text-center tracking-[0.02em]">
            “{anchor}”
          </p>
        </div>
      )}
      {viewerEmail && (
        <span
          className="absolute bottom-[20px] left-[32px] z-20 font-display text-[13px] tracking-[0.1em] text-slide-cream/15 select-none pointer-events-none"
          style={{ userSelect: "none", WebkitUserSelect: "none" }}
        >
          {viewerEmail}
        </span>
      )}
    </div>
  );
}