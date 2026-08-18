import { ReactNode, useState } from "react";
import { createPortal } from "react-dom";
import SlideLayout from "../SlideLayout";
import IUNULogo from "../IUNULogo";
import { LunaSlide, LunaTitle, LunaLead, Stat, Feature } from "../luna/LunaSlide";
import {
  Hand, Camera, Cpu, Navigation, CalendarClock, Ruler, Leaf, Gauge, Layers,
  ScanEye, Microscope, RefreshCw, AlertTriangle, TrendingUp, Users,
  MessageSquareText, Bot, Eye, Zap, ArrowRight, ClipboardList, ShieldCheck,
  CheckCircle2, ChevronLeft,
} from "lucide-react";

import greenhouse from "@/assets/luna/luna-greenhouse.png";
import ripening from "@/assets/luna/luna-ripening-stages.png";
import mastUnits from "@/assets/luna/mast-units.jpg";
import mastGreenhouse from "@/assets/luna/mast-in-greenhouse.jpg";

// =============================================================================
// Shared local helpers (tomato deck for ProefCentrum Hoogstraten / Yoeri)
// Copy is written short and plain for an ESL audience.
// =============================================================================

// Numbered module divider
function ModuleDivider({ eyebrow, num, title, subtitle }: { eyebrow: string; num?: string; title: ReactNode; subtitle: string }) {
  return (
    <SlideLayout>
      <div className="flex flex-col justify-center h-full px-[120px]">
        <div className="flex items-center gap-[22px] mb-[30px] animate-fade-in">
          <IUNULogo size={30} maxWidth={112} />
          <span className="text-slide-cream/20 text-[22px]">·</span>
          <span className="font-display text-[16px] tracking-[0.34em] text-slide-cream/45 uppercase">{eyebrow}</span>
        </div>
        <div className="flex items-end gap-[40px]">
          {num && <span className="font-display font-bold text-[220px] leading-[0.8] text-gradient-amber animate-fade-in-up">{num}</span>}
          <div className="pb-[24px]">
            <h2 className="font-display font-bold text-[80px] leading-[1.02] text-slide-cream animate-fade-in-up">{title}</h2>
            <p className="mt-[18px] text-[28px] text-slide-cream/70 max-w-[1150px] animate-fade-in-up" style={{ animationDelay: "0.1s" }}>{subtitle}</p>
          </div>
        </div>
        <div className="mt-[44px] h-[2px] w-[140px] gradient-amber rounded animate-fade-in" style={{ animationDelay: "0.35s" }} />
      </div>
    </SlideLayout>
  );
}

// Heatmap colour scale: 0 (deficit / red) -> 1 (on target / green)
function heatColor(t: number) {
  const x = Math.max(0, Math.min(1, t));
  if (x < 0.5) {
    const k = x / 0.5;
    const h = 4 + k * (36 - 4);
    return `hsl(${h} 82% ${46 + k * 6}%)`;
  }
  const k = (x - 0.5) / 0.5;
  const h = 36 + k * (150 - 36);
  return `hsl(${h} ${70 - k * 30}% ${52 - k * 14}%)`;
}

// Small proof-stat row used inside commercial use-case slides
function ProofRow({ stats }: { stats: { v: string; l: string }[] }) {
  return (
    <div className="grid gap-[16px] mt-[8px]" style={{ gridTemplateColumns: `repeat(${stats.length}, minmax(0,1fr))` }}>
      {stats.map((s, i) => (
        <div key={i} className="rounded-[14px] border border-slide-amber/30 bg-slide-amber/[0.06] p-[22px]">
          <p className="font-display font-bold text-[44px] leading-none text-gradient-amber mb-[8px]">{s.v}</p>
          <p className="text-[16px] leading-[1.35] text-slide-cream/75">{s.l}</p>
        </div>
      ))}
    </div>
  );
}

// =============================================================================
// P01 · Cover
// =============================================================================
export function P01Cover() {
  return (
    <SlideLayout backgroundImage={greenhouse} overlay="side">
      <div className="flex flex-col justify-between h-full p-[100px]">
        <div className="flex items-center justify-between animate-fade-in">
          <IUNULogo size={34} maxWidth={130} />
          <span className="font-display text-[14px] tracking-[0.3em] text-slide-cream/60 uppercase">Confidential</span>
        </div>

        <div className="max-w-[1360px]">
          <p className="font-display text-[22px] tracking-[0.3em] text-slide-amber uppercase mb-[24px] animate-fade-in">
            IUNU LUNA · for Tomato Research and Growing
          </p>
          <h1 className="font-display font-bold text-[82px] leading-[1.05] text-slide-cream animate-fade-in-up">
            Automatic Crop Data,<br />
            at <span className="text-gradient-amber">Full Scale</span>
          </h1>
          <p className="mt-[30px] text-[29px] leading-[1.45] text-slide-cream/85 max-w-[1120px] animate-fade-in-up" style={{ animationDelay: "0.15s" }}>
            LUNA measures every plant, every day. The same data helps a researcher run trials,
            and helps a grower steer a crop at commercial scale.
          </p>
        </div>

        <div className="flex items-center gap-[36px] animate-fade-in" style={{ animationDelay: "0.5s" }}>
          <div className="h-[2px] w-[60px] gradient-amber rounded" />
          <span className="text-[16px] text-slide-cream/70 tracking-[0.16em] uppercase font-display">
            Prepared for ProefCentrum Hoogstraten
          </span>
        </div>
      </div>
    </SlideLayout>
  );
}

