import { useState } from "react";
import { createPortal } from "react-dom";
import SlideLayout from "../SlideLayout";
import IUNULogo from "../IUNULogo";
import { LunaSlide, LunaTitle, LunaLead, Stat, Feature, Shot } from "./LunaSlide";
import AskLunaMock from "./AskLunaMock";
import SimulatorMock from "./SimulatorMock";
import {
  Eye, TrendingUp, SlidersHorizontal, MessageSquareText, Bot, Share2,
  ScanEye, Gauge, LineChart, Lock, RefreshCw, ArrowRight, ExternalLink,
  Lightbulb, Zap, ScanSearch, Bell, Route, ChevronDown, Cpu, Hand, ChevronLeft, Download, Maximize2,
} from "lucide-react";

import greenhouse from "@/assets/luna/luna-greenhouse.png";
import detectBoxes from "@/assets/luna/luna-detect-boxes.png";
import detectMask from "@/assets/luna/luna-detect-mask.png";
import ripening from "@/assets/luna/luna-ripening-stages.png";
import homeShot from "@/assets/luna/luna-home.png";
import chartsShot from "@/assets/luna/luna-charts.png";
import askLunaOutput from "@/assets/luna/ask-luna-output.png";
import lunaInsights from "@/assets/luna/luna-insights.png";
import mastUnits from "@/assets/luna/mast-units.jpg";
import mastGreenhouse from "@/assets/luna/mast-in-greenhouse.jpg";
import scoutingVideo from "@/assets/luna/scouting-issues.mp4";
import rougelinePdf from "@/assets/case-studies/rougeline.pdf?url";
import savouraPdf from "@/assets/case-studies/savoura.pdf?url";
import toplinePdf from "@/assets/case-studies/topline.pdf?url";
import rougeline1 from "@/assets/case-studies/rougeline-1.png";
import rougeline2 from "@/assets/case-studies/rougeline-2.png";
import rougeline3 from "@/assets/case-studies/rougeline-3.png";
import savoura1 from "@/assets/case-studies/savoura-1.png";
import savoura2 from "@/assets/case-studies/savoura-2.png";
import savoura3 from "@/assets/case-studies/savoura-3.png";
import topline1 from "@/assets/case-studies/topline-1.png";
import topline2 from "@/assets/case-studies/topline-2.png";
import topline3 from "@/assets/case-studies/topline-3.png";

// =============================================================================
// S01 · Cover
// =============================================================================
export function S01Cover() {
  return (
    <SlideLayout backgroundImage={greenhouse} overlay="side">
      <div className="flex flex-col justify-between h-full p-[100px]">
        <div className="flex items-center justify-between animate-fade-in">
          <IUNULogo size={34} maxWidth={130} />
          <span className="font-display text-[14px] tracking-[0.3em] text-slide-cream/60 uppercase">
            Confidential
          </span>
        </div>

        <div className="max-w-[1320px]">
          <p className="font-display text-[22px] tracking-[0.3em] text-slide-amber uppercase mb-[24px] animate-fade-in">
            IUNU LUNA · for Vine Crops
          </p>
          <h1 className="font-display font-bold text-[80px] leading-[1.05] text-slide-cream animate-fade-in-up">
            Autonomous Crop Intelligence<br />
            for <span className="text-gradient-amber">Vine Production</span>
          </h1>
          <p className="mt-[30px] text-[29px] leading-[1.45] text-slide-cream/85 max-w-[1080px] animate-fade-in-up" style={{ animationDelay: "0.15s" }}>
            The AI platform that watches every plant, forecasts what's coming, and tells your
            team what to do next, in plain language.
          </p>
        </div>

        <div className="flex items-center gap-[36px] animate-fade-in" style={{ animationDelay: "0.5s" }}>
          <div className="h-[2px] w-[60px] gradient-amber rounded" />
          <span className="text-[16px] text-slide-cream/65 tracking-[0.2em] uppercase font-display">
            Autonomous crop vision · Forecasting · Ask LUNA agents
          </span>
        </div>
      </div>
    </SlideLayout>
  );
}

// =============================================================================
// S02 · Manual work doesn't scale
// =============================================================================
export function S02Manual() {
  return (
    <LunaSlide kicker="The Problem · 02" page="02">
      <LunaTitle>Manual Work Doesn't <span className="text-gradient-amber">Scale</span></LunaTitle>
      <LunaLead>
        A modern greenhouse runs 100,000+ plants, but decisions are still made from a handful
        of weekly hand samples. Reactive, inconsistent, and expensive.
      </LunaLead>

      <div className="grid grid-cols-4 gap-[18px] mt-[40px]">
        <Stat v="100,000+" l="Plants under management" />
        <Stat v="< 0.04%" l="Sampled by hand each week (≈40 plants)" />
        <Stat v="32%+" l="Of cost is labour, hard to deploy without live data" />
        <Stat v="~1 week" l="Before manual forecasts break down" />
      </div>

      <p className="mt-[34px] text-[22px] leading-[1.5] text-slide-cream/80 max-w-[1500px]">
        Crop steering is reactive, issues are caught too late, and micro-climate variation
        stays invisible. The data exists, the visibility doesn't.
      </p>
    </LunaSlide>
  );
}

