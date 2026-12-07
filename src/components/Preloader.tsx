import { useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { cn } from "@/utils/cn";
import { FeMark } from "./ui";

/** kg on the bar at which each pair of 25s slams on: 20 kg bar + 4 × 25 kg a side = 220 kg */
const THRESHOLDS = [70, 120, 170, 220];

export default function Preloader({ onDone }: { onDone: () => void }) {
  const root = useRef<HTMLDivElement>(null);
  const [kg, setKg] = useState(20);
  const [gone, setGone] = useState(false);
  const done = useRef(onDone);
  done.current = onDone;

  useGSAP(
    () => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      let seen = false;
      try {
        seen = sessionStorage.getItem("ferrum:seen") === "1";
        sessionStorage.setItem("ferrum:seen", "1");
      } catch {
        /* storage unavailable — play the full intro */
      }
      const fast = reduce || seen;
      const counter = { v: 20 };
      const tl = gsap.timeline({ delay: fast ? 0.05 : 0.2 });
      tl.from("[data-pl-fade]", { opacity: 0, y: 14, duration: 0.9, ease: "power3.out", stagger: 0.07 }, 0)
        .from("[data-pl-bar]", { scaleX: 0, duration: 1.1, ease: "expo.inOut" }, 0)
        .to(
          counter,
          {
            v: 220,
            duration: fast ? 0.55 : 1.9,
            ease: "power2.inOut",
            onUpdate: () => setKg(Math.round(counter.v / 5) * 5),
          },
          0.5,
        )
        .to("[data-pl-count]", { color: "#ff3d00", duration: 0.25, ease: "none" })
        .to("[data-pl-rig]", { y: 12, duration: 0.14, ease: "power2.in" }, "<")
        .to("[data-pl-rig]", { y: 0, duration: 0.6, ease: "elastic.out(1, 0.35)" })
        .add(() => done.current(), "-=0.3")
        .to(root.current, { clipPath: "inset(0% 0% 100% 0%)", duration: 1.15, ease: "expo.inOut" }, "<")
        .to("[data-pl-inner]", { yPercent: -18, duration: 1.15, ease: "expo.inOut" }, "<")
        .add(() => setGone(true));
    },
    { scope: root },
  );

  if (gone) return null;

  const plate = (on: boolean, side: "l" | "r") =>
    cn(
      "block h-full w-[clamp(9px,1.5vw,18px)] bg-molten transition-[opacity,translate] duration-500 ease-expo",
      on ? "translate-x-0 opacity-100" : side === "l" ? "-translate-x-8 opacity-0" : "translate-x-8 opacity-0",
    );

  return (
    <div ref={root} aria-hidden className="fixed inset-0 z-[100] overflow-hidden bg-ink text-bone [clip-path:inset(0%_0%_0%_0%)]">
      <div data-pl-inner className="flex h-full flex-col justify-between p-5 md:p-8">
        <div className="flex items-start justify-between gap-6">
          <div data-pl-fade className="flex items-center gap-3">
            <FeMark className="text-[40px]" />
            <span className="font-display text-2xl font-extrabold uppercase tracking-[0.14em]">Ferrum</span>
          </div>
          <div data-pl-fade className="text-right font-mono text-[11px] uppercase leading-relaxed tracking-[0.2em] text-ash">
            Strength club
            <br />
            Brooklyn, NY — Est. 2019
          </div>
        </div>

        <div data-pl-rig className="relative mx-auto h-[110px] w-full max-w-[960px] md:h-[170px]">
          <div data-pl-bar className="absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 bg-bone/70" />
          <div className="absolute left-0 top-1/2 h-[9px] w-[21%] -translate-y-1/2 bg-bone/85" />
          <div className="absolute right-0 top-1/2 h-[9px] w-[21%] -translate-y-1/2 bg-bone/85" />
          <div className="absolute left-[21%] top-1/2 h-[26px] w-[6px] -translate-y-1/2 bg-bone" />
          <div className="absolute right-[21%] top-1/2 h-[26px] w-[6px] -translate-y-1/2 bg-bone" />
          <div className="absolute inset-y-0 right-[79%] mr-[2px] flex flex-row-reverse items-center gap-[3px]">
            {THRESHOLDS.map((t) => (
              <span key={t} className={plate(kg >= t, "l")} />
            ))}
          </div>
          <div className="absolute inset-y-0 left-[79%] ml-[2px] flex items-center gap-[3px]">
            {THRESHOLDS.map((t) => (
              <span key={t} className={plate(kg >= t, "r")} />
            ))}
          </div>
        </div>

        <div className="flex items-end justify-between gap-6">
          <div data-pl-fade className="pb-2 font-mono text-[11px] uppercase leading-relaxed tracking-[0.2em] text-ash">
            Loading the bar
            <br />
            <span className="text-bone/70">20 kg + 4 × 25 kg a side</span>
          </div>
          <div data-pl-count className="flex items-start font-display font-black leading-[0.75] tabular-nums text-[length:min(30vw,36svh)]">
            <span>{kg}</span>
            <span className="ml-[0.08em] mt-[0.1em] font-mono text-[0.1em] font-medium tracking-[0.2em] text-ash">KG</span>
          </div>
        </div>
      </div>
    </div>
  );
}
