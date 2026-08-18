import { useState } from "react";
import { Sparkles, ArrowRight, Plus, Bot, ChevronLeft, TrendingDown, TriangleAlert } from "lucide-react";

// =============================================================================
// Interactive "Ask LUNA" mock, a clickable, anonymized recreation of the real
// Ask LUNA decision-support agent. No live backend: topic cards reveal canned,
// realistic agent responses. All names/varieties/sites are generic.
// =============================================================================

type TopicKey = "summary" | "compare" | "plan";

const TOPICS: { key: TopicKey; title: string; blurb: string }[] = [
  { key: "summary", title: "Summarize Crop", blurb: "What has changed, what to check, and where to focus your time." },
  { key: "compare", title: "Compare Varieties", blurb: "Which variety has the edge, why, and where to steer each one." },
  { key: "plan", title: "Update Crop Plan", blurb: "Which inputs to fix, which targets to update, and what to set them to." },
];

function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-[#f0efe9] text-[#6b675c] text-[13px] px-3 py-1 font-medium">
      {children}
    </span>
  );
}

function Table({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <div className="rounded-lg border border-[#e7e5df] overflow-hidden">
      <div className="grid" style={{ gridTemplateColumns: `repeat(${head.length}, minmax(0,1fr))` }}>
        {head.map((h, i) => (
          <div key={i} className="bg-[#f6f5f1] text-[#3a3730] text-[14px] font-semibold px-4 py-2 border-b border-[#e7e5df]">{h}</div>
        ))}
        {rows.map((r, ri) =>
          r.map((c, ci) => (
            <div key={`${ri}-${ci}`} className={`text-[15px] px-4 py-2 border-b border-[#efeee9] ${ci === 0 ? "text-[#3a3730] font-medium" : "text-[#55514a]"}`}>{c}</div>
          )),
        )}
      </div>
    </div>
  );
}

function Callout({ tone, title, children }: { tone: "steer" | "risk"; title: string; children: React.ReactNode }) {
  const ok = tone === "steer";
  return (
    <div className={`rounded-lg p-4 ${ok ? "bg-[#eef6f0] border border-[#cfe6d6]" : "bg-[#fdf1ef] border border-[#f3d6cf]"}`}>
      <div className="flex items-center gap-2 mb-1">
        {ok ? <TrendingDown className="w-4 h-4 text-[#1f7a4d]" /> : <TriangleAlert className="w-4 h-4 text-[#b5432f]" />}
        <span className={`text-[14px] font-semibold ${ok ? "text-[#1f7a4d]" : "text-[#b5432f]"}`}>{title}</span>
      </div>
      <p className="text-[15px] leading-[1.5] text-[#4a4740]">{children}</p>
    </div>
  );
}

function Response({ topic }: { topic: TopicKey }) {
  if (topic === "summary") {
    return (
      <div className="space-y-4">
        <p className="text-[16px] leading-[1.55] text-[#3a3730]">
          <b>Greenhouse 3 · Week 48 of 52.</b> Overall the crop is tracking to plan, but two rows are lagging on canopy
          growth and one bay is running a persistent humidity deficit that is starting to limit fruit expansion.
        </p>
        <Table
          head={["Metric", "Wk 24", "Wk 25", "Wk 26", "Wk 27"]}
          rows={[
            ["Weekly Growth", "15–17 cm", "15–17 cm", "15–17 cm", "15–17 cm"],
            ["Fruit Weight", "248 g", "250 g", "250 g", "250 g"],
          ]}
        />
        <Callout tone="steer" title="Steering Recommendation">
          Closing the humidity-deficit gap (+47% day / +31% night) is the priority, it is limiting cell expansion and
          slowing weekly growth. Monitor growth rate weekly; if it hasn't stabilized by Wk 25, adopt the revised targets.
        </Callout>
        <Callout tone="risk" title="Risk if Ignored">
          Continued humidity deficits risk plant stress and reduced late-stage yield as the crop can't hold turgor for
          fruit expansion.
        </Callout>
      </div>
    );
  }
  if (topic === "compare") {
    return (
      <div className="space-y-4">
        <p className="text-[16px] leading-[1.55] text-[#3a3730]">
          Comparing <b>Variety A</b> and <b>Variety B</b> across Greenhouse 3, both are tracking near the season plan, 
          but they want different steering right now.
        </p>
        <Table
          head={["", "Fruit set", "Flowering height", "Vs. plan"]}
          rows={[
            ["Variety A", "On target", "+3 cm generative", "Closest to plan"],
            ["Variety B", "Slightly ahead", "−2 cm vegetative", "Steer generative"],
          ]}
        />
        <Callout tone="steer" title="Steering Recommendation">
          Variety A is balanced, hold. Variety B is running vegetative; a small day-temperature and EC nudge will pull it
          back toward generative without costing fruit set.
        </Callout>
      </div>
    );
  }
  return (
    <div className="space-y-4">
      <p className="text-[16px] leading-[1.55] text-[#3a3730]">
        <b>Crop Plan Review · Phase 2.</b> 0 outcome targets need plan changes, they're tracking well. One input lever
        has drifted and is worth fixing first.
      </p>
      <Table
        head={["Lever", "Currently", "Plan", "Gap"]}
        rows={[["Plant Density", "2.48 stems/m²", "2.9–3.1 stems/m²", "−17%"]]}
      />
      <Callout tone="steer" title="Steering Recommendation">
        Outcomes are on plan, but plant density has drifted 17% below target. If this was an intentional late-season drop,
        no action needed, otherwise review stem-maintenance practices.
      </Callout>
      <Callout tone="risk" title="Risk if Ignored">
        Running at lower density risks missing final yield-volume targets as the crop finishes its cycle.
      </Callout>
    </div>
  );
}