// =============================================================================
// P02 · The journey (agenda that matches the story arc)
// =============================================================================
export function P02Journey() {
  const rows = [
    { icon: <CheckCircle2 className="w-6 h-6" />, t: "Manual data is the foundation", d: "Hand measurement is the ground truth the AI is built on. It just cannot scale." },
    { icon: <Navigation className="w-6 h-6" />, t: "Automatic data, at scale", d: "The system drives the greenhouse and images every plant." },
    { icon: <Microscope className="w-6 h-6" />, t: "For research", d: "Objective, repeatable data on the full crop, not a sample." },
    { icon: <Gauge className="w-6 h-6" />, t: "For growers", d: "Crop steering, forecasting, and labour quality at commercial scale." },
    { icon: <ShieldCheck className="w-6 h-6" />, t: "A system that grows with you", d: "Start simple today. Move to fully automatic when you are ready." },
  ];
  return (
    <LunaSlide kicker="The Journey" label="Overview">
      <LunaTitle>Where We Are <span className="text-gradient-amber">Going Today</span></LunaTitle>
      <div className="grid grid-cols-1 gap-[13px] mt-[34px]">
        {rows.map((r, i) => (
          <div key={r.t} className="flex items-center gap-[24px] rounded-[14px] border border-slide-cream/10 bg-slide-cream/[0.02] px-[28px] py-[18px] animate-fade-in-up" style={{ animationDelay: `${0.1 + i * 0.08}s` }}>
            <span className="font-display font-bold text-[30px] text-gradient-amber w-[44px] leading-none">{i + 1}</span>
            <div className="w-[50px] h-[50px] rounded-[12px] bg-slide-amber/12 flex items-center justify-center text-slide-amber flex-shrink-0">{r.icon}</div>
            <div className="flex-1">
              <p className="font-display text-[27px] text-slide-cream leading-tight">{r.t}</p>
              <p className="text-[19px] text-slide-cream/68 leading-[1.35]">{r.d}</p>
            </div>
          </div>
        ))}
      </div>
    </LunaSlide>
  );
}

// =============================================================================
// P03 · Manual collection does not scale
// =============================================================================
export function P03Manual() {
  return (
    <LunaSlide kicker="The Foundation · 01" label="Manual: The Foundation">
      <LunaTitle>Manual Data Is the Foundation <span className="text-gradient-amber">You Can Trust</span></LunaTitle>
      <LunaLead>
        Careful hand measurement is the ground truth. Every AI model in LUNA is built and checked
        against it. The problem is not accuracy. The only problem is scale.
      </LunaLead>
      <div className="grid grid-cols-[1.1fr_0.9fr] gap-[26px] mt-[30px] items-stretch">
        {/* the trusted foundation */}
        <div className="rounded-[18px] border border-slide-amber/35 bg-slide-amber/[0.07] p-[32px] animate-fade-in-up">
          <div className="w-[52px] h-[52px] rounded-[12px] bg-slide-amber/15 flex items-center justify-center text-slide-amber mb-[18px]"><CheckCircle2 className="w-7 h-7" /></div>
          <p className="font-display text-[30px] text-slide-cream mb-[12px] leading-tight">Data you can know and trust</p>
          <p className="text-[21px] leading-[1.5] text-slide-cream/82">
            A researcher measuring by hand knows exactly what each number means. This is the base of
            a correct model. LUNA does not replace it. LUNA learns from it.
          </p>
        </div>
        {/* the one limit: scale */}
        <div className="grid grid-cols-1 gap-[16px]">
          {[
            { v: "0.04%", l: "of plants reached", b: "About 40 plants out of 100,000, each week." },
            { v: "Time", l: "is the real limit", b: "One team cannot measure a whole house, every day." },
          ].map((s, i) => (
            <div key={i} className="rounded-[16px] border border-slide-cream/10 bg-slide-cream/[0.02] p-[24px] animate-fade-in-up" style={{ animationDelay: `${0.12 + i * 0.1}s` }}>
              <div className="flex items-baseline gap-[16px]">
                <p className="font-display font-bold text-[46px] leading-none text-gradient-amber">{s.v}</p>
                <p className="font-display text-[19px] text-slide-cream">{s.l}</p>
              </div>
              <p className="text-[18px] leading-[1.45] text-slide-cream/72 mt-[10px]">{s.b}</p>
            </div>
          ))}
        </div>
      </div>
      <p className="mt-[26px] text-[22px] leading-[1.5] text-slide-cream/85 max-w-[1560px]">
        <span className="text-slide-cream font-display">The goal:</span> take this trusted measurement and apply it to every plant. Same method, full coverage.
      </p>
    </LunaSlide>
  );
}

