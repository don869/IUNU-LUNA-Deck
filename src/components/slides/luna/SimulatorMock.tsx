import { useState } from "react";
import { Sparkles, Sun, Thermometer, Sprout, TrendingUp, CalendarDays, Scale } from "lucide-react";

// =============================================================================
// Interactive "LUNA Simulator" mock, drag the inputs, watch the projected
// vine outcomes update. Illustrative model (no backend); all values generic.
// =============================================================================

function Slider({
  label, icon, min, max, step, value, unit, onChange,
}: {
  label: string; icon: React.ReactNode; min: number; max: number; step: number;
  value: number; unit: string; onChange: (v: number) => void;
}) {
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <div>
      <div className="flex items-center justify-between mb-[8px]">
        <span className="inline-flex items-center gap-[8px] text-[15px] text-[#4a4740] font-medium">
          <span className="text-[#c98a1a]">{icon}</span>{label}
        </span>
        <span className="text-[15px] font-semibold text-[#2a2a2a]">{value}{unit}</span>
      </div>
      <input
        type="range" min={min} max={max} step={step} value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="w-full h-[6px] rounded-full appearance-none cursor-pointer"
        style={{ background: `linear-gradient(to right, #c98a1a ${pct}%, #e7e5df ${pct}%)` }}
      />
    </div>
  );
}

function Out({ icon, label, value, sub }: { icon: React.ReactNode; label: string; value: string; sub?: string }) {
  return (
    <div className="rounded-xl border border-[#e7e5df] bg-[#faf9f6] px-[20px] py-[16px]">
      <div className="flex items-center gap-[8px] text-[13px] text-[#79766e] mb-[6px]">
        <span className="text-[#7c9a6b]">{icon}</span>{label}
      </div>
      <p className="font-display font-bold text-[30px] text-[#2a2a2a] leading-none">{value}</p>
      {sub && <p className="text-[12px] text-[#9a978f] mt-[5px]">{sub}</p>}
    </div>
  );
}

export default function SimulatorMock() {
  const [dli, setDli] = useState(18);      // mol/m²/day
  const [temp, setTemp] = useState(21);    // °C day
  const [load, setLoad] = useState(2.8);   // stems/m²

  // --- illustrative model (not a real agronomic model) ---------------------
  const fruitWeight = Math.round(210 + (dli - 18) * 4.2 + (temp - 21) * 3.0 - (load - 2.8) * 18);
  const harvestShift = (dli - 18) * -0.28 + (temp - 21) * -0.45; // weeks earlier(-)/later(+)
  const harvestWk = 26 + harvestShift;
  const harvestLabel = `Wk ${Math.round(harvestWk)}`;
  const weeklyYield = (3.6 + (load - 2.8) * 1.6 + (dli - 18) * 0.10).toFixed(1);
  // vegetative(0) ... generative(100)
  const balance = Math.max(4, Math.min(96, Math.round(50 + (temp - 21) * 9 + (dli - 18) * 3 - (load - 2.8) * 10)));

  return (
    <div
      onClick={(e) => e.stopPropagation()}
      className="w-[1180px] h-[700px] rounded-[16px] overflow-hidden bg-white shadow-[0_30px_80px_rgba(0,0,0,0.45)] ring-1 ring-black/10 flex flex-col text-left"
    >
      <div className="flex items-center justify-between px-6 py-3 border-b border-[#ececec]">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-[#c98a1a]" />
          <span className="font-display font-bold tracking-[0.12em] text-[18px] text-[#2a2a2a]">LUNA <span className="text-[#c98a1a]">Simulator</span></span>
        </div>
        <span className="text-[13px] text-[#9a978f]">What-if · vine crop</span>
      </div>

      <div className="flex-1 grid grid-cols-[0.9fr_1.1fr] gap-0 overflow-hidden">
        {/* Inputs */}
        <div className="p-8 border-r border-[#ececec] flex flex-col justify-center gap-[26px]">
          <p className="text-[15px] text-[#79766e] -mb-[6px]">Adjust the crop strategy, projections update live.</p>
          <Slider label="Light (DLI)" icon={<Sun className="w-4 h-4" />} min={10} max={28} step={1} value={dli} unit=" mol" onChange={setDli} />
          <Slider label="Day temperature" icon={<Thermometer className="w-4 h-4" />} min={17} max={26} step={0.5} value={temp} unit="°C" onChange={setTemp} />
          <Slider label="Crop load" icon={<Sprout className="w-4 h-4" />} min={2.0} max={3.4} step={0.1} value={load} unit=" st/m²" onChange={setLoad} />
        </div>

        {/* Outputs */}
        <div className="p-8 flex flex-col justify-center gap-[18px]">
          <p className="font-display text-[17px] text-[#3a3730]">Projected outcome</p>
          <div className="grid grid-cols-3 gap-[14px]">
            <Out icon={<Scale className="w-4 h-4" />} label="Fruit weight" value={`${fruitWeight} g`} sub="avg at harvest" />
            <Out icon={<CalendarDays className="w-4 h-4" />} label="Harvest" value={harvestLabel} sub={harvestShift <= -0.5 ? "earlier" : harvestShift >= 0.5 ? "later" : "on plan"} />
            <Out icon={<TrendingUp className="w-4 h-4" />} label="Weekly yield" value={`${weeklyYield}`} sub="kg/m²/wk" />
          </div>

          <div className="rounded-xl border border-[#e7e5df] bg-[#faf9f6] px-[20px] py-[16px]">
            <div className="flex items-center justify-between text-[13px] text-[#79766e] mb-[10px]">
              <span>Crop balance</span>
              <span className="font-semibold text-[#2a2a2a]">{balance < 45 ? "Vegetative" : balance > 55 ? "Generative" : "Balanced"}</span>
            </div>
            <div className="relative h-[10px] rounded-full bg-gradient-to-r from-[#7c9a6b] via-[#e7e5df] to-[#c98a1a]">
              <div className="absolute top-1/2 -translate-y-1/2 w-[16px] h-[16px] rounded-full bg-white ring-2 ring-[#2a2a2a] shadow" style={{ left: `calc(${balance}% - 8px)` }} />
            </div>
            <div className="flex justify-between text-[11px] text-[#9a978f] mt-[6px]"><span>Vegetative</span><span>Generative</span></div>
          </div>

          <p className="text-[11px] text-[#b3b0a8]">Illustrative model. LUNA's live simulator runs on your facility's own crop, climate, and history.</p>
        </div>
      </div>
    </div>
  );
}