export default function AskLunaMock() {
  const [topic, setTopic] = useState<TopicKey | null>(null);

  return (
    <div
      onClick={(e) => e.stopPropagation()}
      className="w-[1180px] h-[720px] rounded-[16px] overflow-hidden bg-white shadow-[0_30px_80px_rgba(0,0,0,0.45)] ring-1 ring-black/10 flex flex-col text-left"
    >
      {/* App header */}
      <div className="flex items-center justify-between px-5 py-3 border-b border-[#ececec]">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-[#c98a1a]" />
          <span className="font-display font-bold tracking-[0.12em] text-[18px] text-[#2a2a2a]">
            ASK <span className="text-[#c98a1a]">LUNA</span>
          </span>
          <span className="ml-1 rounded-full bg-[#fcefd6] text-[#b0791a] text-[10px] font-bold tracking-widest px-2 py-[2px]">ALPHA</span>
        </div>
        <span className="text-[13px] text-[#9a978f]">Grower workspace</span>
      </div>

      {/* Body */}
      <div className="flex-1 overflow-hidden px-8 py-6">
        {topic === null ? (
          <div className="h-full flex flex-col">
            <div className="flex items-start gap-3 mb-8">
              <div className="w-10 h-10 rounded-full bg-[#f3efe6] flex items-center justify-center flex-shrink-0">
                <Sparkles className="w-5 h-5 text-[#c98a1a]" />
              </div>
              <p className="text-[19px] leading-[1.5] text-[#3a3730] max-w-[760px] pt-1">
                Explore key growing areas below, tap a topic to analyze your data and get targeted recommendations to
                improve yield, quality, and operations.
              </p>
            </div>
            <div className="space-y-3 max-w-[720px]">
              {TOPICS.map((t) => (
                <button
                  key={t.key}
                  onClick={() => setTopic(t.key)}
                  className="w-full flex items-center justify-between gap-4 rounded-xl border border-[#e7e5df] bg-white hover:bg-[#faf9f6] hover:border-[#c98a1a]/50 transition-colors px-5 py-4 text-left group"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-9 h-9 rounded-lg bg-[#f3efe6] flex items-center justify-center flex-shrink-0">
                      <Bot className="w-5 h-5 text-[#7c9a6b]" />
                    </div>
                    <div>
                      <p className="text-[17px] font-semibold text-[#2a2a2a]">{t.title}</p>
                      <p className="text-[14px] text-[#79766e]">{t.blurb}</p>
                    </div>
                  </div>
                  <ArrowRight className="w-5 h-5 text-[#c1beb5] group-hover:text-[#c98a1a] transition-colors" />
                </button>
              ))}
            </div>
            <p className="mt-auto text-[12px] text-[#b3b0a8]">
              Grounded in your facility's own sensor, camera, and crop data, nothing leaves your private environment.
            </p>
          </div>
        ) : (
          <div className="h-full flex flex-col">
            <button
              onClick={() => setTopic(null)}
              className="inline-flex items-center gap-1 text-[14px] text-[#79766e] hover:text-[#c98a1a] mb-4 self-start"
            >
              <ChevronLeft className="w-4 h-4" /> New chat
            </button>
            <div className="mb-4">
              <span className="inline-block rounded-lg bg-[#f3efe6] text-[#5a564d] text-[15px] px-4 py-2">
                {TOPICS.find((t) => t.key === topic)!.title}, Greenhouse 3
              </span>
            </div>
            <div className="flex-1 overflow-auto pr-2">
              <Response topic={topic} />
            </div>
          </div>
        )}
      </div>

      {/* Input bar */}
      <div className="px-8 pb-5">
        <div className="rounded-xl border border-[#e7e5df] px-4 py-3 flex items-center justify-between">
          <span className="text-[15px] text-[#b3b0a8]">What can I help you with today?</span>
          <div className="flex items-center gap-2">
            <Pill><Plus className="w-3.5 h-3.5" /> Decision Agents</Pill>
          </div>
        </div>
        <p className="text-[11px] text-[#c1beb5] text-center mt-2">
          Your chats aren't used to train models. This AI may display inaccurate info, double-check its responses.
        </p>
      </div>
    </div>
  );
}