// =============================================================================
// P04 · Automatic, at scale (the system drives itself around the greenhouse)
// =============================================================================
export function P04Auto() {
  const [playing, setPlaying] = useState(false);
  return (
    <LunaSlide kicker="Automatic · 02" label="The VINE Mast">
      <LunaTitle>The System Drives Itself, <span className="text-gradient-amber">and Sees Every Plant</span></LunaTitle>
      <LunaLead>The VINE Mast moves through the greenhouse on its own, day and night. It needs no operator.</LunaLead>
      <div className="grid grid-cols-[1.05fr_0.95fr] gap-[36px] items-stretch mt-[22px]">
        {/* click-to-watch it drive */}
        <div className="rounded-[16px] border border-slide-cream/12 bg-slide-cream/[0.02] overflow-hidden flex flex-col">
          <button onClick={(e) => { e.stopPropagation(); setPlaying(true); }} className="group relative block w-full h-[340px] bg-black overflow-hidden cursor-pointer">
            <img src={mastUnits} alt="LUNA autonomous VINE mast unit" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/35 group-hover:bg-black/20 transition-colors flex flex-col items-center justify-center gap-[12px]">
              <div className="relative w-[74px] h-[74px] rounded-full bg-slide-amber flex items-center justify-center shadow-[0_12px_40px_rgba(0,0,0,0.45)] group-hover:scale-105 transition-transform">
                <span className="absolute inset-0 rounded-full bg-slide-amber/40 animate-ping" />
                <span className="relative w-0 h-0 border-y-[14px] border-y-transparent border-l-[22px] border-l-slide-dark ml-[6px]" />
              </div>
              <span className="font-display text-[15px] tracking-[0.06em] text-white bg-black/45 px-[16px] py-[7px] rounded-full">Click to watch it drive</span>
            </div>
          </button>
          <div className="p-[26px]">
            <div className="flex items-center gap-[14px]">
              <div className="w-[46px] h-[46px] rounded-[11px] bg-slide-amber/15 flex items-center justify-center text-slide-amber flex-shrink-0"><Cpu className="w-6 h-6" /></div>
              <p className="text-[20px] text-slide-cream/85 leading-[1.35]">It drives the rows by itself and images the crop on every pass.</p>
            </div>
          </div>
        </div>
        <div className="space-y-[16px]">
          {[
            { icon: <Camera className="w-6 h-6" />, t: "HD cameras", b: "Cameras scan both sides of each row and capture every plant." },
            { icon: <CalendarClock className="w-6 h-6" />, t: "Every day", b: "Fruit count, truss count, stem width, and ripeness, on each pass." },
            { icon: <ScanEye className="w-6 h-6" />, t: "Full coverage", b: "Not 40 plants a week. More than 20,000 plants a day." },
          ].map((p) => (
            <div key={p.t} className="flex items-start gap-[16px] rounded-[14px] border border-slide-cream/10 bg-slide-cream/[0.02] p-[22px]">
              <div className="w-[50px] h-[50px] rounded-[12px] bg-slide-amber/12 flex items-center justify-center text-slide-amber flex-shrink-0">{p.icon}</div>
              <div>
                <p className="font-display text-[24px] text-slide-cream leading-tight mb-[4px]">{p.t}</p>
                <p className="text-[19px] leading-[1.4] text-slide-cream/74">{p.b}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {playing && createPortal(
        <div className="fixed inset-0 z-[10000] bg-black/85 flex items-center justify-center p-[40px]" onClick={() => setPlaying(false)}>
          <button onClick={() => setPlaying(false)} className="absolute top-[24px] right-[28px] inline-flex items-center gap-[8px] rounded-full bg-white/10 hover:bg-white/20 text-white font-display text-[15px] px-[16px] py-[9px] transition-colors">
            <ChevronLeft className="w-5 h-5" /> Back to presentation
          </button>
          <video src="/mast-timelapse.mp4" controls autoPlay playsInline onClick={(e) => e.stopPropagation()} className="max-h-[85vh] max-w-full rounded-[12px] shadow-[0_30px_90px_rgba(0,0,0,0.6)] bg-black" />
        </div>,
        document.body,
      )}
    </LunaSlide>
  );
}

// =============================================================================
// P05 · What LUNA measures every day
// =============================================================================
export function P05Measures() {
  const metrics = [
    { v: "11.9 mm", l: "Stem width", icon: <Ruler className="w-5 h-5" /> },
    { v: "37.8", l: "Fruits per plant", icon: <Leaf className="w-5 h-5" /> },
    { v: "28 cm", l: "Weekly growth", icon: <TrendingUp className="w-5 h-5" /> },
    { v: "6 stages", l: "Ripeness classes", icon: <Gauge className="w-5 h-5" /> },
  ];
  return (
    <LunaSlide kicker="Automatic · 03" label="What LUNA Measures">
      <LunaTitle>The Same Numbers, <span className="text-gradient-amber">on Every Plant</span></LunaTitle>
      <div className="grid grid-cols-[0.95fr_1.05fr] gap-[44px] items-center mt-[24px]">
        <div>
          <p className="text-[23px] leading-[1.5] text-slide-cream/80 mb-[24px]">
            LUNA measures the same values a researcher records by hand. It does this for the whole
            crop, every day, in the same way each time.
          </p>
          <div className="grid grid-cols-2 gap-[16px]">
            {metrics.map((m, i) => (
              <div key={m.l} className="rounded-[14px] border border-slide-cream/10 bg-slide-cream/[0.02] p-[22px] animate-fade-in-up" style={{ animationDelay: `${0.12 + i * 0.08}s` }}>
                <div className="w-[42px] h-[42px] rounded-[10px] bg-slide-amber/12 flex items-center justify-center text-slide-amber mb-[14px]">{m.icon}</div>
                <p className="font-display font-bold text-[40px] leading-none text-gradient-amber mb-[8px]">{m.v}</p>
                <p className="text-[18px] text-slide-cream/72">{m.l}</p>
              </div>
            ))}
          </div>
        </div>
        <figure className="animate-fade-in-up">
          <div className="rounded-[16px] overflow-hidden border border-slide-cream/12 bg-slide-dark-surface shadow-[0_24px_70px_rgba(0,0,0,0.5)]">
            <img src={ripening} alt="Tomato ripeness stages graded by colour" className="w-full h-full object-cover block" />
          </div>
          <figcaption className="mt-[12px] text-[16px] text-slide-cream/55 font-display">Ripeness is graded by colour, the same way for every fruit.</figcaption>
        </figure>
      </div>
    </LunaSlide>
  );
}

// =============================================================================
// P06 · From sample to census
// =============================================================================
export function P06Census() {
  return (
    <LunaSlide kicker="Automatic · 04" label="Sample to Census">
      <LunaTitle>From a Sample <span className="text-gradient-amber">to a Full Census</span></LunaTitle>
      <LunaLead>The jump in data is large. This is what makes the results reliable.</LunaLead>
      <div className="grid grid-cols-[1fr_auto_1fr] gap-[30px] items-center mt-[40px]">
        <div className="rounded-[18px] border border-slide-cream/12 bg-slide-cream/[0.02] p-[36px] text-center">
          <p className="font-display text-[18px] tracking-[0.14em] uppercase text-slide-cream/50 mb-[14px]">By hand, today</p>
          <p className="font-display font-bold text-[72px] leading-none text-slide-cream mb-[10px]">40</p>
          <p className="text-[20px] text-slide-cream/70">plants per week</p>
        </div>
        <div className="flex flex-col items-center gap-[10px]">
          <ArrowRight className="w-12 h-12 text-slide-amber" />
          <span className="font-display font-bold text-[26px] text-gradient-amber">25x</span>
          <span className="text-[15px] text-slide-cream/55">more data</span>
        </div>
        <div className="rounded-[18px] border border-slide-amber/35 bg-slide-amber/[0.07] p-[36px] text-center stat-glow">
          <p className="font-display text-[18px] tracking-[0.14em] uppercase text-slide-amber mb-[14px]">With LUNA</p>
          <p className="font-display font-bold text-[72px] leading-none text-gradient-amber mb-[10px]">20,000+</p>
          <p className="text-[20px] text-slide-cream/80">plants per day</p>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-[18px] mt-[34px]">
        <Stat v="99.9%" l="crop registration accuracy" />
        <Stat v="Every plant" l="measured, not a sample" tone="cream" />
        <Stat v="Same method" l="no human counting bias" tone="cream" />
      </div>
    </LunaSlide>
  );
}

// =============================================================================
// P07 · Section divider · For Research
// =============================================================================
export function P07ModResearch() {
  return <ModuleDivider eyebrow="Part One" title={<>For <span className="text-gradient-amber">Research</span></>} subtitle="Objective data on the full crop. Built for trials and comparisons." />;
}

// =============================================================================
// P08 · A research instrument
// =============================================================================
export function P08ResearchInstrument() {
  const feats = [
    { icon: <Microscope className="w-6 h-6" />, t: "Full population", d: "Measure every plant in a trial, not a small sample of it." },
    { icon: <RefreshCw className="w-6 h-6" />, t: "Repeatable", d: "The same method every day removes drift between people and shifts." },
    { icon: <Layers className="w-6 h-6" />, t: "Variety and treatment", d: "Compare varieties or treatments side by side, with equal data on each." },
    { icon: <ScanEye className="w-6 h-6" />, t: "No sampling bias", d: "The camera does not choose easy plants. It sees them all." },
    { icon: <CalendarClock className="w-6 h-6" />, t: "Daily time series", d: "See how a treatment changes the crop day by day, not once a week." },
    { icon: <ClipboardList className="w-6 h-6" />, t: "Checked against ground truth", d: "The model is validated against hand measurement, then stored ready to export." },
  ];
  return (
    <LunaSlide kicker="For Research" label="A Research Instrument">
      <LunaTitle>A Measuring Instrument for the <span className="text-gradient-amber">Whole Trial</span></LunaTitle>
      <div className="grid grid-cols-3 gap-[18px] mt-[34px]">
        {feats.map((f, i) => (
          <Feature key={f.t} icon={f.icon} title={f.t} desc={f.d} delay={0.12 + i * 0.07} />
        ))}
      </div>
      <p className="mt-[26px] text-[21px] leading-[1.5] text-slide-cream/80 italic max-w-[1540px]">
        For a research centre, the value is simple. More plants measured, in the same way, gives
        results you can trust.
      </p>
    </LunaSlide>
  );
}

// =============================================================================
// P09 · See every row (compartment heatmap), research framing
// =============================================================================
export function P09Compartment() {
  const COLS = 14;
  const rows = [
    { bay: "Bay 14", base: 0.86 },
    { bay: "Bay 15", base: 0.9 },
    { bay: "Bay 16", base: 0.82 },
    { bay: "Bay 17", base: 0.88 },
    { bay: "Bay 18", base: 0.42, flag: true },
    { bay: "Bay 19", base: 0.8 },
  ];
  const wobble = (r: number, c: number) => (((r * 7 + c * 13) % 11) - 5) / 55;
  return (
    <LunaSlide kicker="For Research" label="See Every Row">
      <LunaTitle>Averages Hide Differences. <span className="text-gradient-amber">Full Data Shows Them.</span></LunaTitle>
      <div className="grid grid-cols-[1.35fr_0.65fr] gap-[40px] items-center mt-[22px]">
        <div className="rounded-[16px] border border-slide-cream/12 bg-slide-dark-surface p-[24px] shadow-[0_24px_70px_rgba(0,0,0,0.5)]">
          <div className="flex items-center justify-between mb-[16px]">
            <p className="font-display text-[20px] text-slide-cream">Trusses per plant, one compartment</p>
            <div className="flex items-center gap-[10px] text-[14px] text-slide-cream/60">
              <span>low</span>
              <span className="inline-block h-[10px] w-[150px] rounded-full" style={{ background: "linear-gradient(90deg, hsl(4 82% 48%), hsl(36 72% 52%), hsl(150 45% 40%))" }} />
              <span>on target</span>
            </div>
          </div>
          <div className="space-y-[8px]">
            {rows.map((row, r) => (
              <div key={row.bay} className="flex items-center gap-[12px]">
                <span className={`w-[74px] text-[14px] font-display ${row.flag ? "text-slide-amber" : "text-slide-cream/55"}`}>{row.bay}</span>
                <div className="grid gap-[4px] flex-1" style={{ gridTemplateColumns: `repeat(${COLS}, minmax(0,1fr))` }}>
                  {Array.from({ length: COLS }).map((_, c) => {
                    const t = row.base + wobble(r, c);
                    return <div key={c} className="h-[26px] rounded-[4px]" style={{ backgroundColor: heatColor(t) }} />;
                  })}
                </div>
              </div>
            ))}
          </div>
          <p className="mt-[16px] text-[13px] text-slide-cream/45">Each cell is one plant position. Colour shows the truss count.</p>
        </div>
        <div className="space-y-[18px]">
          <div className="rounded-[14px] border border-slide-amber/35 bg-slide-amber/[0.07] p-[24px]">
            <div className="flex items-center gap-[10px] mb-[8px]"><AlertTriangle className="w-5 h-5 text-slide-amber" /><p className="font-display text-[22px] text-slide-cream">Bay 18 runs low</p></div>
            <p className="text-[18px] leading-[1.45] text-slide-cream/80">7.0 trusses per plant, against an 8-truss target. A 12% gap, seen at once.</p>
          </div>
          {[
            "In a weekly average, this gap disappears. The compartment looks fine.",
            "With full data, you see exactly which rows differ, and by how much.",
          ].map((t, i) => (
            <div key={i} className="flex items-start gap-[12px]"><div className="w-[7px] h-[7px] rounded-full bg-slide-amber mt-[11px] flex-shrink-0" /><p className="text-[19px] leading-[1.45] text-slide-cream/80">{t}</p></div>
          ))}
        </div>
      </div>
    </LunaSlide>
  );
}

// =============================================================================
// P10 · Section divider · At Commercial Scale
// =============================================================================
export function P10ModCommercial() {
  return <ModuleDivider eyebrow="Part Two" title={<>At Commercial <span className="text-gradient-amber">Scale</span></>} subtitle="The same data, used by growers to run a large greenhouse." />;
}

// =============================================================================
// P11 · Use case · Crop Steering
// =============================================================================
export function P11CropSteering() {
  return (
    <LunaSlide kicker="Use Case · Crop Steering" label="Crop Steering">
      <LunaTitle>Use Case 1: <span className="text-gradient-amber">Crop Steering</span></LunaTitle>
      <LunaLead>Full data lets a grower act on the exact rows that need work, not the whole house.</LunaLead>
      <div className="grid grid-cols-[0.95fr_1.05fr] gap-[40px] items-center mt-[20px]">
        <div className="space-y-[14px]">
          {[
            { icon: <Gauge className="w-5 h-5" />, t: "Plant balance, per compartment", b: "See where the crop is ahead or behind, every day." },
            { icon: <ScanEye className="w-5 h-5" />, t: "Act where it matters", b: "Send the next task to the rows that need it." },
            { icon: <RefreshCw className="w-5 h-5" />, t: "Check the result", b: "The next pass shows if the crop responded." },
          ].map((r) => (
            <div key={r.t} className="flex items-start gap-[16px] rounded-[14px] border border-slide-cream/10 bg-slide-cream/[0.02] p-[20px]">
              <div className="w-[42px] h-[42px] rounded-[10px] bg-slide-amber/12 flex items-center justify-center text-slide-amber flex-shrink-0">{r.icon}</div>
              <div><p className="font-display text-[21px] text-slide-cream leading-tight">{r.t}</p><p className="text-[18px] text-slide-cream/72 leading-[1.4]">{r.b}</p></div>
            </div>
          ))}
        </div>
        <div className="rounded-[16px] border border-slide-cream/10 bg-slide-cream/[0.02] p-[28px]">
          <p className="font-display text-[19px] tracking-[0.1em] uppercase text-slide-cream/55 mb-[14px]">Result: heatwave recovery</p>
          <ProofRow stats={[
            { v: "25%", l: "more production" },
            { v: "€78k", l: "extra revenue" },
          ]} />
          <p className="mt-[18px] text-[19px] leading-[1.5] text-slide-cream/80">
            After a heatwave, some sections recovered faster. LUNA showed which ones. Those returned
            to full pruning two weeks earlier. Slower sections were left to recover.
          </p>
        </div>
      </div>
    </LunaSlide>
  );
}

// =============================================================================
// P12 · Use case · Forecasting
// =============================================================================
export function P12Forecasting() {
  const grades = [
    { g: "Grade 2", clusters: 24800, pct: 0.86 },
    { g: "Grade 3", clusters: 22600, pct: 0.72 },
    { g: "Grade 4", clusters: 16342, pct: 0.52 },
  ];
  return (
    <LunaSlide kicker="Use Case · Forecasting" label="Forecasting">
      <LunaTitle>Use Case 2: <span className="text-gradient-amber">Yield Forecasting</span></LunaTitle>
      <LunaLead>Live plant counts give a 1 to 8 week forecast. Sales can plan, not just react.</LunaLead>
      <div className="grid grid-cols-[1fr_1fr] gap-[40px] items-center mt-[20px]">
        <div className="rounded-[16px] border border-slide-cream/12 bg-slide-dark-surface p-[28px] shadow-[0_24px_70px_rgba(0,0,0,0.5)]">
          <p className="font-display text-[19px] text-slide-cream mb-[20px]">Clusters counted by ripeness grade</p>
          <div className="space-y-[18px]">
            {grades.map((g) => (
              <div key={g.g}>
                <div className="flex items-baseline justify-between mb-[6px]">
                  <span className="font-display text-[19px] text-slide-cream/85">{g.g}</span>
                  <span className="font-display text-[21px] text-gradient-amber">{g.clusters.toLocaleString()}</span>
                </div>
                <div className="h-[16px] rounded-full bg-slide-cream/[0.06] overflow-hidden">
                  <div className="h-full rounded-full gradient-amber" style={{ width: `${g.pct * 100}%` }} />
                </div>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-[12px] mt-[24px]">
            <div><p className="font-display text-[30px] text-gradient-amber leading-none">39,482 kg</p><p className="text-[15px] text-slide-cream/60 mt-[5px]">forecast harvest weight</p></div>
            <div><p className="font-display text-[30px] text-gradient-amber leading-none">2.0 kg/m²</p><p className="text-[15px] text-slide-cream/60 mt-[5px]">weight this harvest</p></div>
          </div>
        </div>
        <div className="rounded-[16px] border border-slide-cream/10 bg-slide-cream/[0.02] p-[28px]">
          <p className="font-display text-[19px] tracking-[0.1em] uppercase text-slide-cream/55 mb-[14px]">Result: one early catch</p>
          <ProofRow stats={[
            { v: "€30k", l: "value of one early catch" },
            { v: "93%", l: "forecast accuracy at 1 week" },
          ]} />
          <p className="mt-[18px] text-[19px] leading-[1.5] text-slide-cream/80">
            One site forecast 0 kg of cherry tomatoes for a week. The real harvest was 15 tonnes.
            With LUNA, that crop would have been visible three weeks earlier.
          </p>
        </div>
      </div>
    </LunaSlide>
  );
}

// =============================================================================
// P13 · Use case · Labour Quality
// =============================================================================
export function P13Labour() {
  const tasks = ["Lowering", "Clipping", "Deleafing", "Pruning", "Harvesting", "Crop reg. (AI)"];
  const comps = ["C100", "C110", "C120", "C130", "C140", "C150", "C160", "C170"];
  const score = (r: number, c: number) => {
    if (r === 0 && c === 0) return 67;
    if (r === 5) return 99;
    return Math.min(97, 84 + ((r * 5 + c * 7) % 13));
  };
  const cellColor = (s: number) => heatColor((s - 60) / 40);
  return (
    <LunaSlide kicker="Use Case · Labour Quality" label="Labour Quality">
      <LunaTitle>Use Case 3: <span className="text-gradient-amber">Labour Quality</span></LunaTitle>
      <LunaLead>See how well each task is done, by team and by compartment. Fix problems early.</LunaLead>
      <div className="grid grid-cols-[1.45fr_0.55fr] gap-[34px] items-start mt-[18px]">
        <div className="rounded-[16px] border border-slide-cream/12 bg-slide-dark-surface p-[22px] shadow-[0_24px_70px_rgba(0,0,0,0.5)]">
          <div className="flex items-center gap-[4px] mb-[6px]">
            <div className="w-[122px]" />
            {comps.map((c) => <span key={c} className="flex-1 text-center text-[12px] text-slide-cream/50 font-display">{c}</span>)}
          </div>
          {tasks.map((t, r) => (
            <div key={t} className="flex items-center gap-[4px] mb-[6px]">
              <span className="w-[122px] text-[15px] text-slide-cream/75 font-display truncate">{t}</span>
              {comps.map((_, c) => {
                const s = score(r, c);
                return (
                  <div key={c} className="flex-1 h-[44px] rounded-[5px] flex items-center justify-center" style={{ backgroundColor: cellColor(s) }}>
                    <span className="text-[15px] font-display font-semibold text-slide-dark/85">{s}</span>
                  </div>
                );
              })}
            </div>
          ))}
          <p className="mt-[12px] text-[13px] text-slide-cream/45">Green is good. Red needs action. Crop registration by AI scores 99.</p>
        </div>
        <div className="space-y-[16px]">
          <div className="rounded-[16px] border border-slide-amber/35 bg-slide-amber/[0.07] p-[24px]">
            <p className="font-display text-[18px] text-slide-cream/70 mb-[4px]">Result: labour planning</p>
            <ProofRow stats={[
              { v: "25%", l: "fewer harvest-day workers" },
              { v: "€21k", l: "saved per year" },
            ]} />
          </div>
          <p className="text-[18px] leading-[1.5] text-slide-cream/78">
            A low score in one compartment is seen now, not at harvest. Variety forecasts let
            supervisors staff for the real crop, not the worst case.
          </p>
        </div>
      </div>
    </LunaSlide>
  );
}

// =============================================================================
// P14 · Ask LUNA
// =============================================================================
export function P14AskLuna() {
  const qs = [
    "Which compartments have the most fruit-drop risk this week?",
    "Why is Compartment 131 low on harvest scores?",
    "What should I fix first in Phase 3 today?",
    "Compare stem width between my two main varieties.",
  ];
  return (
    <LunaSlide kicker="Ask LUNA" label="Ask LUNA">
      <LunaTitle>Ask LUNA in <span className="text-gradient-amber">Plain Language</span></LunaTitle>
      <LunaLead>
        Type a question in simple words. LUNA reads your crop data and gives a clear answer. No
        export, no digging through charts.
      </LunaLead>
      <div className="grid grid-cols-2 gap-[18px] mt-[32px]">
        {qs.map((q, i) => (
          <div key={i} className="flex items-start gap-[16px] rounded-[14px] border border-slide-cream/10 bg-slide-cream/[0.02] p-[26px] animate-fade-in-up" style={{ animationDelay: `${0.12 + i * 0.08}s` }}>
            <div className="w-[42px] h-[42px] rounded-[10px] bg-slide-amber/15 flex items-center justify-center text-slide-amber font-display font-bold text-[20px] flex-shrink-0">Q</div>
            <p className="text-[22px] leading-[1.4] text-slide-cream/88">{q}</p>
          </div>
        ))}
      </div>
      <div className="flex items-center gap-[14px] mt-[28px] rounded-[14px] border border-slide-amber/25 bg-slide-amber/[0.05] px-[26px] py-[18px]">
        <div className="w-[44px] h-[44px] rounded-[11px] bg-slide-amber/15 flex items-center justify-center text-slide-amber flex-shrink-0"><Bot className="w-6 h-6" /></div>
        <p className="text-[20px] leading-[1.4] text-slide-cream/85">LUNA reads more than 130 data points from your mast runs to build each answer.</p>
      </div>
    </LunaSlide>
  );
}

// =============================================================================
// P15 · A future-proof system
// =============================================================================
export function P15FutureProof() {
  const stages = [
    { icon: <Eye className="w-6 h-6" />, t: "See", b: "The system measures every plant. This is the ground truth.", now: true },
    { icon: <MessageSquareText className="w-6 h-6" />, t: "Understand", b: "Data becomes forecasts and one clear picture.", now: true },
    { icon: <Bot className="w-6 h-6" />, t: "Recommend", b: "Agents suggest the next action, in plain words.", now: true },
    { icon: <Zap className="w-6 h-6" />, t: "Act", b: "Approved actions run on their own. The self-steering greenhouse.", now: false },
  ];
  return (
    <LunaSlide kicker="Future-Proof" label="A System That Grows">
      <LunaTitle>A System That <span className="text-gradient-amber">Grows With You</span></LunaTitle>
      <LunaLead>Start where you are today. Add automation step by step. The data only gets richer.</LunaLead>
      <div className="grid grid-cols-4 gap-[16px] mt-[30px]">
        {stages.map((s, i) => (
          <div key={s.t} className={`relative rounded-[14px] border p-[24px] animate-fade-in-up ${s.now ? "border-slide-amber/40 bg-slide-amber/[0.07]" : "border-slide-cream/10 bg-slide-cream/[0.02]"}`} style={{ animationDelay: `${0.12 + i * 0.1}s` }}>
            <div className="w-[46px] h-[46px] rounded-[11px] bg-slide-amber/15 flex items-center justify-center text-slide-amber mb-[14px]">{s.icon}</div>
            <p className="font-display text-[24px] text-slide-cream mb-[8px]">{s.t}</p>
            <p className="text-[17px] leading-[1.42] text-slide-cream/72">{s.b}</p>
            <span className={`inline-block mt-[14px] text-[11px] tracking-[0.18em] uppercase px-[9px] py-[3px] rounded-full ${s.now ? "bg-slide-amber/20 text-slide-amber border border-slide-amber/40" : "bg-slide-cream/5 text-slide-cream/45 border border-slide-cream/12"}`}>{s.now ? "Live today" : "Where we are headed"}</span>
            {i < stages.length - 1 && <div className="absolute top-[44px] -right-[10px] text-slide-amber/50"><ArrowRight className="w-5 h-5" /></div>}
          </div>
        ))}
      </div>
      <div className="grid grid-cols-3 gap-[16px] mt-[26px]">
        {[
          { icon: <ClipboardList className="w-5 h-5" />, t: "Inscribe", b: "Start with manual entry. Get the platform now." },
          { icon: <Hand className="w-5 h-5" />, t: "Semi-automatic", b: "Add a camera unit with an operator." },
          { icon: <Cpu className="w-5 h-5" />, t: "Autonomous", b: "Move to the self-driving VINE Mast." },
        ].map((m) => (
          <div key={m.t} className="flex items-center gap-[14px] rounded-[12px] border border-slide-cream/10 bg-slide-cream/[0.02] px-[20px] py-[16px]">
            <div className="w-[40px] h-[40px] rounded-[10px] bg-slide-amber/12 flex items-center justify-center text-slide-amber flex-shrink-0">{m.icon}</div>
            <div><p className="font-display text-[19px] text-slide-cream leading-tight">{m.t}</p><p className="text-[15px] text-slide-cream/65 leading-[1.3]">{m.b}</p></div>
          </div>
        ))}
      </div>
    </LunaSlide>
  );
}

// =============================================================================
// P16 · Close
// =============================================================================
export function P16Close() {
  return (
    <SlideLayout backgroundImage={greenhouse} overlay="dark">
      <div className="flex flex-col justify-between h-full p-[100px]">
        <div className="flex items-center justify-between animate-fade-in">
          <IUNULogo size={32} maxWidth={120} />
          <span className="font-display text-[13px] tracking-[0.3em] text-slide-cream/50 uppercase">Confidential</span>
        </div>
        <div className="max-w-[1300px]">
          <h1 className="font-display font-bold text-[84px] leading-[1.05] text-slide-cream animate-fade-in-up">
            Thank <span className="text-gradient-amber">You</span>.
          </h1>
          <p className="mt-[26px] text-[29px] leading-[1.45] text-slide-cream/85 max-w-[1080px] animate-fade-in-up" style={{ animationDelay: "0.15s" }}>
            One system measures every plant, every day. It serves research trials and commercial
            growing from the same data. Let us explore it together at ProefCentrum Hoogstraten.
          </p>
          <div className="flex flex-wrap gap-[14px] mt-[36px] animate-fade-in" style={{ animationDelay: "0.3s" }}>
            {["1.4M plants tracked per day", "99.9% accuracy", "22 countries", "1,000+ hectares"].map((s) => (
              <span key={s} className="rounded-full border border-slide-cream/15 bg-slide-cream/[0.03] px-[22px] py-[10px] text-[17px] text-slide-cream/80 font-display">{s}</span>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-[36px] animate-fade-in" style={{ animationDelay: "0.5s" }}>
          <div className="h-[2px] w-[60px] gradient-amber rounded" />
          <span className="text-[17px] text-slide-cream/70 tracking-[0.15em] uppercase font-display">www.iunu.com</span>
        </div>
      </div>
    </SlideLayout>
  );
}