// =============================================================================
// S03 · Dashboards are just data
// =============================================================================
export function S03Insight() {
  return (
    <LunaSlide kicker="The Gap · 03" page="03">
      <LunaTitle>Dashboards Are Just <span className="text-gradient-amber">Data</span></LunaTitle>
      <LunaLead>The bottleneck isn't collecting data. It's the time it takes to turn data into a decision.</LunaLead>

      <div className="grid grid-cols-3 gap-[22px] mt-[44px]">
        {[
          { t: "Data ≠ insight", b: "Charts show numbers. They don't tell you what to do next." },
          { t: "Reactive by design", b: "By the time a trend is visible in a chart, the moment to act has passed." },
          { t: "No synthesis", b: "Fruit weight, stem diameter, flowering height, each on a separate screen, never combined." },
        ].map((c, i) => (
          <div key={c.t} className="rounded-[14px] border border-slide-cream/10 bg-slide-cream/[0.02] p-[30px] animate-fade-in-up" style={{ animationDelay: `${0.15 + i * 0.1}s` }}>
            <p className="font-display text-[26px] text-slide-cream mb-[12px]">{c.t}</p>
            <p className="text-[19px] leading-[1.45] text-slide-cream/72">{c.b}</p>
          </div>
        ))}
      </div>

      <div className="mt-[34px] pt-[24px] border-t border-emerald-400/25">
        <p className="text-[24px] leading-[1.5] text-slide-cream/90 italic">
          A grower running 100,000+ plants doesn't have 30 minutes to cross-reference dashboards.
          LUNA closes that gap.
        </p>
      </div>
    </LunaSlide>
  );
}

// =============================================================================
// S04 · What LUNA does (capability grid)
// =============================================================================
export function S04What() {
  const feats = [
    { icon: <Eye className="w-6 h-6" />, t: "Sees", d: "Autonomous overhead imaging of every plant, every day, counts, size, ripeness." },
    { icon: <TrendingUp className="w-6 h-6" />, t: "Predicts", d: "Yield and readiness forecasts that sharpen with every crop cycle." },
    { icon: <SlidersHorizontal className="w-6 h-6" />, t: "Steers", d: "Turns crop signals into concrete steering recommendations and risk flags." },
    { icon: <MessageSquareText className="w-6 h-6" />, t: "Talks", d: "Ask LUNA answers plain-language questions from your facility's own data." },
    { icon: <Bot className="w-6 h-6" />, t: "Watches", d: "Background agents monitor, analyze, and surface alerts without being asked." },
    { icon: <Share2 className="w-6 h-6" />, t: "Connects", d: "Integrates your climate computer, ERP, and traceability into one crop record." },
  ];
  return (
    <LunaSlide kicker="The System · 04" page="04">
      <LunaTitle>One Platform, <span className="text-gradient-amber">Six Superpowers</span></LunaTitle>
      <div className="grid grid-cols-3 gap-[20px] mt-[40px]">
        {feats.map((f, i) => (
          <Feature key={f.t} icon={f.icon} title={f.t} desc={f.d} delay={0.12 + i * 0.07} />
        ))}
      </div>
    </LunaSlide>
  );
}

