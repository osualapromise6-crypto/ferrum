import { Fragment, useRef } from "react";
import chalkImg from "@/assets/img/chalk.webp";
import chalkVid from "@/assets/video/chalk.mp4";
import { RULES } from "@/lib/data";
import { gsap, useGSAP } from "@/lib/gsap";
import { LoopVideo, SectionLabel } from "./ui";

type Tok = string | { em: string } | { media: "img" | "vid" };

const TOKENS: Tok[] = [
  ..."We built Ferrum for people who'd rather be".split(" "),
  { em: "strong" },
  ..."than look busy.".split(" "),
  { media: "img" },
  ..."No mirrors. No TVs. No one selling you a smoothie. Just".split(" "),
  { em: "twenty-six" },
  { em: "tonnes" },
  ..."of calibrated steel,".split(" "),
  { media: "vid" },
  ..."coaches who've stood on the platform, and a room full of people trying to lift more than they did last week.".split(" "),
];

export default function Manifesto() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const words = gsap.utils.toArray<HTMLElement>("[data-w]");
      gsap.fromTo(
        words,
        { opacity: 0.12 },
        {
          opacity: 1,
          ease: "none",
          stagger: 0.1,
          scrollTrigger: { trigger: "[data-manifesto]", start: "top 78%", end: "bottom 55%", scrub: 0.6 },
        },
      );
      gsap.fromTo(
        "[data-m-media]",
        { clipPath: "inset(0% 50% 0% 50%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          ease: "none",
          stagger: 0.6,
          scrollTrigger: { trigger: "[data-manifesto]", start: "top 72%", end: "center 50%", scrub: 0.6 },
        },
      );
    },
    { scope: root },
  );

  return (
    <section ref={root} id="manifesto" className="relative bg-ink px-5 py-28 md:px-8 md:py-44">
      <div className="grid gap-10 md:grid-cols-12">
        <div className="md:col-span-3">
          <SectionLabel index="01">Manifesto</SectionLabel>
        </div>
        <p
          data-manifesto
          className="font-sans text-[length:clamp(30px,4.6vw,82px)] font-semibold leading-[1.02] tracking-[-0.035em] [font-stretch:82%] md:col-span-9"
        >
          {TOKENS.map((t, i) => {
            if (typeof t === "string")
              return (
                <Fragment key={i}>
                  <span data-w className="inline-block">
                    {t}
                  </span>{" "}
                </Fragment>
              );
            if ("em" in t)
              return (
                <Fragment key={i}>
                  <span data-w className="inline-block text-molten">
                    {t.em}
                  </span>{" "}
                </Fragment>
              );
            return (
              <Fragment key={i}>
                <span
                  data-m-media
                  className="relative mx-[0.06em] inline-block h-[0.8em] w-[1.7em] translate-y-[0.1em] overflow-hidden bg-steel align-baseline"
                >
                  {t.media === "img" ? (
                    <img src={chalkImg} alt="" className="absolute inset-0 h-full w-full max-w-none object-cover" />
                  ) : (
                    <LoopVideo src={chalkVid} className="absolute inset-0 h-full w-full object-cover" />
                  )}
                </span>{" "}
              </Fragment>
            );
          })}
        </p>
      </div>

      <div className="mt-20 grid gap-14 md:mt-32 md:grid-cols-12">
        <div data-reveal className="md:col-span-3 md:col-start-4">
          <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-ash">Est. 2019 — Varick Ave</div>
          <p className="mt-5 max-w-sm leading-relaxed text-bone/75">
            Ferrum started in a two-rack garage with a borrowed stereo and eleven members. It's now a 22,000 sq ft warehouse in East Williamsburg. The rules
            haven't changed.
          </p>
          <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.2em] text-bone">— Teo Brandt, founder</p>
        </div>
        <div data-reveal className="md:col-span-5 md:col-start-8">
          <div className="mb-4 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-ash">
            <span>House rules</span>
            <span>06</span>
          </div>
          <ol className="border-t border-line">
            {RULES.map((r, i) => (
              <li key={r} className="group flex items-baseline gap-5 border-b border-line py-4 transition-colors duration-300 hover:text-molten">
                <span className="font-mono text-[11px] text-ash transition-colors group-hover:text-molten">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-lg font-medium tracking-tight transition-transform duration-500 ease-expo group-hover:translate-x-2 md:text-xl">{r}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
