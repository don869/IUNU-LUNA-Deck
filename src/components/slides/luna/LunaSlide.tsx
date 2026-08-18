import { ReactNode } from "react";
import SlideLayout from "../SlideLayout";
import IUNULogo from "../IUNULogo";

// =============================================================================
// "What LUNA Does" showcase, shared building blocks (IUNU dark style).
// =============================================================================

function LunaHeader({ label }: { label?: string }) {
  return (
    <div className="flex items-center justify-between mb-[38px] animate-fade-in">
      <div className="flex items-center gap-[16px]">
        <IUNULogo size={28} maxWidth={104} />
        <span className="text-slide-cream/25 text-[20px]">·</span>
        <span className="font-display font-semibold text-[18px] tracking-[0.14em] uppercase text-slide-cream/80">
          LUNA
        </span>
      </div>
      <span className="font-display text-[13px] tracking-[0.32em] text-slide-cream/40 uppercase">
        {label ?? "What LUNA Does"}
      </span>
    </div>
  );
}

export function LunaKicker({ children }: { children: ReactNode }) {
  return (
    <p className="font-display text-[20px] tracking-[0.3em] text-slide-amber uppercase mb-[22px] animate-fade-in">
      {children}
    </p>
  );
}

export function LunaTitle({ children }: { children: ReactNode }) {
  return (
    <h2 className="font-display font-bold text-[58px] leading-[1.06] text-slide-cream animate-fade-in-up max-w-[1560px]">
      {children}
    </h2>
  );
}

export function LunaLead({ children }: { children: ReactNode }) {
  return (
    <p
      className="text-[26px] leading-[1.5] text-slide-cream/75 mt-[22px] max-w-[1320px] animate-fade-in-up"
      style={{ animationDelay: "0.1s" }}
    >
      {children}
    </p>
  );
}

export function PageNum({ n }: { n: string }) {
  return (
    <div className="absolute bottom-[40px] right-[100px] font-display text-[14px] tracking-[0.3em] text-slide-cream/30 uppercase">
      {n}
    </div>
  );
}

export function LunaSlide({
  kicker,
  page,
  label,
  children,
}: {
  kicker?: string;
  page?: string;
  label?: string;
  children: ReactNode;
}) {
  return (
    <SlideLayout>
      <div className="flex flex-col h-full px-[100px] py-[64px] max-w-[1780px] mx-auto">
        <LunaHeader label={label} />
        <div className="flex-1 flex flex-col justify-center min-h-0">
          {kicker && <LunaKicker>{kicker}</LunaKicker>}
          {children}
        </div>
      </div>
      {page && <PageNum n={page} />}
    </SlideLayout>
  );
}

// Big number stat -----------------------------------------------------------
export function Stat({ v, l, tone = "amber" }: { v: ReactNode; l: ReactNode; tone?: "amber" | "cream" }) {
  return (
    <div className="rounded-[14px] border border-slide-cream/10 bg-slide-cream/[0.02] p-[28px] animate-fade-in-up">
      <p className={`font-display font-bold text-[46px] leading-[1.0] mb-[10px] ${tone === "amber" ? "text-gradient-amber" : "text-slide-cream"}`}>{v}</p>
      <p className="text-[17px] leading-[1.35] text-slide-cream/70">{l}</p>
    </div>
  );
}

// Icon feature card ---------------------------------------------------------
export function Feature({
  icon,
  title,
  desc,
  delay = 0,
}: {
  icon: ReactNode;
  title: ReactNode;
  desc: ReactNode;
  delay?: number;
}) {
  return (
    <div
      className="rounded-[14px] border border-slide-cream/10 bg-slide-cream/[0.02] p-[26px] animate-fade-in-up"
      style={{ animationDelay: `${delay}s` }}
    >
      <div className="w-[46px] h-[46px] rounded-[11px] bg-slide-amber/12 flex items-center justify-center text-slide-amber mb-[16px]">
        {icon}
      </div>
      <p className="font-display text-[23px] text-slide-cream mb-[8px] leading-[1.15]">{title}</p>
      <p className="text-[17px] leading-[1.42] text-slide-cream/70">{desc}</p>
    </div>
  );
}

// Framed product screenshot -------------------------------------------------
export function Shot({
  src,
  alt,
  caption,
  className = "",
}: {
  src: string;
  alt: string;
  caption?: ReactNode;
  className?: string;
}) {
  return (
    <figure className={`animate-fade-in-up ${className}`}>
      <div className="rounded-[14px] overflow-hidden border border-slide-cream/12 bg-slide-dark-surface shadow-[0_24px_70px_rgba(0,0,0,0.5)]">
        <img src={src} alt={alt} className="w-full h-full object-cover block" />
      </div>
      {caption && (
        <figcaption className="mt-[12px] text-[15px] text-slide-cream/50 font-display tracking-[0.02em]">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
