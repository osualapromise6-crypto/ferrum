import { useMemo, useState } from "react";
import { cn } from "@/utils/cn";
import { RevealLines, SectionLabel } from "./ui";

type Unit = "kg" | "lb";
type Plate = { w: number; color: string; h: number; t: number };

const RED = "#d42a26";
const BLUE = "#1d5fc4";
const YELLOW = "#e9c11c";
const GREEN = "#1f8a4c";
const WHITE = "#ece8df";
const CHROME = "#a3a19b";

// IPF competition colour coding. h = diameter (% of a 450 mm plate), t = thickness (mm-ish).
const PLATES: Record<Unit, Plate[]> = {
  kg: [
    { w: 25, color: RED, h: 100, t: 22 },
    { w: 20, color: BLUE, h: 100, t: 19 },
    { w: 15, color: YELLOW, h: 89, t: 16 },
    { w: 10, color: GREEN, h: 74, t: 13 },
    { w: 5, color: WHITE, h: 52, t: 11 },
    { w: 2.5, color: RED, h: 42, t: 9 },
    { w: 1.25, color: CHROME, h: 35, t: 7 },
  ],
  lb: [
    { w: 55, color: RED, h: 100, t: 24 },
    { w: 45, color: BLUE, h: 100, t: 21 },
    { w: 35, color: YELLOW, h: 89, t: 17 },
    { w: 25, color: GREEN, h: 76, t: 14 },
    { w: 10, color: WHITE, h: 54, t: 11 },
    { w: 5, color: RED, h: 44, t: 9 },
    { w: 2.5, color: CHROME, h: 36, t: 7 },
  ],
};
const BAR: Record<Unit, number> = { kg: 20, lb: 45 };
const STEP: Record<Unit, number> = { kg: 2.5, lb: 5 };
const RANGE: Record<Unit, [number, number]> = { kg: [20, 320], lb: [45, 700] };
const PCTS = [100, 95, 90, 85, 80, 75, 70, 65, 60];
const REPS_AT = [1, 2, 4, 6, 8, 10, 12, 15, 20];

const roundTo = (v: number, step: number) => Math.round(v / step) * step;
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const fmt = (v: number) => String(Math.round(v * 100) / 100);

function estimate1RM(w: number, r: number) {
  if (r <= 1) return w;
  const epley = w * (1 + r / 30);
  const brzycki = (w * 36) / (37 - r);
  return (epley + brzycki) / 2;
}

function loadBar(target: number, unit: Unit) {
  const bar = BAR[unit];
  let side = Math.max(0, (target - bar) / 2);
  const plates: Plate[] = [];
  for (const p of PLATES[unit]) {
    while (side + 1e-9 >= p.w && plates.length < 14) {
      plates.push(p);
      side -= p.w;
    }
  }
  const loaded = bar + plates.reduce((a, p) => a + p.w, 0) * 2;
  return { plates, loaded };
}

const steel = "bg-[linear-gradient(180deg,#e9e6df_0%,#9a978f_50%,#55534e_100%)]";

function PlateEl({ p, i, side }: { p: Plate; i: number; side: "l" | "r" }) {
  return (
    <div
      className="relative shrink-0"
      style={{
        height: `${p.h * 0.84}%`,
        width: `${p.t * 0.105}cqw`,
        background: `linear-gradient(90deg, rgba(255,255,255,0.24), rgba(255,255,255,0) 32%, rgba(0,0,0,0.3) 100%), ${p.color}`,
        boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.12)",
        borderRadius: "0.3cqw",
        animation: `plate-${side} 0.7s cubic-bezier(0.16,1,0.3,1) both`,
        animationDelay: `${i * 45}ms`,
      }}
    >
      <span className="absolute inset-x-0 top-1/2 h-[7%] -translate-y-1/2 bg-black/30" />
    </div>
  );
}

