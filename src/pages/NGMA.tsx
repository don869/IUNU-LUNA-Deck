import { useState, useEffect, useCallback, useRef } from "react";
import { ChevronLeft, ChevronRight, Maximize2, Grid3X3 } from "lucide-react";
import DeckGate from "@/components/DeckGate";
import MobileNgmaDeck from "@/components/MobileNgmaDeck";
import { supabase } from "@/integrations/supabase/client";
import { useIsMobile } from "@/hooks/use-mobile";
import ScaledSlide from "@/components/slides/ScaledSlide";
import ExportNgmaPDF from "@/components/ExportNgmaPDF";
import ExportPPTX from "@/components/ExportPPTX";
import { cronosSlides } from "@/components/slides/luna/lunaSlides";

type SlideEntry = { component: React.ComponentType; label: string };

const DOWNLOAD_DOMAINS = new Set(["iunu.com", "vb.nl"]);
const DOWNLOAD_EMAILS = new Set(["oh@azura-group.com", "ochraibi@azura-group.com"]);

const canViewerDownload = (email: string | null) => {
  if (!email) return false;
  const normalized = email.trim().toLowerCase();
  if (DOWNLOAD_EMAILS.has(normalized)) return true;
  const domain = normalized.split("@").pop();
  return !!domain && DOWNLOAD_DOMAINS.has(domain);
};

interface NGMAProps {
  slides?: SlideEntry[];
  deckKey?: string;
  deckTitle?: string;
  pdfFilename?: string;
}

