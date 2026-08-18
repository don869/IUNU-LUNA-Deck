import { useState } from "react";
import { FileDown, Loader2 } from "lucide-react";
import html2canvas from "html2canvas";
import pptxgen from "pptxgenjs";
import { createRoot } from "react-dom/client";

type SlideEntry = { component: React.ComponentType; label: string };

interface ExportPPTXProps {
  slides: SlideEntry[];
  filename?: string;
  deckTitle?: string;
  deckKey?: string;
}

export default function ExportPPTX({
  slides,
  filename = "deck.pptx",
  deckTitle = "Deck",
  deckKey = "ngma",
}: ExportPPTXProps) {
  const [exporting, setExporting] = useState(false);
  const [progress, setProgress] = useState(0);

  const isLight = deckKey === "vb" || deckKey === "azura";
  const bg = isLight ? "#ffffff" : "hsl(30, 10%, 8%)";
  const bgHex = isLight ? "FFFFFF" : "111111";
  const themeClass =
    deckKey === "vb" ? "deck-vb" : deckKey === "azura" ? "deck-azura" : "";

  const captureSlide = async (
    SlideComp: React.ComponentType,
    container: HTMLDivElement
  ): Promise<string> => {
    const slideWrapper = document.createElement("div");
    slideWrapper.style.width = "1920px";
    slideWrapper.style.height = "1080px";
    slideWrapper.style.position = "relative";
    slideWrapper.style.overflow = "hidden";
    slideWrapper.style.background = bg;
    slideWrapper.className = `slide-content ${themeClass}`;

    container.innerHTML = "";
    container.appendChild(slideWrapper);

    const root = createRoot(slideWrapper);
    await new Promise<void>((resolve) => {
      root.render(<SlideComp />);
      setTimeout(resolve, 2500);
    });

    // Force-load CJK font subsets for every Chinese character present on this
    // slide. Google Fonts' Noto Sans SC ships as unicode-range subsets – a
    // glyph isn't guaranteed loaded until the browser has resolved that
    // subset for the requested font/size. Without this step html2canvas can
    // rasterize Chinese characters as tofu boxes or the fallback serif.
    const cjkText = (slideWrapper.innerText || "").match(/[\u3000-\u9fff\uff00-\uffef]/g);
    if (cjkText && cjkText.length) {
      const unique = Array.from(new Set(cjkText)).join("");
      await Promise.all([
        document.fonts.load(`400 32px "Noto Sans SC"`, unique),
        document.fonts.load(`700 32px "Noto Sans SC"`, unique),
        document.fonts.load(`400 64px "Noto Sans SC"`, unique),
        document.fonts.load(`700 64px "Noto Sans SC"`, unique),
      ]).catch(() => {});
    }
    await document.fonts.ready;

    const canvas = await html2canvas(slideWrapper, {
      width: 1920,
      height: 1080,
      scale: 3,
      useCORS: true,
      allowTaint: true,
      backgroundColor: bg,
      logging: false,
      imageTimeout: 15000,
    });

    root.unmount();
    return canvas.toDataURL("image/jpeg", 0.98);
  };

  const exportPPTX = async () => {
    setExporting(true);
    setProgress(0);

    const container = document.createElement("div");
    container.style.position = "fixed";
    container.style.left = "-9999px";
    container.style.top = "0";
    container.style.width = "1920px";
    container.style.height = "1080px";
    container.style.overflow = "hidden";
    container.style.zIndex = "-1";
    container.style.background = bg;
    document.body.appendChild(container);

    await document.fonts.ready;

    const pptx = new pptxgen();
    pptx.layout = "LAYOUT_WIDE"; // 13.333 x 7.5 in, 16:9
    pptx.title = deckTitle;

    try {
      for (let i = 0; i < slides.length; i++) {
        setProgress(Math.round((i / slides.length) * 100));
        const imgData = await captureSlide(slides[i].component, container);
        const slide = pptx.addSlide();
        slide.background = { color: bgHex };
        slide.addImage({
          data: imgData,
          x: 0,
          y: 0,
          w: 13.333,
          h: 7.5,
        });
        slide.addNotes(slides[i].label);
      }

      setProgress(100);
      await pptx.writeFile({ fileName: filename });
    } catch (error) {
      console.error("PPTX export failed:", error);
    } finally {
      document.body.removeChild(container);
      setExporting(false);
      setProgress(0);
    }
  };

  return (
    <button
      onClick={exportPPTX}
      disabled={exporting}
      className="flex items-center gap-2 px-3 py-2 rounded-md hover:bg-muted text-muted-foreground hover:text-foreground transition-colors disabled:opacity-50 text-sm"
      title="Download as PowerPoint (.pptx)"
    >
      {exporting ? (
        <>
          <Loader2 className="w-4 h-4 animate-spin" />
          <span className="font-display">{progress}%</span>
        </>
      ) : (
        <>
          <FileDown className="w-4 h-4" />
          <span className="font-display">PPTX</span>
        </>
      )}
    </button>
  );
}
