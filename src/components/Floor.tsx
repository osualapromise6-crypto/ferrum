import { useRef } from "react";
import facility from "@/assets/img/facility.webp";
import { KIT, STATS } from "@/lib/data";
import { gsap, useGSAP } from "@/lib/gsap";
import { RevealLines, SectionLabel } from "./ui";

export default function Floor() {
  const root = useRef<HTMLElement>(null);
  const pin = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({
        scrollTrigger: { trigger: pin.current, start: "top top", end: "+=130%", pin: true, scrub: 1, anticipatePin: 1 },
      });
      tl.fromTo("[data-floor-img]", { clipPath: "inset(26% 32% 26% 32%)" }, { clipPath: "inset(0% 0% 0% 0%)", ease: "none", duration: 1 }, 0)
        .fromTo("[data-floor-img] img", { scale: 1.45 }, { scale: 1, ease: "none", duration: 1 }, 0)
        .to("[data-floor-l]", { xPercent: -70, ease: "none", duration: 1 }, 0)
        .to("[data-floor-r]", { xPercent: 70, ease: "none", duration: 1 }, 0)
        // Mono while the type knocks out of it, then the red strip burns through as the words clear.
        .to("[data-floor-gray]", { opacity: 0, ease: "none", duration: 0.45 }, 0.5)
        .to(["[data-floor-l]", "[data-floor-r]"], { opacity: 0, ease: "none", duration: 0.35 }, 0.55)
        .fromTo("[data-floor-cap]", { opacity: 0, y: 24 }, { opacity: 1, y: 0, ease: "none", duration: 0.25 }, 0.75)
        .to({}, { duration: 0.15 });

      gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
        const end = Number(el.dataset.count);
        const o = { v: 0 };
        gsap.to(o, {
          v: end,
          duration: 2.2,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
          onUpdate: () => {
            el.textContent = String(Math.round(o.v));
          },
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="floor" className="relative bg-ink">
      <div ref={pin} className="relative h-[100svh] overflow-hidden">
        <div data-floor-img className="absolute inset-0 overflow-hidden will-change-[clip-path]">
          <img
            src={facility}
            alt="The Ferrum training floor: a long row of black power racks in a brick warehouse, lit by a single strip of red light"
            className="h-full w-full max-w-none object-cover"
          />
          <img data-floor-gray src={facility} alt="" aria-hidden className="absolute inset-0 h-full w-full max-w-none object-cover grayscale" />
          <div className="absolute inset-0 bg-ink/25" />
        </div>
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 flex items-center justify-center gap-[2.5vw] font-display text-[23vw] font-black uppercase leading-none text-bone mix-blend-difference md:text-[17vw]"
        >
          <span data-floor-l className="block">
            The
          </span>
          <span data-floor-r className="block">
            Floor
          </span>
        </div>
        <div className="absolute left-5 top-24 md:left-8 md:top-28">
          <SectionLabel index="03" className="text-bone/80">
            The floor
          </SectionLabel>
        </div>
        <div
          data-floor-cap
          className="absolute inset-x-5 bottom-6 flex flex-wrap items-end justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.18em] text-bone md:inset-x-8 md:bottom-8"
        >
          <span>22,000 sq ft — a former steel fabrication shop</span>
          <span className="hidden md:inline">61 Varick Ave, Brooklyn</span>
          <span>Doors open 24/7</span>
        </div>
      </div>

      <div className="px-5 py-24 md:px-8 md:py-36">
        <div className="grid gap-10 md:grid-cols-12 md:items-end">
          <RevealLines
            className="font-display text-[17vw] font-black uppercase leading-[0.82] md:col-span-7 md:text-[8vw]"
            lines={[
              "Built for",
              <>
                heavy <span className="text-molten">days.</span>
              </>,
            ]}
          />
          <p data-reveal className="max-w-md leading-relaxed text-bone/70 md:col-span-4 md:col-start-9">
            We spent four years and most of our savings on kit you'd normally only find backstage at a national championship. Then we took out the treadmills to
            make room for more of it.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-2 border-l border-t border-line md:mt-24 md:grid-cols-3">
          {STATS.map((s) => (
            <div
              key={s.label}
              className="group relative flex min-h-[230px] flex-col justify-between gap-6 overflow-hidden border-b border-r border-line p-4 transition-colors duration-500 hover:bg-iron md:min-h-[320px] md:p-8"
            >
              <span className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-molten transition-transform duration-700 ease-expo group-hover:scale-x-100" />
              <div className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-ash">{s.label}</div>
              <div className="font-display text-[21vw] font-black leading-[0.8] md:text-[9vw]">
                <span data-count={s.value} className="tabular-nums">
                  0
                </span>
                <span className="ml-[0.04em] align-top text-[0.42em] text-molten">{s.unit}</span>
              </div>
              <p className="max-w-[30ch] text-[13px] leading-relaxed text-bone/60 md:text-sm">{s.note}</p>
            </div>
          ))}
        </div>

        <div className="mt-20 grid gap-10 md:mt-28 md:grid-cols-12">
          <div className="md:col-span-3">
            <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-ash">The kit</div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-bone/60">The short version. Ask the front desk for the long one — they genuinely love that question.</p>
          </div>
          <ul className="grid border-t border-line md:col-span-9 md:grid-cols-2 md:gap-x-10">
            {KIT.map(([k, v], i) => (
              <li key={k} className="group flex items-baseline justify-between gap-4 border-b border-line py-4">
                <span className="flex items-baseline gap-4">
                  <span className="font-mono text-[10.5px] text-ash">{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-base font-medium tracking-tight transition-colors duration-300 group-hover:text-molten md:text-lg">{k}</span>
                </span>
                <span className="shrink-0 font-mono text-[10.5px] uppercase tracking-[0.16em] text-ash">{v}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