export default function NGMA({
  slides = cronosSlides,
  deckKey = "cronos",
  deckTitle = "IUNU LUNA · What It Does",
  pdfFilename,
}: NGMAProps = {}) {
  const isMobile = useIsMobile();
  const [isCompactViewport, setIsCompactViewport] = useState(() => {
    if (typeof window === "undefined") return false;
    // Only phone-sized touch devices should get the mobile deck.
    // Tablets (iPads) and small laptop windows keep the full presentation UI.
    const coarsePointer = window.matchMedia("(pointer: coarse)").matches;
    return coarsePointer && window.innerWidth < 768;
  });
  const [current, setCurrent] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showGrid, setShowGrid] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const [hasAccess, setHasAccess] = useState(false);
  const [accessChecked, setAccessChecked] = useState(false);
  const [viewerId, setViewerId] = useState<string | null>(null);
  const [viewerEmail, setViewerEmail] = useState<string | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const trackedSlides = useRef<Set<string>>(new Set());

  useEffect(() => {
    const updateCompactViewport = () => {
      const coarsePointer = window.matchMedia("(pointer: coarse)").matches;
      setIsCompactViewport(coarsePointer && window.innerWidth < 768);
    };

    updateCompactViewport();
    window.addEventListener("resize", updateCompactViewport);
    window.addEventListener("orientationchange", updateCompactViewport);
    return () => {
      window.removeEventListener("resize", updateCompactViewport);
      window.removeEventListener("orientationchange", updateCompactViewport);
    };
  }, []);

  // Admin check
  useEffect(() => {
    const checkAdmin = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      setIsAdmin(!!session);
    };
    checkAdmin();
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_e, session) => {
      setIsAdmin(!!session);
    });
    return () => subscription.unsubscribe();
  }, []);

  // Validate access
  useEffect(() => {
    const validateAccess = async () => {
      // DEV-only e2e bypass for screenshot regression tests
      if (
        import.meta.env.DEV &&
        typeof window !== "undefined" &&
        (new URLSearchParams(window.location.search).get("e2e") === "1" ||
          sessionStorage.getItem("e2e_bypass") === "1")
      ) {
        setViewerId("e2e-test");
        setViewerEmail("e2e@test.local");
        setHasAccess(true);
        setAccessChecked(true);
        return;
      }

      // Standalone gate: trust the sessionStorage the gate wrote. Re-enable
      // server-side validation once a Supabase project is connected in Lovable.
      const storedId = sessionStorage.getItem("deck_viewer_id");
      const storedEmail = sessionStorage.getItem("deck_viewer_email");
      if (storedId && storedEmail) {
        setViewerId(storedId);
        setViewerEmail(storedEmail);
        setHasAccess(true);
      }
      setAccessChecked(true);
    };
    validateAccess();
  }, []);

  const goTo = useCallback((idx: number) => {
    setCurrent(Math.max(0, Math.min(slides.length - 1, idx)));
    setShowGrid(false);
  }, [slides.length]);

  const next = useCallback(() => goTo(current + 1), [current, goTo]);
  const prev = useCallback(() => goTo(current - 1), [current, goTo]);

  // Cross-slide navigation via CustomEvent (e.g. "AI Strategy" button on title slide)
  useEffect(() => {
    const handler = (e: Event) => {
      const detail = (e as CustomEvent).detail as { label?: string; index?: number } | undefined;
      if (!detail) return;
      if (typeof detail.index === "number") return goTo(detail.index);
      if (detail.label) {
        const idx = slides.findIndex((s) => s.label === detail.label);
        if (idx >= 0) goTo(idx);
      }
    };
    window.addEventListener("deck-goto", handler);
    return () => window.removeEventListener("deck-goto", handler);
  }, [slides, goTo]);

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
    } else {
      document.exitFullscreen();
    }
  }, []);

  // Track view, prefixed with "NGMA:" so admin dashboard can distinguish
  useEffect(() => {
    if (!viewerId || !hasAccess) return;
    const key = `${deckKey}-${viewerId}-${current}`;
    if (trackedSlides.current.has(key)) return;
    trackedSlides.current.add(key);
    // View logging is disabled until a Supabase project is connected in Lovable.
  }, [current, viewerId, hasAccess, deckKey, slides]);

  useEffect(() => {
    const handler = () => setIsFullscreen(!!document.fullscreenElement);
    document.addEventListener("fullscreenchange", handler);
    return () => document.removeEventListener("fullscreenchange", handler);
  }, []);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTyping =
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        target instanceof HTMLSelectElement ||
        target?.isContentEditable;
      if (isTyping) return;

      if (e.key === "ArrowRight" || e.key === " ") { e.preventDefault(); next(); }
      if (e.key === "ArrowLeft") { e.preventDefault(); prev(); }
      if (e.key === "Escape" && showGrid) setShowGrid(false);
      if (e.key === "Escape" && isFullscreen) document.exitFullscreen();
      if (e.key === "f" || e.key === "F5") {
        e.preventDefault(); toggleFullscreen();
      }
      if (e.key === "g") setShowGrid(g => !g);
      if ((e.ctrlKey || e.metaKey) && (e.key === "p" || e.key === "s")) e.preventDefault();
    };
    const contextHandler = (e: MouseEvent) => e.preventDefault();
    window.addEventListener("keydown", handler);
    window.addEventListener("contextmenu", contextHandler);
    return () => {
      window.removeEventListener("keydown", handler);
      window.removeEventListener("contextmenu", contextHandler);
    };
  }, [next, prev, isFullscreen, showGrid, toggleFullscreen]);

  useEffect(() => {
    if (!isFullscreen) { setShowControls(true); return; }
    let timeout: NodeJS.Timeout;
    const handler = () => {
      setShowControls(true);
      clearTimeout(timeout);
      timeout = setTimeout(() => setShowControls(false), 2000);
    };
    handler();
    window.addEventListener("mousemove", handler);
    return () => { window.removeEventListener("mousemove", handler); clearTimeout(timeout); };
  }, [isFullscreen]);

  if (!accessChecked) {
    return (
      <div className="min-h-screen bg-[hsl(var(--slide-dark))] flex items-center justify-center">
        <div className="text-[hsl(var(--slide-cream)/0.3)] font-display">Loading...</div>
      </div>
    );
  }

  if (isMobile || isCompactViewport) return <MobileNgmaDeck slides={slides} deckKey={deckKey} deckTitle={deckTitle} />;

  if (!hasAccess) {
    return (
      <DeckGate
        deckKey={deckKey}
        onAccessGranted={(id, email) => {
          setViewerId(id);
          setViewerEmail(email);
          setHasAccess(true);
        }}
      />
    );
  }

  const SlideComponent = slides[current].component;
  const canDownload = isAdmin || deckKey === "vb" || canViewerDownload(viewerEmail);

  if (showGrid) {
    return (
      <div className={`min-h-screen bg-background p-8 ${isFullscreen ? "presentation-mode cursor-visible" : ""}`}>
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-display font-semibold text-foreground text-xl">{deckTitle} – All Slides</h2>
          <button onClick={() => setShowGrid(false)} className="text-muted-foreground hover:text-foreground text-sm font-display">
            ← Back to presentation
          </button>
        </div>
        <div className="grid grid-cols-4 gap-4">
          {slides.map((s, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              className={`relative aspect-video rounded-lg overflow-hidden border-2 transition-all hover:scale-[1.02] ${
                i === current ? "border-primary thumbnail-active" : "border-border"
              }`}
            >
              <div className="relative w-full h-full overflow-hidden">
                <ScaledSlide>
                  <s.component />
                </ScaledSlide>
              </div>
              <div className="absolute bottom-0 left-0 right-0 bg-background/80 backdrop-blur-sm px-3 py-1.5">
                <span className="text-xs font-display text-foreground">{i + 1}. {s.label}</span>
              </div>
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className={`h-screen flex flex-col ${isFullscreen ? "presentation-mode" : ""} ${isFullscreen && showControls ? "cursor-visible" : ""}`}>
      {(!isFullscreen || showControls) && (
        <div className={`flex items-center justify-between px-6 py-3 ${isFullscreen ? "absolute top-0 left-0 right-0 z-50 bg-background/50 backdrop-blur-md" : "bg-card border-b border-border"}`}>
          <div className="flex items-center gap-4">
            <span className="font-display font-bold text-foreground tracking-[0.15em] text-sm">{deckKey === "vb" ? "VB" : "IUNU"}</span>
            <span className="text-muted-foreground text-sm">{deckTitle}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-muted-foreground text-sm mr-4">
              {current + 1} / {slides.length}
            </span>
            {canDownload && <ExportNgmaPDF slides={slides} filename={pdfFilename} deckKey={deckKey} />}
            {canDownload && (
              <ExportPPTX
                slides={slides}
                filename={(pdfFilename ?? `${deckKey}-deck.pdf`).replace(/\.pdf$/i, ".pptx")}
                deckTitle={deckTitle}
                deckKey={deckKey}
              />
            )}
            <button
              onClick={() => setShowGrid(true)}
              className="p-2 rounded-md hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
              title="Grid view (G)"
            >
              <Grid3X3 className="w-4 h-4" />
            </button>
            <button
              onClick={toggleFullscreen}
              className="p-2 rounded-md hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
              title="Fullscreen (F)"
            >
              <Maximize2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      <div className="flex-1 flex relative overflow-hidden">
        {!isFullscreen && (
          <div className="w-[200px] border-r border-border bg-card overflow-y-auto p-3 space-y-2 flex-shrink-0">
            {slides.map((s, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                className={`w-full aspect-video rounded-md overflow-hidden border transition-all relative ${
                  i === current ? "border-primary thumbnail-active" : "border-border hover:border-muted-foreground/50"
                }`}
              >
                <div className="relative w-full h-full overflow-hidden">
                  <ScaledSlide>
                    <s.component />
                  </ScaledSlide>
                </div>
                <div className="absolute bottom-0 left-0 right-0 bg-background/90 px-1.5 py-0.5">
                  <span className="text-[9px] font-display text-foreground">{i + 1}</span>
                </div>
              </button>
            ))}
          </div>
        )}

        <div
          className="flex-1 relative bg-background"
          onClick={(e) => {
            const rect = (e.target as HTMLElement).getBoundingClientRect();
            const clickX = e.clientX - rect.left;
            if (clickX > rect.width / 2) next(); else prev();
          }}
        >
          <div key={current} className="slide-transition-enter absolute inset-0">
            <ScaledSlide>
              <SlideComponent />
            </ScaledSlide>
          </div>
        </div>
      </div>

      {(!isFullscreen || showControls) && (
        <div className={`flex items-center justify-center gap-4 py-3 ${isFullscreen ? "absolute bottom-4 left-1/2 -translate-x-1/2 z-50 bg-background/50 backdrop-blur-md rounded-full px-4" : "bg-card border-t border-border"}`}>
          <button
            onClick={prev}
            disabled={current === 0}
            className="p-2 rounded-md hover:bg-muted text-muted-foreground hover:text-foreground transition-colors disabled:opacity-20"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div className="flex gap-1.5">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                className={`h-1.5 rounded-full transition-all ${
                  i === current ? "w-8 bg-primary" : "w-1.5 bg-muted-foreground/30 hover:bg-muted-foreground/50"
                }`}
              />
            ))}
          </div>
          <button
            onClick={next}
            disabled={current === slides.length - 1}
            className="p-2 rounded-md hover:bg-muted text-muted-foreground hover:text-foreground transition-colors disabled:opacity-20"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </div>
  );
}
