import { useState, useEffect, useRef } from "react";
import { ChevronUp } from "lucide-react";
import DeckGate from "@/components/DeckGate";
import { cronosSlides as ngmaSlides } from "@/components/slides/luna/lunaSlides";

type SlideEntry = { component: React.ComponentType; label: string };

interface MobileNgmaDeckProps {
  slides?: SlideEntry[];
  deckKey?: string;
  deckTitle?: string;
}


function MobileSlideCard({
  SlideComponent,
  label,
  index,
  total,
}: {
  SlideComponent: React.ComponentType;
  label: string;
  index: number;
  total: number;
}) {
  const [dims, setDims] = useState({ w: 0, h: 0 });

  useEffect(() => {
    const update = () => setDims({ w: window.innerWidth, h: window.innerHeight });
    update();
    window.addEventListener("resize", update);
    window.addEventListener("orientationchange", update);
    return () => {
      window.removeEventListener("resize", update);
      window.removeEventListener("orientationchange", update);
    };
  }, []);

  const isTablet = dims.w >= 700;
  const availH = Math.max(320, dims.h - (isTablet ? 96 : 140));
  const availW = Math.max(240, dims.w - (isTablet ? 32 : 24));
  const scale = dims.w > 0
    ? isTablet
      ? Math.min(availW / 1920, availH / 1080)
      : Math.min(availW / 1080, availH / 1920)
    : 0.2;
  const visibleW = (isTablet ? 1920 : 1080) * scale;
  const visibleH = (isTablet ? 1080 : 1920) * scale;
  const slideTransform = isTablet
    ? `translate(-50%, -50%) scale(${scale})`
    : `translate(-50%, -50%) rotate(90deg) scale(${scale})`;

  return (
    <section
      className={`min-h-screen flex flex-col items-center snap-start ${isTablet ? "justify-start pt-4" : "justify-center py-4"}`}
      style={{ scrollSnapAlign: "start" }}
    >
      <div
        className="relative overflow-hidden rounded-xl border border-[hsl(var(--slide-warm-gray)/0.2)] bg-[hsl(var(--slide-dark))]"
        style={{ width: visibleW, height: visibleH }}
      >
        <div
          className="slide-content absolute top-1/2 left-1/2"
          style={{
            width: 1920,
            height: 1080,
            transform: slideTransform,
            transformOrigin: "center center",
          }}
        >
          <SlideComponent />
        </div>
      </div>
      <div className="flex items-center gap-2 mt-3 px-2">
        <span className="text-[11px] font-display text-[hsl(var(--slide-cream)/0.4)] tracking-wider">
          {index + 1}/{total}
        </span>
        <span className="text-[11px] font-display text-[hsl(var(--slide-cream)/0.6)]">{label}</span>
      </div>
    </section>
  );
}

export default function MobileNgmaDeck({
  slides = ngmaSlides,
  deckKey = "ngma",
  deckTitle = "IUNU LUNA · What It Does",
}: MobileNgmaDeckProps = {}) {
  const [hasAccess, setHasAccess] = useState(false);
  const [accessChecked, setAccessChecked] = useState(false);
  const [viewerId, setViewerId] = useState<string | null>(null);

  const [showBackToTop, setShowBackToTop] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const validateAccess = async () => {
      if (
        import.meta.env.DEV &&
        typeof window !== "undefined" &&
        (new URLSearchParams(window.location.search).get("e2e") === "1" ||
          sessionStorage.getItem("e2e_bypass") === "1")
      ) {
        setViewerId("e2e-test");
        setHasAccess(true);
        setAccessChecked(true);
        return;
      }

      // Standalone gate: trust the sessionStorage the gate wrote.
      const storedId = sessionStorage.getItem("deck_viewer_id");
      const storedEmail = sessionStorage.getItem("deck_viewer_email");
      if (storedId && storedEmail) {
        setViewerId(storedId);
        setHasAccess(true);
      }
      setAccessChecked(true);
    };
    validateAccess();
  }, []);

  useEffect(() => {
    if (!viewerId || !hasAccess) return;
    // View logging is disabled until a Supabase project is connected in Lovable.
  }, [viewerId, hasAccess, deckKey]);


  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const handler = () => setShowBackToTop(el.scrollTop > 800);
    el.addEventListener("scroll", handler, { passive: true });
    return () => el.removeEventListener("scroll", handler);
  }, [hasAccess]);

  if (!accessChecked) {
    return (
      <div className="min-h-screen bg-[hsl(var(--slide-dark))] flex items-center justify-center">
        <div className="text-[hsl(var(--slide-cream)/0.3)] font-display">Loading...</div>
      </div>
    );
  }

  if (!hasAccess) {
    return (
      <DeckGate
        deckKey={deckKey}
        onAccessGranted={(id) => {
          setViewerId(id);
          setHasAccess(true);
        }}
      />
    );
  }

  const brand = deckKey === "vb" ? "VB" : "IUNU";

  return (
    <div ref={scrollRef} className="h-screen overflow-y-auto bg-[hsl(var(--slide-dark))] overscroll-none">
      <div className="sticky top-0 z-50 bg-[hsl(var(--slide-dark)/0.9)] backdrop-blur-lg border-b border-[hsl(var(--slide-warm-gray)/0.15)] px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="font-display font-bold text-[hsl(var(--slide-cream))] tracking-[0.15em] text-sm">
            {brand}
          </span>
          <span className="text-[hsl(var(--slide-cream)/0.4)] text-xs">{deckTitle}</span>
        </div>
        <span className="text-[hsl(var(--slide-cream)/0.3)] text-xs font-display">
          {slides.length} slides
        </span>
      </div>

      <div className="snap-y snap-mandatory">
        {slides.map((s, i) => (
          <MobileSlideCard
            key={i}
            SlideComponent={s.component}
            label={s.label}
            index={i}
            total={slides.length}
          />
        ))}
      </div>

      {showBackToTop && (
        <button
          onClick={() => scrollRef.current?.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-6 right-6 z-50 w-10 h-10 rounded-full bg-[hsl(var(--slide-amber))] text-[hsl(var(--slide-dark))] flex items-center justify-center shadow-lg transition-opacity"
        >
          <ChevronUp className="w-5 h-5" />
        </button>
      )}
    </div>
  );
}

