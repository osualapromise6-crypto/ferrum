import { useEffect, useRef, useState } from "react";
import { COACHES } from "@/lib/data";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { useMediaQuery } from "@/lib/hooks";
import { cn } from "@/utils/cn";
import { RevealLines, SectionLabel } from "./ui";

export default function Coaches() {
  const root = useRef<HTMLElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const floater = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState<number | null>(null);
  const [open, setOpen] = useState<number | null>(null);
  const fine = useMediaQuery("(hover: hover) and (pointer: fine)");

  // Portrait that trails the cursor and leans into the direction of travel.
  useGSAP(
    () => {
      const el = list.current;
      const fl = floater.current;
      if (!fine || !el || !fl) return;
      gsap.set(fl, { xPercent: -50, yPercent: -50 });
      const xTo = gsap.quickTo(fl, "x", { duration: 0.7, ease: "power3" });
      const yTo = gsap.quickTo(fl, "y", { duration: 0.7, ease: "power3" });
      const rTo = gsap.quickTo(fl, "rotation", { duration: 0.9, ease: "power3" });
      let lx = 0;
      let t = 0;
      const enter = (e: MouseEvent) => {
        const r = el.getBoundingClientRect();
        gsap.set(fl, { x: e.clientX - r.left, y: e.clientY - r.top });
        lx = e.clientX;
      };
      const move = (e: MouseEvent) => {
        const r = el.getBoundingClientRect();
        xTo(e.clientX - r.left);
        yTo(e.clientY - r.top);
        rTo(gsap.utils.clamp(-12, 12, (e.clientX - lx) * 0.6));
        lx = e.clientX;
        window.clearTimeout(t);
        t = window.setTimeout(() => rTo(0), 120);
      };
      el.addEventListener("mouseenter", enter);
      el.addEventListener("mousemove", move);
      return () => {
        el.removeEventListener("mouseenter", enter);
        el.removeEventListener("mousemove", move);
        window.clearTimeout(t);
      };
    },
    { scope: root, dependencies: [fine] },
  );

  useEffect(() => {
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 760);
    return () => window.clearTimeout(id);
  }, [open]);

  return (
    <section ref={root} id="coaches" className="relative border-t border-line bg-ink px-5 py-24 md:px-8 md:py-36">
      <div className="grid gap-10 md:grid-cols-12 md:items-end">
        <div className="md:col-span-8">
          <SectionLabel index="05">Coaches</SectionLabel>
          <RevealLines
            className="mt-8 font-display text-[14vw] font-black uppercase leading-[0.82] md:text-[7.2vw]"
            lines={[
              "Coached by people",
              <>
                who've been <span className="text-molten">under</span>
              </>,
              "the bar.",
            ]}
          />
        </div>
        <p data-reveal className="max-w-sm leading-relaxed text-bone/70 md:col-span-4">
          Every coach on our floor has competed in what they teach. Between them: national titles, a pro fight record, and roughly four thousand hours of
          telling people to keep their chest up.
        </p>
      </div>

      <div ref={list} className="relative mt-16 border-t border-line md:mt-24" onMouseLeave={() => setHover(null)}>
        {fine && (
          <div
            ref={floater}
            aria-hidden
            className={cn(
              "pointer-events-none absolute left-0 top-0 z-20 aspect-[4/5] w-[min(22vw,320px)] overflow-hidden transition-[opacity,scale] duration-500 ease-expo",
              hover !== null ? "scale-100 opacity-100" : "scale-75 opacity-0",
            )}
          >
            {COACHES.map((c, i) => (
              <img
                key={c.id}
                src={c.img}
                alt=""
                className={cn(
                  "absolute inset-0 h-full w-full max-w-none object-cover transition-[clip-path] duration-700 ease-expo",
                  hover === i ? "z-10 [clip-path:inset(0%_0%_0%_0%)]" : "[clip-path:inset(100%_0%_0%_0%)]",
                )}
              />
            ))}
            <div className="absolute inset-x-0 bottom-0 z-20 flex items-center justify-between bg-gradient-to-t from-ink/90 to-transparent px-3 pb-3 pt-10 font-mono text-[10px] uppercase tracking-[0.18em]">
              <span>{hover !== null ? COACHES[hover].first : ""}</span>
              <span className="text-molten">{hover !== null ? COACHES[hover].discipline : ""}</span>
            </div>
          </div>
        )}

        {COACHES.map((c, i) => {
          const isOpen = open === i;
          return (
            <div key={c.id} className="border-b border-line">
              <button
                type="button"
                onMouseEnter={() => setHover(i)}
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
                data-cursor={isOpen ? "Close" : "Read"}
                className={cn(
                  "group relative flex w-full items-center gap-4 py-5 text-left transition-opacity duration-500 md:gap-8 md:py-6",
                  hover !== null && hover !== i && !isOpen && "md:opacity-30",
                )}
              >
                <span className="w-6 shrink-0 font-mono text-[11px] text-ash md:w-14">{String(i + 1).padStart(2, "0")}</span>
                <img src={c.img} alt="" className="h-16 w-[52px] shrink-0 object-cover md:hidden" />
                <span className="min-w-0 flex-1 font-display text-[9.5vw] font-black uppercase leading-[0.86] transition-[color,translate] duration-500 ease-expo group-hover:text-molten md:text-[6.4vw] md:group-hover:translate-x-4">
                  {c.name}
                </span>
                <span className="hidden shrink-0 text-right font-mono text-[10.5px] uppercase leading-relaxed tracking-[0.18em] text-ash lg:block">
                  {c.role}
                  <br />
                  <span className="text-bone">{c.discipline}</span>
                </span>
                <span
                  className={cn(
                    "grid h-9 w-9 shrink-0 place-items-center border text-lg transition-all duration-500 ease-expo md:h-11 md:w-11",
                    isOpen ? "rotate-45 border-molten text-molten" : "border-line text-bone",
                  )}
                >
                  +
                </span>
              </button>

              <div
                className={cn("grid transition-[grid-template-rows] duration-700 ease-expo", isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}
                onMouseEnter={() => setHover(null)}
              >
                <div className="overflow-hidden">
                  <div className="grid gap-8 pb-10 md:grid-cols-12 md:pb-14 md:pl-[5.5rem]">
                    <img src={c.img} alt={`${c.name}, ${c.role}`} className="aspect-[4/5] w-full max-w-sm object-cover md:hidden" />
                    <div className="md:col-span-5">
                      <div className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-molten lg:hidden">
                        {c.role} — {c.discipline}
                      </div>
                      <p className="mt-3 text-lg leading-relaxed text-bone/80 lg:mt-0">{c.bio}</p>
                    </div>
                    <div className="grid grid-cols-3 border-l border-line md:col-span-6 md:col-start-7">
                      {c.stats.map((s) => (
                        <div key={s.l} className="flex flex-col justify-between gap-3 border-r border-line px-3 md:px-5">
                          <div className="font-display text-4xl font-black leading-none md:text-6xl">
                            {s.v}
                            <span className="ml-1 text-xl text-molten md:text-2xl">{s.u}</span>
                          </div>
                          <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-ash">{s.l}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