// =============================================================================
// S05 · LUNA sees
// =============================================================================
export function S05Sees() {
  return (
    <LunaSlide kicker="Vision · 05" page="05">
      <LunaTitle>Every Plant, Every Day, <span className="text-gradient-amber">Counted</span></LunaTitle>
      <div className="grid grid-cols-[1.05fr_0.95fr] gap-[48px] items-center mt-[30px]">
        <Shot src={detectBoxes} alt="LUNA detecting and classifying individual fruit" caption="LUNA detects and classifies every fruit, automatically." />
        <div>
          <p className="text-[24px] leading-[1.5] text-slide-cream/80 mb-[26px]">
            LUNA's computer vision identifies and measures individual fruit across the whole
            canopy, no manual counting, no sampling bias.
          </p>
          <div className="space-y-[16px]">
            {[
              { icon: <ScanEye className="w-5 h-5" />, t: "Fruit count & set", b: "Total load per row, per plant, over time." },
              { icon: <Gauge className="w-5 h-5" />, t: "Ripeness & size", b: "Every fruit staged and sized as it develops." },
              { icon: <LineChart className="w-5 h-5" />, t: "Harvest readiness", b: "What's ready now, and what's coming next week." },
            ].map((r) => (
              <div key={r.t} className="flex items-start gap-[16px]">
                <div className="w-[40px] h-[40px] rounded-[10px] bg-slide-amber/12 flex items-center justify-center text-slide-amber flex-shrink-0">{r.icon}</div>
                <div>
                  <p className="font-display text-[22px] text-slide-cream">{r.t}</p>
                  <p className="text-[18px] text-slide-cream/70 leading-[1.4]">{r.b}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </LunaSlide>
  );
}

// =============================================================================
// S06 · Ripeness measured
// =============================================================================
export function S06Ripeness() {
  return (
    <LunaSlide kicker="Vision · 06" page="06">
      <LunaTitle>Ripeness, <span className="text-gradient-amber">Measured, Not Guessed</span></LunaTitle>
      <LunaLead>
        LUNA classifies ripeness stage by stage from true colour science, consistent across
        every row, every day, every grower.
      </LunaLead>
      <div className="grid grid-cols-2 gap-[36px] mt-[30px] items-center">
        <Shot src={ripening} alt="Ripeness staging from Stage I to VI with chromaticity analysis" caption="Ripeness stages I–VI, graded by chromaticity." />
        <Shot src={detectMask} alt="Per-fruit ripeness segmentation" caption="Per-fruit segmentation, each fruit measured individually." />
      </div>
    </LunaSlide>
  );
}

// =============================================================================
// S07 · Whole facility, one screen
// =============================================================================
export function S07Home() {
  return (
    <LunaSlide kicker="At a Glance" label="Dashboard">
      <LunaTitle>Every Greenhouse, and Every Site, on <span className="text-gradient-amber">One Screen</span></LunaTitle>
      <div className="grid grid-cols-[1.35fr_0.65fr] gap-[40px] items-center mt-[26px]">
        <Shot src={homeShot} alt="LUNA facility performance dashboard" caption="LUNA Home, live performance across every greenhouse, and every facility." />
        <div className="space-y-[16px]">
          <p className="text-[22px] leading-[1.5] text-slide-cream/80">
            Yield, crop plan, climate, irrigation, labour and forecast accuracy, scored and
            trended in one view. One login spans all your sites, so you can compare greenhouses
            and whole facilities side by side.
          </p>
          <div className="grid grid-cols-2 gap-[12px]">
            {[["Yield", "91%"], ["Crop Plan", "92%"], ["Crop Metrics", "96%"], ["Climate", "82%"]].map(([k, v]) => (
              <div key={k} className="rounded-[12px] border border-slide-cream/10 bg-slide-cream/[0.02] px-[18px] py-[14px]">
                <p className="font-display text-[30px] text-gradient-amber leading-none">{v}</p>
                <p className="text-[15px] text-slide-cream/60 mt-[6px]">{k}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </LunaSlide>
  );
}

// =============================================================================
// S08 · Trends that drive decisions
// =============================================================================
export function S08Trends() {
  return (
    <LunaSlide kicker="Decisions · 08" page="08">
      <LunaTitle>Trends That Drive <span className="text-gradient-amber">Real Decisions</span></LunaTitle>
      <div className="grid grid-cols-[1.3fr_0.7fr] gap-[40px] items-center mt-[26px]">
        <Shot src={chartsShot} alt="LUNA charts comparing stem width and DLI over the season" caption="Compare any metric across greenhouses and seasons." />
        <div className="space-y-[20px]">
          {[
            { t: "Adjust labour with confidence", b: "Examining fruit-load trends tells growers when to add or pull back labour, before the peak, not after." },
            { t: "Harvest before lowering", b: "Timing harvest against the ripeness curve avoids costly rework and protects packout." },
          ].map((c) => (
            <div key={c.t} className="rounded-[14px] border border-slide-amber/30 bg-slide-amber/[0.06] p-[24px]">
              <p className="font-display text-[24px] text-slide-cream mb-[8px]">{c.t}</p>
              <p className="text-[18px] leading-[1.45] text-slide-cream/78">{c.b}</p>
            </div>
          ))}
        </div>
      </div>
    </LunaSlide>
  );
}

// =============================================================================
// S09 · Ask LUNA, decision support
// =============================================================================
export function S09AskLuna() {
  return (
    <LunaSlide kicker="The Agent · 09" page="09">
      <LunaTitle>Ask LUNA: Decision Support, <span className="text-gradient-amber">Not a Dashboard</span></LunaTitle>
      <div className="grid grid-cols-[0.95fr_1.05fr] gap-[46px] items-center mt-[26px]">
        <div className="space-y-[16px]">
          <p className="text-[23px] leading-[1.5] text-slide-cream/80">
            Ask LUNA reads your facility's data, synthesizes it, and tells you what matters
            now, in plain language.
          </p>
          {[
            { t: "Grounded in your data", b: "Answers come from your real sensor, camera, and crop data, not generic AI." },
            { t: "Private by design", b: "Everything stays in your environment. Nothing leaves your database." },
            { t: "Multi-facility", b: "Compare performance across sites and track varietal behaviour at scale." },
            { t: "Grower always decides", b: "LUNA gives the analysis and the recommendation. The call stays yours." },
          ].map((r) => (
            <div key={r.t} className="flex items-start gap-[14px]">
              <div className="w-[8px] h-[8px] rounded-full bg-slide-amber mt-[12px] flex-shrink-0" />
              <p className="text-[20px] leading-[1.45] text-slide-cream/85"><span className="text-slide-cream font-display">{r.t}.</span> {r.b}</p>
            </div>
          ))}
        </div>
        <figure className="animate-fade-in-up">
          <div className="h-[560px] flex items-center justify-center">
            <img src={askLunaOutput} alt="Ask LUNA producing a plant-balance analysis and yield forecast" className="max-w-full max-h-full object-contain" />
          </div>
          <figcaption className="mt-[10px] text-[15px] text-slide-cream/50 font-display tracking-[0.02em] text-center">Ask a question, get the analysis, the recommendation, and the data behind it.</figcaption>
        </figure>
      </div>
    </LunaSlide>
  );
}

// =============================================================================
// S10 · Agents that work in the background
// =============================================================================
export function S10Agents() {
  return (
    <LunaSlide kicker="The Agent · 10" page="10">
      <LunaTitle>Agents That Work <span className="text-gradient-amber">While You Sleep</span></LunaTitle>
      <div className="grid grid-cols-[1.05fr_0.95fr] gap-[46px] items-center mt-[26px]">
        <figure className="animate-fade-in-up">
          <div className="h-[560px] flex items-center justify-center">
            <img src={lunaInsights} alt="LUNA Insights dashboard with KPIs, plant balance, and open alerts" className="max-w-full max-h-full object-contain" />
          </div>
          <figcaption className="mt-[10px] text-[15px] text-slide-cream/50 font-display tracking-[0.02em] text-center">Background agents surface KPIs, plant-balance drift, and open alerts across every facility.</figcaption>
        </figure>
        <div className="space-y-[18px]">
          <p className="text-[23px] leading-[1.5] text-slide-cream/80">
            Decision agents run continuously in the background, monitoring, analyzing, and
            surfacing what needs attention before you ask.
          </p>
          {[
            { t: "Always-on monitoring", b: "Configured agents watch the crop and flag drift automatically." },
            { t: "Crop-plan recommendations", b: "Generated automatically, lever gaps, steering, and risk-if-ignored." },
            { t: "Live today", b: "These agents are already running in production. This is just the beginning." },
          ].map((r) => (
            <div key={r.t} className="rounded-[14px] border border-slide-cream/10 bg-slide-cream/[0.02] p-[22px]">
              <p className="font-display text-[22px] text-slide-cream mb-[6px]">{r.t}</p>
              <p className="text-[18px] leading-[1.4] text-slide-cream/72">{r.b}</p>
            </div>
          ))}
        </div>
      </div>
    </LunaSlide>
  );
}

// =============================================================================
// S11 · Interactive demo
// =============================================================================
export function S11Demo() {
  return (
    <LunaSlide kicker="Live Demo · 11" page="11">
      <div className="flex items-center justify-between">
        <div>
          <LunaTitle>Try <span className="text-gradient-amber">Ask LUNA</span></LunaTitle>
          <p className="text-[21px] text-slide-cream/70 mt-[10px]">Tap a topic below, this is a working preview.</p>
        </div>
      </div>
      <div className="flex-1 flex items-center justify-center mt-[18px]">
        <AskLunaMock />
      </div>
    </LunaSlide>
  );
}

// =============================================================================
// S12 · The data loop
// =============================================================================
export function S12Loop() {
  const steps = [
    { icon: <Eye className="w-6 h-6" />, t: "Observe", b: "Autonomous imaging + sensors capture the true crop state." },
    { icon: <MessageSquareText className="w-6 h-6" />, t: "Synthesize", b: "LUNA combines the signals into one clear picture." },
    { icon: <SlidersHorizontal className="w-6 h-6" />, t: "Act", b: "Growers steer with an owner and a recommendation." },
    { icon: <RefreshCw className="w-6 h-6" />, t: "Verify", b: "The next cycle confirms the response, and LUNA learns." },
  ];
  return (
    <LunaSlide kicker="How It Compounds · 12" page="12">
      <LunaTitle>A Data Loop That Gets <span className="text-gradient-amber">Smarter Every Cycle</span></LunaTitle>
      <LunaLead>Every crop cycle turns observation into operating knowledge that's specific to your greenhouse.</LunaLead>
      <div className="grid grid-cols-4 gap-[16px] mt-[40px]">
        {steps.map((s, i) => (
          <div key={s.t} className="rounded-[14px] border border-slide-cream/10 bg-slide-cream/[0.02] p-[26px] relative animate-fade-in-up" style={{ animationDelay: `${0.12 + i * 0.09}s` }}>
            <div className="w-[46px] h-[46px] rounded-[11px] bg-slide-amber/12 flex items-center justify-center text-slide-amber mb-[16px]">{s.icon}</div>
            <p className="font-display text-[24px] text-slide-cream mb-[8px]">{s.t}</p>
            <p className="text-[17px] leading-[1.42] text-slide-cream/72">{s.b}</p>
            {i < steps.length - 1 && <div className="absolute top-[46px] -right-[10px] text-slide-amber/50"><ArrowRight className="w-5 h-5" /></div>}
          </div>
        ))}
      </div>
    </LunaSlide>
  );
}

// =============================================================================
// S13 · Proof (main flow), points to the appendix for full studies
// =============================================================================
export function S13Proof() {
  const outcomes = [
    { icon: <SlidersHorizontal className="w-6 h-6" />, h: "Right-size labour", b: "Fruit-load trends show what's ripening and when, so you staff the harvest to what's actually coming, not last week's guess." },
    { icon: <Gauge className="w-6 h-6" />, h: "Harvest before lowering", b: "Time picks against the ripeness curve to cut rework, protect packout, and stay ahead of the lowering cycle." },
    { icon: <TrendingUp className="w-6 h-6" />, h: "A number sales can commit to", b: "Per-plant fruit counts drive volume and readiness forecasts that sales and finance can actually plan against." },
  ];
  return (
    <LunaSlide kicker="On the Vine · 13" page="13">
      <LunaTitle>Real Value, <span className="text-gradient-amber">Vine by Vine</span></LunaTitle>
      <div className="grid grid-cols-3 gap-[22px] mt-[44px]">
        {outcomes.map((o, i) => (
          <div key={i} className="rounded-[16px] border border-slide-amber/30 bg-slide-amber/[0.06] p-[30px] animate-fade-in-up" style={{ animationDelay: `${0.15 + i * 0.12}s` }}>
            <div className="w-[46px] h-[46px] rounded-[11px] bg-slide-amber/15 flex items-center justify-center text-slide-amber mb-[16px]">{o.icon}</div>
            <p className="font-display text-[26px] text-slide-cream mb-[10px] leading-[1.15]">{o.h}</p>
            <p className="text-[19px] text-slide-cream/80 leading-[1.45]">{o.b}</p>
          </div>
        ))}
      </div>
      <p className="mt-[26px] text-[16px] text-slide-cream/55 italic">
        Full case studies, with the numbers, in the appendix →
      </p>
    </LunaSlide>
  );
}

// =============================================================================
// S14 · Close
// =============================================================================
export function S14Close() {
  return (
    <SlideLayout backgroundImage={greenhouse} overlay="dark">
      <div className="flex flex-col justify-between h-full p-[100px]">
        <div className="flex items-center justify-between animate-fade-in">
          <IUNULogo size={32} maxWidth={120} />
          <span className="font-display text-[13px] tracking-[0.3em] text-slide-cream/50 uppercase">Confidential</span>
        </div>
        <div className="max-w-[1300px]">
          <h1 className="font-display font-bold text-[80px] leading-[1.05] text-slide-cream animate-fade-in-up">
            This is <span className="text-gradient-amber">LUNA</span>.
          </h1>
          <p className="mt-[26px] text-[30px] leading-[1.45] text-slide-cream/85 max-w-[1040px] animate-fade-in-up" style={{ animationDelay: "0.15s" }}>
            Autonomous eyes on every plant, a forecast you can trust, and an agent that tells
            your team what to do next. Let's put it in your greenhouse.
          </p>
        </div>
        <div className="flex items-center gap-[36px] animate-fade-in" style={{ animationDelay: "0.5s" }}>
          <div className="h-[2px] w-[60px] gradient-amber rounded" />
          <span className="text-[17px] text-slide-cream/70 tracking-[0.15em] uppercase font-display">ai.iunu.com</span>
        </div>
      </div>
    </SlideLayout>
  );
}

// =============================================================================
// S · AI Strategy, the road to the self-steering greenhouse
// =============================================================================
export function SStrategy() {
  const stages = [
    { icon: <Eye className="w-6 h-6" />, t: "See", b: "Autonomous vision measures every plant, the ground truth.", now: true },
    { icon: <Lightbulb className="w-6 h-6" />, t: "Understand", b: "Signals synthesized into forecasts and one clear picture.", now: true },
    { icon: <MessageSquareText className="w-6 h-6" />, t: "Recommend", b: "Agents propose the next best action, in plain language.", now: true },
    { icon: <Zap className="w-6 h-6" />, t: "Act", b: "Approved actions execute automatically, the self-steering greenhouse.", now: false },
  ];
  return (
    <LunaSlide kicker="AI Strategy" label="AI Strategy">
      <LunaTitle>The Road to the <span className="text-gradient-amber">Self-Steering Greenhouse</span></LunaTitle>
      <LunaLead>LUNA isn't a dashboard bolt-on, it's the operating layer that moves the greenhouse from measured, to understood, to automatic.</LunaLead>
      <div className="grid grid-cols-4 gap-[16px] mt-[38px]">
        {stages.map((s, i) => (
          <div key={s.t} className={`relative rounded-[14px] border p-[26px] animate-fade-in-up ${s.now ? "border-slide-amber/40 bg-slide-amber/[0.07]" : "border-slide-cream/10 bg-slide-cream/[0.02]"}`} style={{ animationDelay: `${0.12 + i * 0.1}s` }}>
            <div className="w-[46px] h-[46px] rounded-[11px] bg-slide-amber/15 flex items-center justify-center text-slide-amber mb-[16px]">{s.icon}</div>
            <p className="font-display text-[24px] text-slide-cream mb-[8px]">{s.t}</p>
            <p className="text-[17px] leading-[1.4] text-slide-cream/72">{s.b}</p>
            <span className={`inline-block mt-[16px] text-[11px] tracking-[0.2em] uppercase px-[9px] py-[3px] rounded-full ${s.now ? "bg-slide-amber/20 text-slide-amber border border-slide-amber/40" : "bg-slide-cream/5 text-slide-cream/45 border border-slide-cream/12"}`}>{s.now ? "Live today" : "Where we're headed"}</span>
            {i < stages.length - 1 && <div className="absolute top-[46px] -right-[10px] text-slide-amber/50"><ArrowRight className="w-5 h-5" /></div>}
          </div>
        ))}
      </div>
    </LunaSlide>
  );
}

// =============================================================================
// S · Scouting, AI-directed  (swap Shot for Djamil's video when added)
// =============================================================================
export function SScouting() {
  const flow = [
    { icon: <ScanSearch className="w-5 h-5" />, t: "Detect", b: "LUNA spots an anomaly in the canopy, with the image and exact location." },
    { icon: <Bell className="w-5 h-5" />, t: "Alert", b: "The right person is notified before it spreads down the row." },
    { icon: <Route className="w-5 h-5" />, t: "Route the scout", b: "A prioritized route sends your team straight to what matters." },
    { icon: <RefreshCw className="w-5 h-5" />, t: "Verify", b: "The next image cycle confirms the crop recovered." },
  ];
  return (
    <LunaSlide kicker="Scouting" label="Scouting">
      <LunaTitle>Scouting, <span className="text-gradient-amber">Directed by AI</span></LunaTitle>
      <div className="grid grid-cols-[0.95fr_1.05fr] gap-[44px] items-center mt-[24px]">
        <figure className="animate-fade-in-up">
          <div className="rounded-[14px] overflow-hidden border border-slide-cream/12 bg-slide-dark-surface shadow-[0_24px_70px_rgba(0,0,0,0.5)]">
            <video src={scoutingVideo} autoPlay loop muted playsInline className="w-full h-full object-cover block" />
          </div>
          <figcaption className="mt-[12px] text-[15px] text-slide-cream/50 font-display tracking-[0.02em]">
            LUNA maps every detected issue to its exact spot in the greenhouse.
          </figcaption>
        </figure>
        <div className="space-y-[14px]">
          <p className="text-[22px] leading-[1.5] text-slide-cream/80">Stop walking every row on a fixed schedule. Let LUNA point your scouts at the plants that actually need eyes.</p>
          {flow.map((s) => (
            <div key={s.t} className="flex items-start gap-[16px]">
              <div className="w-[42px] h-[42px] rounded-[10px] bg-slide-amber/12 flex items-center justify-center text-slide-amber flex-shrink-0">{s.icon}</div>
              <div>
                <p className="font-display text-[21px] text-slide-cream">{s.t}</p>
                <p className="text-[17px] text-slide-cream/70 leading-[1.4]">{s.b}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </LunaSlide>
  );
}

// =============================================================================
// S · Simulator (interactive)
// =============================================================================
export function SSimulator() {
  return (
    <LunaSlide kicker="Live Demo · Simulator" label="Live Demo">
      <div>
        <LunaTitle>Run the <span className="text-gradient-amber">What-If</span></LunaTitle>
        <p className="text-[21px] text-slide-cream/70 mt-[10px]">Drag the inputs, LUNA projects fruit weight, harvest timing, and yield.</p>
      </div>
      <div className="flex-1 flex items-center justify-center mt-[16px]"><SimulatorMock /></div>
    </LunaSlide>
  );
}

// =============================================================================
// S · LUNA Vine Mast (the hardware), add product photos when available
// =============================================================================
export function SMast() {
  const [playing, setPlaying] = useState(false);
  return (
    <LunaSlide kicker="The Hardware" label="Vine Mast">
      <LunaTitle>The LUNA <span className="text-gradient-amber">Vine Mast</span></LunaTitle>
      <LunaLead>Overhead imaging built for high-wire vine crops. Deploy it fully autonomous, or operator-assisted.</LunaLead>
      <div className="grid grid-cols-2 gap-[32px] mt-[24px]">
        {/* Autonomous — click the tile to expand the video */}
        <div className="rounded-[16px] border border-slide-cream/12 bg-slide-cream/[0.02] overflow-hidden flex flex-col">
          <button
            onClick={(e) => { e.stopPropagation(); setPlaying(true); }}
            className="group relative block w-full h-[300px] bg-black overflow-hidden cursor-pointer"
          >
            <img src={mastUnits} alt="LUNA autonomous vine mast units" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/35 group-hover:bg-black/20 transition-colors flex flex-col items-center justify-center gap-[12px]">
              <div className="relative w-[74px] h-[74px] rounded-full bg-slide-amber flex items-center justify-center shadow-[0_12px_40px_rgba(0,0,0,0.45)] group-hover:scale-105 transition-transform">
                <span className="absolute inset-0 rounded-full bg-slide-amber/40 animate-ping" />
                <span className="relative w-0 h-0 border-y-[14px] border-y-transparent border-l-[22px] border-l-slide-dark ml-[6px]" />
              </div>
              <span className="font-display text-[14px] tracking-[0.06em] text-white bg-black/45 px-[14px] py-[6px] rounded-full">Click to watch it drive</span>
            </div>
          </button>
          <div className="p-[28px]">
            <div className="flex items-center gap-[14px] mb-[12px]">
              <div className="w-[46px] h-[46px] rounded-[11px] bg-slide-amber/15 flex items-center justify-center text-slide-amber flex-shrink-0"><Cpu className="w-6 h-6" /></div>
              <div><p className="font-display text-[24px] text-slide-cream leading-none">Autonomous unit</p><span className="text-[12px] tracking-[0.22em] uppercase text-slide-amber">Fully self-driving</span></div>
            </div>
            <ul className="space-y-[8px]">
              {["Drives the rows on its own, day and night", "Continuous full-canopy imaging, no operator"].map((p, i) => (
                <li key={i} className="flex items-start gap-[10px]"><div className="w-[6px] h-[6px] rounded-full bg-slide-amber/70 mt-[10px] flex-shrink-0" /><span className="text-[17px] text-slide-cream/80 leading-[1.4]">{p}</span></li>
              ))}
            </ul>
          </div>
        </div>

        {/* Semi-auto — photo */}
        <div className="rounded-[16px] border border-slide-cream/12 bg-slide-cream/[0.02] overflow-hidden flex flex-col">
          <div className="h-[300px] bg-black overflow-hidden">
            <img src={mastGreenhouse} alt="LUNA vine mast deployed in a greenhouse" className="w-full h-full object-cover" />
          </div>
          <div className="p-[28px]">
            <div className="flex items-center gap-[14px] mb-[12px]">
              <div className="w-[46px] h-[46px] rounded-[11px] bg-slide-amber/15 flex items-center justify-center text-slide-amber flex-shrink-0"><Hand className="w-6 h-6" /></div>
              <div><p className="font-display text-[24px] text-slide-cream leading-none">Semi-auto unit</p><span className="text-[12px] tracking-[0.22em] uppercase text-slide-amber">Operator-assisted</span></div>
            </div>
            <ul className="space-y-[8px]">
              {["Guided capture with a technician", "Ideal for smaller bays or a phased rollout"].map((p, i) => (
                <li key={i} className="flex items-start gap-[10px]"><div className="w-[6px] h-[6px] rounded-full bg-slide-amber/70 mt-[10px] flex-shrink-0" /><span className="text-[17px] text-slide-cream/80 leading-[1.4]">{p}</span></li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {playing &&
        createPortal(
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
// APPENDIX · Case Studies
// =============================================================================

const CASE_STUDIES: { title: string; result: string; summary: string; href: string; pages: string[] }[] = [
  {
    title: "Les Paysans de Rougeline",
    result: "93% yield-forecast accuracy across its tomato operations",
    summary:
      "France's largest fresh-produce co-operative deployed LUNA AI across its tomato operations. Scanning 10%+ of the crop, versus roughly 0.016% by hand, the pilot reached 93% forecast accuracy, surfaced €23,000 in labour savings from a single analysis, and avoided €30,000 in cost by catching a 15-tonne surplus it would otherwise have missed.",
    href: rougelinePdf,
    pages: [rougeline1, rougeline2, rougeline3],
  },
  {
    title: "Savoura",
    result: "Diagnosed a caliber shortfall and recovered a US retail account",
    summary:
      "When fruit size at Savoura's certified-organic Quebec site fell below a US customer's 100-gram minimum, LUNA AI tracked the recovery truss by truss. Savoura committed a specific restock date and delivered, hitting 30,000 kg per harvest day at peak recovery, roughly 2× the caliber-constrained weeks.",
    href: savouraPdf,
    pages: [savoura1, savoura2, savoura3],
  },
  {
    title: "Topline Farms",
    result: "Avoided up to $50,000 in yield loss with compartment-level management",
    summary:
      "Moving from greenhouse-wide averages to continuous zone-level crop data gave this Ontario beef-tomato facility the visibility to catch a stress imbalance before it reached the harvest floor, avoiding an estimated $50,000 in crop-value loss, spotting the imbalance up to two weeks earlier, and running six independent climate strategies in place of one facility-wide approach.",
    href: toplinePdf,
    pages: [topline1, topline2, topline3],
  },
];

export function SA1Divider() {
  return (
    <SlideLayout>
      <div className="flex flex-col items-center justify-center h-full">
        <IUNULogo size={44} className="mb-[36px] opacity-40" />
        <p className="text-slide-amber text-[22px] tracking-[0.4em] uppercase font-display font-semibold mb-[16px]">
          Appendix
        </p>
        <h2 className="font-display font-bold text-[72px] text-slide-cream/85">Case Studies</h2>
        <p className="text-[20px] text-slide-cream/50 mt-[20px]">Click any study to open the full write-up.</p>
        <div className="w-[120px] h-[2px] bg-slide-amber/30 mt-[32px]" />
      </div>
    </SlideLayout>
  );
}

export function SA2Cases() {
  const [open, setOpen] = useState<number | null>(0);
  const [viewer, setViewer] = useState<{ title: string; pages: string[]; pdf: string } | null>(null);
  return (
    <LunaSlide kicker="Appendix · Case Studies" label="Appendix">
      <LunaTitle>Read the <span className="text-gradient-amber">Full Studies</span></LunaTitle>
      <div className="space-y-[14px] mt-[32px]">
        {CASE_STUDIES.map((c, i) => {
          const isOpen = open === i;
          return (
            <div key={i} className="rounded-[16px] border border-slide-cream/12 bg-slide-cream/[0.02] overflow-hidden">
              <button
                onClick={(e) => { e.stopPropagation(); setOpen(isOpen ? null : i); }}
                className="w-full flex items-center justify-between gap-4 px-[32px] py-[22px] text-left hover:bg-slide-cream/[0.03] transition-colors"
              >
                <div>
                  <p className="font-display text-[25px] text-slide-cream">{c.title}</p>
                  <p className="text-[18px] text-slide-amber mt-[4px]">{c.result}</p>
                </div>
                <ChevronDown className={`w-6 h-6 text-slide-cream/50 transition-transform flex-shrink-0 ${isOpen ? "rotate-180" : ""}`} />
              </button>
              {isOpen && (
                <div className="px-[32px] pb-[24px] animate-fade-in">
                  <p className="text-[19px] leading-[1.5] text-slide-cream/80 max-w-[1440px]">{c.summary}</p>
                  <button
                    onClick={(e) => { e.stopPropagation(); setViewer({ title: c.title, pages: c.pages, pdf: c.href }); }}
                    className="inline-flex items-center gap-[8px] mt-[16px] text-[17px] text-slide-amber font-display hover:underline"
                  >
                    View the case study <ExternalLink className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {viewer &&
        createPortal(
          <div className="fixed inset-0 z-[10000] flex flex-col bg-[hsl(var(--slide-dark))]">
            <div className="flex items-center justify-between px-[28px] py-[16px] border-b border-slide-cream/15 bg-[hsl(var(--slide-dark-surface))]">
              <button
                onClick={() => setViewer(null)}
                className="inline-flex items-center gap-[8px] rounded-lg bg-slide-amber/15 hover:bg-slide-amber hover:text-slide-dark text-slide-amber font-display text-[16px] px-[16px] py-[9px] transition-colors"
              >
                <ChevronLeft className="w-5 h-5" /> Back to presentation
              </button>
              <span className="font-display text-[16px] text-slide-cream/75 tracking-[0.02em]">{viewer.title}</span>
              <a
                href={viewer.pdf}
                download
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-[8px] rounded-lg border border-slide-cream/20 hover:border-slide-amber text-slide-cream/85 hover:text-slide-amber font-display text-[15px] px-[16px] py-[9px] transition-colors"
              >
                <Download className="w-4 h-4" /> Full PDF
              </a>
            </div>
            <div className="flex-1 overflow-auto py-[30px] px-[20px]">
              <div className="mx-auto w-full max-w-[900px] flex flex-col gap-[20px]">
                {viewer.pages.map((src, i) => (
                  <div key={i} className="bg-white rounded-[8px] shadow-[0_20px_60px_rgba(0,0,0,0.5)] overflow-hidden">
                    <img src={src} alt={viewer.title + " case study page " + (i + 1)} className="block w-full" />
                  </div>
                ))}
              </div>
            </div>
          </div>,
          document.body,
        )}
    </LunaSlide>
  );
}
