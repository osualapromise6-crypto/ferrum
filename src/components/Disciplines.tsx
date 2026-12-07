import { useRef, useState } from "react";
import { DISCIPLINES, type Discipline, type DisciplineId } from "@/lib/data";
import { gsap, useGSAP } from "@/lib/gsap";
import { scrollToTarget } from "@/lib/scroll";
import { Arrow, RevealLines, SectionLabel } from "./ui";

function Card({ d, onSelect }: { d: Discipline; onSelect: (id: DisciplineId) => void }) {
  return (
    <article className="group relative flex w-[82vw] shrink-0 snap-start flex-col border border-line bg-iron sm:w-[56vw] md:h-full md:w-[29vw] md:min-w-[360px] md:max-w-[500px]">
      <div className="flex items-center justify-between border-b border-line px-4 py-3 font-mono text-[10.5px] uppercase tracking-[0.18em] text-ash">
        <span className="text-molten">{d.n}</span>
        <span>{d.tags.join(" / ")}</span>
      </div>
      <button
        type="button"
        onClick={() => onSelect(d.id)}
        data-cursor="Classes"
        aria-label={`See ${d.name} classes in the timetable`}
        className="relative block h-[46vh] overflow-hidden text-left md:h-auto md:min-h-0 md:flex-1"
      >
        <img
          data-card-img
          src={d.img}
          alt=""
          className="absolute inset-y-0 -left-[8%] h-full w-[116%] max-w-none object-cover transition-[scale] duration-[1.2s] ease-expo group-hover:scale-[1.06]"
        />
        <span className="absolute inset-0 bg-molten opacity-0 mix-blend-multiply transition-opacity duration-700 group-hover:opacity-100" />
        <span className="absolute inset-0 bg-gradient-to-t from-iron/90 via-transparent to-transparent" />
        <span className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-4">
          <span className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-bone/85">{d.line}</span>
          <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-bone/30 bg-ink/40 backdrop-blur-sm transition-colors duration-500 group-hover:border-molten group-hover:bg-molten group-hover:text-ink">
            <Arrow />
          </span>
        </span>
      </button>
      <div className="flex flex-col gap-4 p-4 md:p-5">
        <h3 className="font-display text-[12vw] font-black uppercase leading-[0.85] sm:text-6xl md:text-[clamp(2.4rem,3.4vw,4.2rem)]">{d.name}</h3>
        <p className="text-sm leading-relaxed text-bone/65">{d.copy}</p>
        <div className="grid grid-cols-2 gap-4 border-t border-line pt-4 font-mono text-[10px] uppercase tracking-[0.14em]">
          <div>
            <div className="text-ash">When</div>
            <div className="mt-1.5 leading-relaxed text-bone">{d.when}</div>
          </div>
          <div>
            <div className="text-ash">Lead coach</div>
            <div className="mt-1.5 text-bone">{d.coach}</div>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function Disciplines({ onSelect }: { onSelect: (id: DisciplineId) => void }) {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px)", () => {
        const el = track.current;
        if (!el) return;
        const dist = () => Math.max(0, el.scrollWidth - window.innerWidth);
        const tween = gsap.to(el, {
          x: () => -dist(),
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: () => "+=" + dist(),
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
            anticipatePin: 1,
            onUpdate: (self) => {
              if (bar.current) bar.current.style.transform = `scaleX(${self.progress})`;
              setActive(Math.min(DISCIPLINES.length - 1, Math.floor(self.progress * DISCIPLINES.length)));
            },
          },
        });
        gsap.utils.toArray<HTMLElement>("[data-card-img]").forEach((img) => {
          gsap.fromTo(
            img,
            { xPercent: -6 },
            {
              xPercent: 6,
              ease: "none",
              scrollTrigger: { trigger: img.parentElement, containerAnimation: tween, start: "left right", end: "right left", scrub: true },
            },
          );
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="disciplines" className="relative overflow-hidden border-t border-line bg-ink md:h-screen">
      <div ref={track} className="flex flex-col md:h-full md:w-max md:flex-row">
        <div className="flex shrink-0 flex-col justify-between gap-12 px-5 pb-12 pt-24 md:h-full md:w-[44vw] md:px-8 md:pb-20 md:pt-28 lg:w-[40vw]">
          <SectionLabel index="02">Disciplines</SectionLabel>
          <div>
            <RevealLines
              className="font-display text-[20vw] font-black uppercase leading-[0.8] md:text-[9.5vw]"
              lines={[
                "Pick your",
                <>
                  poison<span className="text-molten">.</span>
                </>,
              ]}
            />
            <p data-reveal className="mt-8 max-w-md leading-relaxed text-bone/70">
              Six disciplines under one roof, each one coached by someone who has competed in it. Specialise, mix them, or try all six in your free week.
            </p>
          </div>
          <div className="hidden items-center gap-4 font-mono text-[11px] uppercase tracking-[0.2em] text-ash md:flex">
            <Arrow className="text-molten" />
            Keep scrolling
          </div>
        </div>

        <div className="no-scrollbar flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-20 md:h-full md:snap-none md:gap-5 md:overflow-visible md:px-0 md:pb-20 md:pr-[8vw] md:pt-28">
          {DISCIPLINES.map((d) => (
            <Card key={d.id} d={d} onSelect={onSelect} />
          ))}
          <div className="flex w-[70vw] shrink-0 snap-start flex-col justify-end border border-dashed border-line p-6 sm:w-[44vw] md:w-[24vw] md:min-w-[300px]">
            <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-ash">Not sure?</div>
            <p className="mt-4 font-display text-5xl font-black uppercase leading-[0.88] md:text-[clamp(2.4rem,3vw,3.6rem)]">Start with a free assessment.</p>
            <button
              type="button"
              onClick={() => scrollToTarget("#join")}
              className="group mt-8 flex items-center gap-3 self-start font-mono text-[11px] uppercase tracking-[0.2em] text-molten"
            >
              Book it <Arrow className="transition-transform duration-500 ease-expo group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-8 bottom-7 hidden items-center gap-5 md:flex">
        <span className="font-mono text-[11px] tabular-nums tracking-[0.2em] text-ash">
          <span className="text-bone">{String(active + 1).padStart(2, "0")}</span> / {String(DISCIPLINES.length).padStart(2, "0")}
        </span>
        <div className="relative h-px flex-1 bg-line">
          <div ref={bar} className="absolute inset-0 origin-left bg-molten" style={{ transform: "scaleX(0)" }} />
        </div>
        <span className="w-40 text-right font-mono text-[11px] uppercase tracking-[0.2em] text-ash">{DISCIPLINES[active].name}</span>
      </div>
    </section>
  );
}