function Barbell({ plates }: { plates: Plate[] }) {
  return (
    <div className="@container relative mx-auto aspect-[3.3/1] w-full max-w-[1200px] select-none" aria-hidden>
      <div className="absolute inset-x-[4%] bottom-[3%] h-[4%] bg-black/80 blur-md" />
      <div className={cn("absolute left-[24%] right-[24%] top-1/2 h-[2.6%] -translate-y-1/2", steel)} />
      <div className="absolute left-[31%] right-[52.5%] top-1/2 h-[2.6%] -translate-y-1/2 bg-[repeating-linear-gradient(90deg,transparent_0_2px,rgba(0,0,0,0.45)_2px_3px)]" />
      <div className="absolute left-[52.5%] right-[31%] top-1/2 h-[2.6%] -translate-y-1/2 bg-[repeating-linear-gradient(90deg,transparent_0_2px,rgba(0,0,0,0.45)_2px_3px)]" />
      <div className={cn("absolute left-[23%] top-1/2 h-[13%] w-[1.1%] -translate-y-1/2", steel)} />
      <div className={cn("absolute right-[23%] top-1/2 h-[13%] w-[1.1%] -translate-y-1/2", steel)} />
      <div className={cn("absolute left-[1%] top-1/2 h-[5.5%] w-[22%] -translate-y-1/2", steel)} />
      <div className={cn("absolute right-[1%] top-1/2 h-[5.5%] w-[22%] -translate-y-1/2", steel)} />
      <div className="absolute inset-y-0 right-[77%] flex flex-row-reverse items-center gap-[0.18cqw]">
        {plates.map((p, i) => (
          <PlateEl key={`l${i}-${p.w}`} p={p} i={i} side="l" />
        ))}
      </div>
      <div className="absolute inset-y-0 left-[77%] flex items-center gap-[0.18cqw]">
        {plates.map((p, i) => (
          <PlateEl key={`r${i}-${p.w}`} p={p} i={i} side="r" />
        ))}
      </div>
    </div>
  );
}

