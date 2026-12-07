import { useEffect, useRef, useState, type MouseEvent } from "react";
import { useNYClock } from "@/lib/hooks";
import { getLenis, scrollToTarget } from "@/lib/scroll";
import { cn } from "@/utils/cn";
import { Logo, Roll } from "./ui";

const LINKS = [
  { href: "#disciplines", label: "Disciplines", n: "02" },
  { href: "#floor", label: "The Floor", n: "03" },
  { href: "#coaches", label: "Coaches", n: "05" },
  { href: "#timetable", label: "Timetable", n: "06" },
  { href: "#membership", label: "Membership", n: "07" },
];

export default function Nav({ ready }: { ready: boolean }) {
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const bar = useRef<HTMLDivElement>(null);
  const first = useRef(true);
  const { time } = useNYClock();

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setSolid(y > 60);
      if (Math.abs(y - last) > 6) {
        setHidden(y > last && y > 500);
        last = y;
      }
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const l = getLenis();
    if (open) l?.stop();
    else l?.start();
  }, [open]);

  const go = (href: string) => (e: MouseEvent) => {
    e.preventDefault();
    setOpen(false);
    scrollToTarget(href);
  };

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[translate,opacity] duration-700 ease-expo",
          hidden && !open && "-translate-y-full",
          ready ? "opacity-100" : "opacity-0",
        )}
      >
        <div
          className={cn(
            "absolute inset-0 border-b transition-colors duration-500",
            solid || open ? "border-line bg-ink/80 backdrop-blur-md" : "border-transparent bg-transparent",
          )}
        />
        <div ref={bar} className="absolute bottom-0 left-0 h-px w-full origin-left bg-molten" style={{ transform: "scaleX(0)" }} />
        <nav className="relative flex h-16 items-center justify-between px-5 md:h-[72px] md:px-8">
          <a href="#top" onClick={go("#top")} aria-label="Ferrum — back to top">
            <Logo />
          </a>

          <ul className="hidden items-center gap-7 lg:flex xl:gap-9">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={go(l.href)}
                  className="group flex items-baseline gap-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-bone/75 transition-colors hover:text-bone"
                >
                  <span className="text-[9px] text-molten">{l.n}</span>
                  <Roll>{l.label}</Roll>
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3 md:gap-5">
            <div className="hidden items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.18em] text-ash md:flex">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping bg-molten opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 bg-molten" />
              </span>
              <span>Open</span>
              <span className="tabular-nums text-bone/80">BK {time}</span>
            </div>
            <a
              href="#join"
              onClick={go("#join")}
              className="group relative overflow-hidden bg-molten px-4 py-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-ink"
            >
              <span className="absolute inset-0 origin-bottom scale-y-0 bg-bone transition-transform duration-500 ease-expo group-hover:scale-y-100" />
              <span className="relative">
                <Roll>Free week</Roll>
              </span>
            </a>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              className="relative flex h-10 w-10 items-center justify-center border border-line lg:hidden"
            >
              <span className={cn("absolute h-px w-4 bg-bone transition-transform duration-500 ease-expo", open ? "rotate-45" : "-translate-y-[3px]")} />
              <span className={cn("absolute h-px w-4 bg-bone transition-transform duration-500 ease-expo", open ? "-rotate-45" : "translate-y-[3px]")} />
            </button>
          </div>
        </nav>
      </header>

      <div
        aria-hidden={!open}
        className={cn(
          "fixed inset-0 z-40 bg-ink transition-[clip-path] duration-700 ease-quart lg:hidden",
          open ? "[clip-path:inset(0_0_0_0)]" : "pointer-events-none [clip-path:inset(0_0_100%_0)]",
        )}
      >
        <div className="flex h-full flex-col justify-between px-5 pb-8 pt-24">
          <ul className="border-t border-line">
            {LINKS.map((l, i) => (
              <li key={l.href} className="overflow-hidden border-b border-line">
                <a
                  href={l.href}
                  onClick={go(l.href)}
                  tabIndex={open ? 0 : -1}
                  className={cn(
                    "flex items-baseline justify-between py-3 font-display text-[13vw] font-black uppercase leading-[0.9] transition-transform duration-700 ease-expo",
                    open ? "translate-y-0" : "translate-y-full",
                  )}
                  style={{ transitionDelay: open ? `${150 + i * 60}ms` : "0ms" }}
                >
                  {l.label}
                  <span className="font-mono text-xs font-normal text-molten">{l.n}</span>
                </a>
              </li>
            ))}
          </ul>
          <div className="grid grid-cols-2 gap-4 font-mono text-[11px] uppercase leading-relaxed tracking-[0.16em] text-ash">
            <div>
              61 Varick Ave
              <br />
              Brooklyn, NY 11237
            </div>
            <div className="text-right">
              hello@ferrum.club
              <br />
              (718) 555-0126
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
