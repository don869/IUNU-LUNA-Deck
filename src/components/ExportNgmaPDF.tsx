import { useState, useRef } from "react";
import { Download, Loader2 } from "lucide-react";
import html2canvas from "html2canvas";
import { jsPDF } from "jspdf";
import { createRoot } from "react-dom/client";
import { cronosSlides as ngmaSlides } from "@/components/slides/luna/lunaSlides";

type SlideEntry = { component: React.ComponentType; label: string };

interface ExportNgmaPDFProps {
  slides?: SlideEntry[];
  filename?: string;
  deckKey?: string;
}

export default function ExportNgmaPDF({
  slides = ngmaSlides,
  filename = "IUNU-AI-From-Tool-To-Infrastructure-NGMA-2026.pdf",
  deckKey = "ngma",
}: ExportNgmaPDFProps = {}) {
  const [exporting, setExporting] = useState(false);
  const [progress, setProgress] = useState(0);

  const bg =
    deckKey === "vb" || deckKey === "azura" ? "#ffffff" : "hsl(30, 10%, 8%)";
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

    // Preload the exact CJK glyphs that appear on this slide so Google Fonts'
    // unicode-range subsets resolve before html2canvas rasterizes the DOM.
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
      onclone: (clonedDoc) => {
        const clonedSlide = clonedDoc.querySelector(".slide-content");
        if (clonedSlide) {
          (clonedSlide as HTMLElement).style.fontFamily =
            "'DM Sans', 'Noto Sans SC', 'PingFang SC', 'Microsoft YaHei', sans-serif";
        }
      },
    });


    root.unmount();
    return canvas.toDataURL("image/jpeg", 0.98);
  };

  const exportToPDF = async () => {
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

    const pdf = new jsPDF({
      orientation: "landscape",
      unit: "px",
      format: [1920, 1080],
      hotfixes: ["px_scaling"],
      compress: true,
    });

    try {
      for (let i = 0; i < slides.length; i++) {
        setProgress(Math.round((i / slides.length) * 100));
        if (i > 0) pdf.addPage([1920, 1080], "landscape");
        const imgData = await captureSlide(slides[i].component, container);
        pdf.addImage(imgData, "JPEG", 0, 0, 1920, 1080);
      }

      setProgress(100);
      pdf.save(filename);
    } catch (error) {
      console.error("PDF export failed:", error);
    } finally {
      document.body.removeChild(container);
      setExporting(false);
      setProgress(0);
    }
  };

  return (
    <button
      onClick={exportToPDF}
      disabled={exporting}
      className="flex items-center gap-2 px-3 py-2 rounded-md hover:bg-muted text-muted-foreground hover:text-foreground transition-colors disabled:opacity-50 text-sm"
      title="Download as PDF"
    >
      {exporting ? (
        <>
          <Loader2 className="w-4 h-4 animate-spin" />
          <span className="font-display">{progress}%</span>
        </>
      ) : (
        <>
          <Download className="w-4 h-4" />
          <span className="font-display">PDF</span>
        </>
      )}
    </button>
  );
}
