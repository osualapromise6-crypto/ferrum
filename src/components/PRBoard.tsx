import { useRef } from "react";
import front from "@/assets/img/frontsquat.webp";
import { PRS, QUOTES, type PR } from "@/lib/data";
import { gsap, useGSAP } from "@/lib/gsap";
import { cn } from "@/utils/cn";
import { SectionLabel } from "./ui";

function PRCard({ p }: { p: PR }) {
  return (
    <div className="pb-3">
      <div className="border border-line bg-iron p-4 transition-colors duration-300 hover:border-molten/60">
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-ash">
          <span>
            {p.day} · {p.name}
          </span>
          <span className="bg-molten/15 px-1.5 py-0.5 text-molten">PR</span>
        </div>
        <div className="mt-4 flex items-end justify-between gap-4">
          <div className="font-display text-[28px] font-black uppercase leading-[0.9]">{p.lift}</div>
          <div className="text-right">
            <div className="font-display text-[40px] font-black leading-[0.8] tabular-nums">{p.value}</div>
            <div className="mt-1.5 font-mono text-[10.5px] text-molten">{p.delta}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Column({ items, rev, className }: { items: PR[]; rev?: boolean; className?: string }) {
  return (
    <div className={cn("overflow-hidden", className)}>
      <div className={cn("marquee-y", rev && "rev")}>
        {[...items, ...items].map((p, i) => (
          <PRCard key={i} p={p} />
        ))}
      </div>
    </div>
  );
}

export default function PRBoard() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current?.querySelector<HTMLElement>("[data-pr-count]");
      if (el) {
        const o = { v: 0 };
        gsap.to(o, {
          v: 63,
          duration: 2,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 85%", once: true },
          onUpdate: () => {
            el.textContent = String(Math.round(o.v));
          },
        });
      }
      gsap.fromTo(
        "[data-pr-img]",
        { yPercent: -8 },
        { yPercent: 8, ease: "none", scrollTrigger: { trigger: "[data-pr-fig]", start: "top bottom", end: "bottom top", scrub: true } },
      );
    },
    { scope: root },
  );

  return (
    <section ref={root} id="prs" className="relative overflow-hidden border-t border-line bg-ink px-5 py-24 md:px-8 md:py-36">
      <div className="grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionLabel index="08">The PR board</SectionLabel>
          <h2 className="mt-8 font-display text-[15vw] font-black uppercase leading-[0.82] md:text-[8vw] lg:text-[5.6vw]">
            Last week,
            <br />
            <span data-pr-count className="tabular-nums text-molten">
              63
            </span>{" "}
            people
            <br />
            got stronger.
          </h2>
          <p data-reveal className="mt-8 max-w-md leading-relaxed text-bone/70">
            Every personal record gets written on the whiteboard by the front desk — in marker, with a ceremony that is mostly yelling. Here are the last seven
            days, straight off the wall.
          </p>
          <figure data-pr-fig className="relative mt-12 hidden aspect-[3/2] overflow-hidden lg:block">
            <img
              data-pr-img
              src={front}
              alt="A lifter holding a heavy front squat in a dark gym"
              className="absolute inset-x-0 -top-[10%] h-[120%] w-full max-w-none object-cover"
            />
            <figcaption className="absolute bottom-3 left-3 bg-ink/70 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-bone/80 backdrop-blur-sm">
              Dev P. — 210 kg squat, Monday 18:52
            </figcaption>
          </figure>
        </div>

        <div className="lg:col-span-7">
          <div className="pause-group grid h-[520px] grid-cols-1 gap-3 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_10%,black_90%,transparent)] sm:grid-cols-2 md:h-[680px] lg:h-full lg:min-h-[640px]">
            <Column items={PRS.slice(0, 8)} />
            <Column items={PRS.slice(8)} rev className="hidden sm:block" />
          </div>
        </div>
      </div>

      <div className="mt-20 grid gap-px border border-line bg-line md:mt-28 md:grid-cols-3">
        {QUOTES.map((q) => (
          <figure key={q.name} className="flex flex-col justify-between gap-12 bg-ink p-6 md:p-8">
            <blockquote data-reveal className="text-xl font-medium leading-snug tracking-tight md:text-2xl">
              “{q.text}”
            </blockquote>
            <figcaption className="flex items-center justify-between gap-4 font-mono text-[10.5px] uppercase tracking-[0.18em] text-ash">
              <span className="text-bone">{q.name}</span>
              <span>{q.meta}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
