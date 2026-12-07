import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { getLenis } from "@/lib/scroll";
import { cn } from "@/utils/cn";

/** Infinite band that speeds up, reverses and shears with scroll velocity. */
function Band({ items, reverse = false, className }: { items: string[]; reverse?: boolean; className?: string }) {
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let x = 0;
    let dir = 1;
    let skew = 0;
    let visible = true;
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
    });
    io.observe(el);
    const tick = (_t: number, dt: number) => {
      if (!visible) return;
      const v = getLenis()?.velocity ?? 0;
      if (Math.abs(v) > 0.5) dir = v > 0 ? 1 : -1;
      const speed = (0.07 + Math.min(Math.abs(v) * 0.02, 1.2)) * dir * (reverse ? -1 : 1);
      x -= speed * Math.min(dt, 50);
      const half = el.scrollWidth / 2;
      if (half > 0) {
        while (x <= -half) x += half;
        while (x > 0) x -= half;
      }
      const target = gsap.utils.clamp(-12, 12, -v * 0.3) * (reverse ? -1 : 1);
      skew += (target - skew) * 0.1;
      el.style.transform = `translate3d(${x.toFixed(2)}px,0,0) skewX(${skew.toFixed(2)}deg)`;
    };
    gsap.ticker.add(tick);
    return () => {
      gsap.ticker.remove(tick);
      io.disconnect();
    };
  }, [reverse]);

  const row = (
    <div className="flex shrink-0 items-center">
      {items.map((t, i) => (
        <span key={i} className="flex items-center whitespace-nowrap">
          <span className="px-[0.28em]">{t}</span>
          <span className="px-[0.12em] text-[0.6em] leading-none">×</span>
        </span>
      ))}
    </div>
  );

  return (
    <div className={cn("overflow-hidden", className)} aria-hidden>
      <div ref={track} className="flex w-max will-change-transform">
        {row}
        {row}
      </div>
    </div>
  );
}

export default function MarqueeX() {
  const band = "font-display text-[12vw] font-black uppercase leading-[1.04] md:text-[7vw]";
  return (
    <section aria-label="House principles: no mirrors, no egos, no treadmills. Lift heavy, eat enough, sleep hard." className="relative overflow-hidden bg-ink py-[11vw] md:py-[7vw]">
      <div className="relative z-10 -mx-[6vw] -rotate-[4deg] bg-molten py-[0.4vw] text-ink shadow-[0_30px_60px_-20px_rgba(0,0,0,0.8)]">
        <Band items={["No mirrors", "No egos", "No treadmills", "No contracts", "No excuses"]} className={band} />
      </div>
      <div className="relative -mx-[6vw] -mt-[10vw] rotate-[3deg] bg-bone py-[0.4vw] text-ink md:-mt-[6.4vw]">
        <Band reverse items={["Lift heavy", "Eat enough", "Sleep hard", "Repeat forever"]} className={band} />
      </div>
    </section>
  );
}