export default function Calculator() {
  const [unit, setUnit] = useState<Unit>("kg");
  const [weight, setWeight] = useState(140);
  const [reps, setReps] = useState(5);
  const [pct, setPct] = useState(85);

  const [min, max] = RANGE[unit];
  const safeW = clamp(weight || 0, 0, max * 2);
  const orm = estimate1RM(safeW, reps);
  const ormShown = roundTo(orm, unit === "kg" ? 0.5 : 1);
  const target = Math.max(BAR[unit], roundTo((orm * pct) / 100, STEP[unit]));
  const { plates, loaded } = useMemo(() => loadBar(target, unit), [target, unit]);
  const fill = clamp(((weight - min) / (max - min)) * 100, 0, 100);

  const switchUnit = (u: Unit) => {
    if (u === unit) return;
    const conv = u === "lb" ? weight * 2.20462 : weight / 2.20462;
    setWeight(clamp(roundTo(conv, STEP[u]), RANGE[u][0], RANGE[u][1]));
    setUnit(u);
  };
  const nudge = (d: number) => setWeight((w) => clamp(roundTo(w + d * STEP[unit], STEP[unit]), min, max));

  return (
    <section id="calculator" className="relative border-t border-line bg-iron px-5 py-24 md:px-8 md:py-36">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionLabel index="04">The calculator</SectionLabel>
          <RevealLines
            className="mt-8 font-display text-[16vw] font-black uppercase leading-[0.82] md:text-[9vw] lg:text-[6.2vw]"
            lines={[
              "Do the math.",
              <>
                Then do <span className="text-molten">the reps.</span>
              </>,
            ]}
          />
          <p data-reveal className="mt-8 max-w-md leading-relaxed text-bone/70">
            Punch in a recent set. We'll estimate your one-rep max, build your working percentages and show you exactly what to load — in IPF competition colours,
            same as the plates on our floor.
          </p>
        </div>

        <div className="lg:col-span-7">
          <div className="grid border border-line bg-ink sm:grid-cols-2">
            <div className="border-b border-line p-5 sm:border-b-0 sm:border-r md:p-7">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-ash">Your set</span>
                <div className="flex border border-line font-mono text-[10.5px] uppercase tracking-[0.18em]" role="group" aria-label="Units">
                  {(["kg", "lb"] as Unit[]).map((u) => (
                    <button
                      key={u}
                      type="button"
                      onClick={() => switchUnit(u)}
                      aria-pressed={unit === u}
                      className={cn("px-3 py-1.5 transition-colors", unit === u ? "bg-bone text-ink" : "text-ash hover:text-bone")}
                    >
                      {u}
                    </button>
                  ))}
                </div>
              </div>

              <label htmlFor="calc-w" className="mt-8 block font-mono text-[10.5px] uppercase tracking-[0.18em] text-ash">
                Weight lifted
              </label>
              <div className="mt-2 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => nudge(-1)}
                  aria-label="Decrease weight"
                  className="grid h-11 w-11 shrink-0 place-items-center border border-line text-xl transition-colors hover:border-molten hover:text-molten"
                >
                  −
                </button>
                <div className="flex min-w-0 flex-1 items-baseline justify-center gap-1">
                  <input
                    id="calc-w"
                    type="number"
                    inputMode="decimal"
                    value={weight}
                    min={min}
                    max={max}
                    step={STEP[unit]}
                    onChange={(e) => setWeight(Number(e.target.value))}
                    onBlur={() => setWeight((w) => clamp(roundTo(w || min, STEP[unit]), min, max))}
                    className="w-full min-w-0 bg-transparent text-center font-display text-7xl font-black leading-none tabular-nums outline-none"
                  />
                  <span className="font-mono text-xs uppercase text-ash">{unit}</span>
                </div>
                <button
                  type="button"
                  onClick={() => nudge(1)}
                  aria-label="Increase weight"
                  className="grid h-11 w-11 shrink-0 place-items-center border border-line text-xl transition-colors hover:border-molten hover:text-molten"
                >
                  +
                </button>
              </div>
              <input
                type="range"
                aria-label="Weight slider"
                className="range mt-5"
                min={min}
                max={max}
                step={STEP[unit]}
                value={clamp(weight, min, max)}
                onChange={(e) => setWeight(Number(e.target.value))}
                style={{ ["--p" as string]: `${fill}%` }}
              />

              <div className="mt-8 font-mono text-[10.5px] uppercase tracking-[0.18em] text-ash">Reps</div>
              <div className="mt-3 grid grid-cols-5 gap-1.5">
                {Array.from({ length: 10 }, (_, i) => i + 1).map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setReps(r)}
                    aria-pressed={reps === r}
                    className={cn(
                      "h-10 border font-mono text-sm tabular-nums transition-colors",
                      reps === r ? "border-molten bg-molten text-ink" : "border-line text-bone/70 hover:border-bone/40 hover:text-bone",
                    )}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col justify-between gap-8 p-5 md:p-7">
              <div className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-ash">Estimated 1RM</div>
              <div>
                <div className="flex items-start overflow-hidden font-display text-[length:clamp(84px,9vw,150px)] font-black leading-[0.8] tabular-nums text-molten">
                  <span key={`${ormShown}-${unit}`} className="inline-block animate-rise">
                    {fmt(ormShown)}
                  </span>
                  <span className="ml-2 mt-2 font-mono text-sm font-medium text-ash">{unit}</span>
                </div>
                <p className="mt-5 text-sm leading-relaxed text-bone/60">
                  Average of the Epley and Brzycki formulas. Most honest under ten reps — past that you're measuring stamina, not strength.
                </p>
              </div>
              <div className="border-t border-line pt-4 font-mono text-[10.5px] uppercase tracking-[0.16em] text-ash">
                {fmt(safeW)} {unit} × {reps} → <span className="text-bone">{fmt(ormShown)} {unit}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-14 border border-line bg-ink md:mt-20">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line px-5 py-4 md:px-7">
          <div className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-ash">
            On the bar — <span className="text-bone">{pct}%</span> of your 1RM
          </div>
          <div className="flex flex-wrap gap-x-4 gap-y-2">
            {PLATES[unit].map((p) => (
              <span key={p.w} className="flex items-center gap-1.5 font-mono text-[10px] tabular-nums text-ash">
                <span className="h-3 w-1.5" style={{ background: p.color }} />
                {fmt(p.w)}
              </span>
            ))}
          </div>
        </div>
        <div className="px-3 py-8 md:px-10 md:py-12">
          <Barbell plates={plates} />
          <div className="mt-6 flex flex-col items-center gap-2 text-center">
            <div className="font-display text-5xl font-black tabular-nums md:text-6xl">
              {fmt(loaded)} <span className="font-mono text-sm font-medium text-ash">{unit}</span>
            </div>
            <div className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-ash">
              {BAR[unit]} {unit} bar
              {plates.length ? (
                <>
                  {" "}
                  + per side: <span className="text-bone">{plates.map((p) => fmt(p.w)).join(" · ")}</span>
                </>
              ) : (
                " — empty bar"
              )}
            </div>
          </div>
        </div>
        <div className="grid grid-cols-3 border-t border-line sm:grid-cols-9">
          {PCTS.map((p, i) => {
            const w = Math.max(BAR[unit], roundTo((orm * p) / 100, STEP[unit]));
            const on = pct === p;
            return (
              <button
                key={p}
                type="button"
                onClick={() => setPct(p)}
                aria-pressed={on}
                className={cn(
                  "flex flex-col items-start gap-1 border-b border-r border-line p-3 text-left transition-colors last:border-r-0 sm:border-b-0 md:p-4",
                  on ? "bg-molten text-ink" : "hover:bg-steel",
                )}
              >
                <span className={cn("font-mono text-[10px] uppercase tracking-[0.16em]", on ? "text-ink/70" : "text-ash")}>{p}%</span>
                <span className="font-display text-2xl font-black tabular-nums md:text-3xl">{fmt(w)}</span>
                <span className={cn("font-mono text-[10px] uppercase tracking-[0.12em]", on ? "text-ink/70" : "text-ash")}>× {REPS_AT[i]} reps</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
