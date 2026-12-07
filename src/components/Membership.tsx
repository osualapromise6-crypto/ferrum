import { useState } from "react";
import { TIERS } from "@/lib/data";
import { scrollToTarget } from "@/lib/scroll";
import { cn } from "@/utils/cn";
import { Btn, RevealLines, SectionLabel } from "./ui";

export default function Membership() {
  const [annual, setAnnual] = useState(false);

  return (
    <section id="membership" className="relative border-t border-line bg-ink px-5 py-24 md:px-8 md:py-36">
      <div className="grid gap-10 md:grid-cols-12 md:items-end">
        <div className="md:col-span-8">
          <SectionLabel index="07">Membership</SectionLabel>
          <RevealLines
            className="mt-8 font-display text-[14vw] font-black uppercase leading-[0.82] md:text-[7.4vw]"
            lines={["No contracts.", "No joining fee.", <span className="text-molten">No nonsense.</span>]}
          />
        </div>
        <div className="md:col-span-4">
          <p data-reveal className="max-w-sm leading-relaxed text-bone/70">
            Month to month. Freeze any time. Cancel with one email — we'll even say thanks.
          </p>
          <div data-reveal className="mt-8 inline-flex border border-line p-1 font-mono text-[10.5px] uppercase tracking-[0.16em]" role="group" aria-label="Billing period">
            <button
              type="button"
              onClick={() => setAnnual(false)}
              aria-pressed={!annual}
              className={cn("px-4 py-2.5 transition-colors", !annual ? "bg-bone text-ink" : "text-ash hover:text-bone")}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setAnnual(true)}
              aria-pressed={annual}
              className={cn("flex items-center gap-2 px-4 py-2.5 transition-colors", annual ? "bg-bone text-ink" : "text-ash hover:text-bone")}
            >
              Annual
              <span className={cn("px-1.5 py-0.5 text-[9px]", annual ? "bg-molten text-ink" : "bg-molten/15 text-molten")}>2 months free</span>
            </button>
          </div>
        </div>
      </div>

      <div className="mt-16 grid border-l border-t border-line md:mt-24 lg:grid-cols-3">
        {TIERS.map((t, i) => {
          const yearly = t.price * 10;
          const price = annual ? Math.round(yearly / 12) : t.price;
          const f = t.featured;
          return (
            <article key={t.id} className={cn("relative flex flex-col border-b border-r border-line p-6 md:p-8", f ? "bg-bone text-ink" : "bg-ink")}>
              <div className="flex items-start justify-between gap-4">
                <span className={cn("font-mono text-[10.5px] uppercase tracking-[0.18em]", f ? "text-ink/60" : "text-ash")}>
                  {String(i + 1).padStart(2, "0")} / Tier
                </span>
                {f && <span className="bg-molten px-2 py-1 font-mono text-[9.5px] font-medium uppercase tracking-[0.16em] text-ink">Most chosen</span>}
              </div>
              <h3 className="mt-10 font-display text-6xl font-black uppercase leading-[0.85] md:text-7xl">{t.name}</h3>
              <p className={cn("mt-4 max-w-xs text-sm leading-relaxed", f ? "text-ink/70" : "text-bone/65")}>{t.blurb}</p>

              <div className="mt-10 flex items-end gap-2 overflow-hidden">
                <span className="mb-[0.6em] font-mono text-sm">$</span>
                <span key={`${t.id}-${annual}`} className="inline-block animate-rise font-display text-[96px] font-black leading-[0.8] tabular-nums md:text-[112px]">
                  {price}
                </span>
                <span className={cn("mb-[0.45em] font-mono text-[10.5px] uppercase leading-relaxed tracking-[0.16em]", f ? "text-ink/60" : "text-ash")}>
                  / month
                  {annual && (
                    <>
                      <br />
                      billed ${yearly}/yr
                    </>
                  )}
                </span>
              </div>

              <ul className={cn("mt-10 border-t", f ? "border-ink/15" : "border-line")}>
                {t.features.map(([label, on]) => (
                  <li
                    key={label}
                    className={cn(
                      "flex items-center justify-between gap-4 border-b py-3.5 text-sm",
                      f ? "border-ink/15" : "border-line",
                      !on && (f ? "text-ink/35" : "text-bone/30"),
                    )}
                  >
                    <span>{label}</span>
                    <span className="font-mono text-xs">{on ? <span className="inline-block h-2 w-2 bg-molten" /> : "—"}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-10 lg:mt-auto lg:pt-10">
                <Btn variant={f ? "ink" : "ghost"} className="w-full" onClick={() => scrollToTarget("#join")}>
                  Start with {t.name}
                </Btn>
              </div>
            </article>
          );
        })}
      </div>

      <div data-reveal className="mt-8 flex flex-wrap gap-x-8 gap-y-3 font-mono text-[10.5px] uppercase tracking-[0.16em] text-ash">
        <span>
          Day pass — <span className="text-bone">$30</span>
        </span>
        <span>
          10-class pack — <span className="text-bone">$250</span>
        </span>
        <span>
          Students, teachers & first responders — <span className="text-bone">−20%</span>
        </span>
      </div>
    </section>
  );
}
