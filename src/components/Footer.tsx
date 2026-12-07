import { useEffect, useRef, useState, type FormEvent } from "react";
import { useNYClock } from "@/lib/hooks";
import { scrollToTarget } from "@/lib/scroll";
import { Arrow, Roll } from "./ui";

/** Giant variable-weight wordmark. Letters thin out near the cursor; idles as a slow wave. */
function Wordmark() {
  const wrap = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const spans = Array.from(el.querySelectorAll<HTMLSpanElement>("[data-l]"));
    const cur = spans.map(() => 900);
    let mx = -1e5;
    let my = -1e5;
    let lastMove = -1e5;
    let raf = 0;
    let visible = false;
    const onMove = (e: PointerEvent) => {
      mx = e.clientX;
      my = e.clientY;
      lastMove = performance.now();
    };
    const tick = (t: number) => {
      raf = requestAnimationFrame(tick);
      if (!visible) return;
      const idle = t - lastMove > 1600;
      spans.forEach((s, i) => {
        let target: number;
        if (idle) {
          target = 900 - ((Math.sin(t / 650 - i * 0.75) + 1) / 2) * 620;
        } else {
          const r = s.getBoundingClientRect();
          const d = Math.hypot(mx - (r.left + r.width / 2), my - (r.top + r.height / 2));
          const k = Math.max(0, 1 - d / (r.height * 1.4));
          target = 900 - k * 780;
        }
        cur[i] += (target - cur[i]) * 0.12;
        s.style.fontVariationSettings = `"wght" ${cur[i].toFixed(0)}`;
      });
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
    });
    io.observe(el);
    window.addEventListener("pointermove", onMove, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <div
      ref={wrap}
      aria-hidden
      className="flex select-none justify-between font-display text-[25.5vw] uppercase leading-[0.76] text-bone"
      style={{ fontVariationSettings: '"wght" 900' }}
    >
      {"FERRUM".split("").map((c, i) => (
        <span key={i} data-l className="inline-block" style={{ fontVariationSettings: '"wght" 900' }}>
          {c}
        </span>
      ))}
    </div>
  );
}

const SOCIALS = ["Instagram", "YouTube", "Strava", "TikTok"];

export default function Footer() {
  const { time } = useNYClock();
  const [email, setEmail] = useState("");
  const [sub, setSub] = useState(false);
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) setSub(true);
  };

  return (
    <footer className="relative overflow-hidden border-t border-line bg-ink px-5 pt-20 md:px-8 md:pt-28">
      <div className="grid gap-12 md:grid-cols-12">
        <div className="md:col-span-4">
          <div className="font-display text-6xl font-black uppercase leading-[0.84] md:text-[5.2vw]">
            See you
            <br />
            on the <span className="text-molten">floor.</span>
          </div>
          <a
            href="https://maps.google.com/?q=61+Varick+Ave+Brooklyn+NY+11237"
            target="_blank"
            rel="noreferrer"
            className="group mt-8 inline-flex items-center gap-3 border-b border-bone/30 pb-1 font-mono text-[11px] uppercase tracking-[0.18em] transition-colors hover:border-molten hover:text-molten"
          >
            <Roll>Get directions</Roll>
            <Arrow dir="ne" className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="grid grid-cols-2 gap-10 md:col-span-4 md:col-start-6">
          <div>
            <h4 className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-ash">Visit</h4>
            <p className="mt-4 leading-relaxed text-bone/80">
              61 Varick Ave, Unit 4<br />
              Brooklyn, NY 11237
              <br />
              <span className="text-ash">L train — Morgan Av</span>
            </p>
          </div>
          <div>
            <h4 className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-ash">Hours</h4>
            <p className="mt-4 leading-relaxed text-bone/80">
              Members 24/7
              <br />
              Staffed 05:30–22:00
              <br />
              <span className="text-ash">Weekends 08:00–18:00</span>
            </p>
          </div>
        </div>

        <div className="md:col-span-3 md:col-start-10">
          <h4 className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-ash">The Logbook</h4>
          <p className="mt-4 text-sm leading-relaxed text-bone/65">One email a month. Programming notes, meet results, the occasional recipe. No spam, ever.</p>
          {sub ? (
            <div className="mt-6 flex items-center gap-3 border-b border-molten py-3 font-mono text-[11px] uppercase tracking-[0.16em] text-molten">
              <span className="h-2 w-2 bg-molten" /> Subscribed — first issue lands on the 1st
            </div>
          ) : (
            <form onSubmit={submit} className="mt-6 flex border-b border-bone/30 transition-colors focus-within:border-molten">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@email.com"
                aria-label="Email address for the Logbook newsletter"
                className="min-w-0 flex-1 bg-transparent py-3 text-bone outline-none placeholder:text-smoke"
              />
              <button type="submit" aria-label="Subscribe" className="px-2 text-molten transition-transform hover:translate-x-1">
                <Arrow />
              </button>
            </form>
          )}
        </div>
      </div>

      <div className="mt-16 flex flex-wrap items-center justify-between gap-6 border-t border-line pt-6 font-mono text-[11px] uppercase tracking-[0.18em]">
        <div className="flex flex-wrap gap-x-7 gap-y-3">
          {SOCIALS.map((s) => (
            <a key={s} href="#" onClick={(e) => e.preventDefault()} className="group flex items-center gap-1.5 text-bone/75 transition-colors hover:text-molten">
              <Roll>{s}</Roll>
              <Arrow dir="ne" className="h-3 w-3" />
            </a>
          ))}
        </div>
        <div className="flex flex-wrap gap-x-7 gap-y-3 text-bone/75">
          <a href="mailto:hello@ferrum.club" className="transition-colors hover:text-molten">
            hello@ferrum.club
          </a>
          <a href="tel:+17185550126" className="transition-colors hover:text-molten">
            (718) 555-0126
          </a>
        </div>
      </div>

      <div className="mt-12 md:mt-16">
        <Wordmark />
      </div>

      <div className="flex flex-col gap-3 border-t border-line py-5 font-mono text-[10.5px] uppercase tracking-[0.18em] text-ash md:flex-row md:items-center md:justify-between">
        <span>© 2026 Ferrum Strength Club</span>
        <span className="tabular-nums">40.7069° N, 73.9269° W — BK {time}</span>
        <span>Fe · 26 · 55.845</span>
        <button type="button" onClick={() => scrollToTarget(0)} className="group flex items-center gap-2 self-start text-bone transition-colors hover:text-molten md:self-auto">
          <Roll>Back to top</Roll>
          <Arrow dir="up" className="h-3.5 w-3.5" />
        </button>
      </div>
    </footer>
  );
}
