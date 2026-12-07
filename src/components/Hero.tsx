import { useRef } from "react";
import heroVideo from "@/assets/video/hero.mp4";
import poster from "@/assets/img/hero-poster.webp";
import { gsap, useGSAP } from "@/lib/gsap";
import { useFloorCount } from "@/lib/hooks";
import { scrollToTarget } from "@/lib/scroll";
import { cn } from "@/utils/cn";
import { Btn, LoopVideo, Magnetic } from "./ui";

const chars = (s: string) =>
  s.split("").map((c, i) => (
    <span key={i} data-hero-char className="inline-block will-change-transform">
      {c === " " ? "\u00A0" : c}
    </span>
  ));

export default function Hero({ ready }: { ready: boolean }) {
  const root = useRef<HTMLElement>(null);
  const onFloor = useFloorCount();

  // Scroll-scrubbed exit: video pushes in, the two headline lines shear apart.
  useGSAP(
    () => {
      const st = { trigger: root.current, start: "top top", end: "bottom top", scrub: true };
      gsap.to("[data-hero-media]", { scale: 1.12, yPercent: 12, ease: "none", scrollTrigger: st });
      gsap.to("[data-hero-shade]", { opacity: 0.85, ease: "none", scrollTrigger: st });
      gsap.to("[data-hero-l1]", { xPercent: -16, ease: "none", scrollTrigger: st });
      gsap.to("[data-hero-l2]", { xPercent: 14, ease: "none", scrollTrigger: st });
      gsap.to("[data-hero-ui]", { opacity: 0, y: -40, ease: "none", scrollTrigger: { ...st, end: "45% top" } });
    },
    { scope: root },
  );

  // Intro, fired the moment the preloader starts wiping away.
  useGSAP(
    () => {
      if (!ready) return;
      const tl = gsap.timeline();
      tl.from("[data-hero-in]", { scale: 1.35, duration: 2.6, ease: "expo.out" }, 0)
        .from("[data-hero-char]", { yPercent: 118, rotate: 9, duration: 1.5, ease: "expo.out", stagger: 0.045 }, 0.1)
        .from("[data-hero-fade]", { opacity: 0, y: 26, duration: 1.1, ease: "power3.out", stagger: 0.08 }, 0.6);
    },
    { scope: root, dependencies: [ready] },
  );

  return (
    <section ref={root} id="top" className="relative h-[100svh] min-h-[640px] overflow-hidden bg-ink">
      <div data-hero-media className="absolute inset-0 origin-top will-change-transform">
        <div data-hero-in className="absolute inset-0">
          <LoopVideo src={heroVideo} poster={poster} className="h-full w-full object-cover opacity-80" />
        </div>
      </div>
      <div data-hero-shade className="absolute inset-0 bg-ink opacity-0" />
      <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_30%,transparent_35%,rgba(10,10,10,0.85)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-[70%] bg-gradient-to-t from-ink via-ink/70 to-transparent" />
      <div aria-hidden className="pointer-events-none absolute inset-0 grid grid-cols-2 px-5 md:grid-cols-4 md:px-8">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className={cn("border-l border-bone/[0.07]", i === 3 && "border-r", i > 1 && "hidden md:block", i === 1 && "border-r md:border-r-0")} />
        ))}
      </div>

      <div className="relative z-10 flex h-full flex-col justify-between px-5 pb-5 pt-24 md:px-8 md:pb-7 md:pt-28">
        <div data-hero-ui className="flex items-start justify-between gap-6">
          <div data-hero-fade className="font-mono text-[11px] uppercase leading-relaxed tracking-[0.2em] text-bone/75">
            <div>Strength club — Brooklyn, NY</div>
            <div className="hidden text-ash sm:block">40.7069° N / 73.9269° W</div>
          </div>
          <div
            data-hero-fade
            className="flex items-center gap-3 border border-bone/15 bg-ink/50 px-3 py-2 font-mono text-[10.5px] uppercase tracking-[0.18em] text-bone/80 backdrop-blur-sm"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping bg-molten opacity-75" />
              <span className="relative inline-flex h-2 w-2 bg-molten" />
            </span>
            <span className="hidden sm:inline">On the floor now</span>
            <span className="sm:hidden">Now</span>
            <span className="min-w-[2ch] text-right tabular-nums text-bone">{onFloor}</span>
          </div>
        </div>

        <div>
          <div className="relative">
            <h1 className="font-display font-black uppercase leading-[0.8] tracking-[-0.005em] text-bone">
              <span className="sr-only">Made of iron.</span>
              <span aria-hidden data-hero-l1 className="block overflow-hidden whitespace-nowrap text-[length:min(25vw,40svh)]">
                <span className="block pt-[0.05em]">{chars("Made of")}</span>
              </span>
              <span aria-hidden data-hero-l2 className="block overflow-hidden whitespace-nowrap text-[length:min(25vw,40svh)]">
                <span className="block pt-[0.05em]">
                  {chars("Iron")}
                  <span data-hero-char className="inline-block text-molten">
                    .
                  </span>
                </span>
              </span>
            </h1>

            <div data-hero-ui className="mt-6 lg:absolute lg:bottom-[1vw] lg:right-0 lg:mt-0 lg:w-[min(380px,30vw)]">
              <p data-hero-fade className="max-w-sm text-[15px] leading-relaxed text-bone/75 md:text-base">
                There are roughly four grams of iron in your blood. <span className="text-bone">We supply the other twenty-six tonnes.</span>
              </p>
              <div data-hero-fade className="mt-6 flex flex-wrap items-center gap-3">
                <Magnetic>
                  <Btn href="#join" onClick={() => scrollToTarget("#join")}>
                    Claim a free week
                  </Btn>
                </Magnetic>
                <Btn variant="ghost" href="#disciplines" onClick={() => scrollToTarget("#disciplines")}>
                  Explore
                </Btn>
              </div>
            </div>
          </div>

          <div
            data-hero-fade
            className="mt-6 grid grid-cols-2 gap-y-2 border-t border-bone/15 pt-4 font-mono text-[10.5px] uppercase tracking-[0.18em] text-ash md:grid-cols-4"
          >
            <span className="flex items-center gap-2">
              <span className="inline-block h-3 w-px animate-pulse bg-molten" />
              Scroll
            </span>
            <span className="text-right md:text-left">Open 24/7 — 365</span>
            <span className="hidden md:block">Est. 2019</span>
            <span className="hidden text-right md:block">Element 26 · Fe · 55.845</span>
          </div>
        </div>
      </div>
    </section>
  );
}
