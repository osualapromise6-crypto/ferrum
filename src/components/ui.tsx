import { useEffect, useRef, type ElementType, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { useBlobUrl } from "@/lib/hooks";
import { cn } from "@/utils/cn";

/** Periodic-table tile — iron, element 26. Scales with font-size. */
export function FeMark({ className }: { className?: string }) {
  return (
    <span aria-hidden className={cn("relative inline-block h-[1em] w-[1em] shrink-0 border border-current", className)}>
      <span className="absolute left-[0.1em] top-[0.09em] font-mono text-[0.24em] leading-none">26</span>
      <span className="absolute bottom-[0.07em] left-[0.08em] font-display text-[0.58em] font-black leading-[0.8] tracking-tight">
        Fe
      </span>
    </span>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("flex items-center gap-3", className)}>
      <FeMark className="text-[30px]" />
      <span className="font-display text-[22px] font-extrabold uppercase leading-none tracking-[0.14em]">Ferrum</span>
    </span>
  );
}

export function SectionLabel({ index, children, className }: { index: string; children: ReactNode; className?: string }) {
  return (
    <div className={cn("flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-ash", className)}>
      <span className="text-molten">({index})</span>
      <span className="h-px w-8 bg-current opacity-40" />
      <span>{children}</span>
    </div>
  );
}

/** Headline that rises line-by-line out of masks when it scrolls into view. */
export function RevealLines({
  lines,
  as: Tag = "h2",
  className,
  lineClassName,
  start = "top 85%",
  delay = 0,
}: {
  lines: ReactNode[];
  as?: ElementType;
  className?: string;
  lineClassName?: string;
  start?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const inner = ref.current?.querySelectorAll("[data-line]");
      if (!inner?.length) return;
      gsap.set(inner, { yPercent: 115, rotate: 3 });
      gsap.to(inner, {
        yPercent: 0,
        rotate: 0,
        duration: 1.4,
        ease: "expo.out",
        stagger: 0.09,
        delay,
        scrollTrigger: { trigger: ref.current, start, once: true },
      });
    },
    { scope: ref },
  );
  return (
    <Tag ref={ref} className={className}>
      {lines.map((l, i) => (
        <span key={i} className="block overflow-hidden pb-[0.06em] -mb-[0.06em]">
          <span data-line className={cn("block origin-bottom-left will-change-transform", lineClassName)}>
            {l}
          </span>
        </span>
      ))}
    </Tag>
  );
}

/** Pulls its child toward the pointer. */
export function Magnetic({ children, strength = 0.3, className }: { children: ReactNode; strength?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const el = ref.current;
      if (!el || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
      const xTo = gsap.quickTo(el, "x", { duration: 0.9, ease: "elastic.out(1, 0.4)" });
      const yTo = gsap.quickTo(el, "y", { duration: 0.9, ease: "elastic.out(1, 0.4)" });
      const move = (e: MouseEvent) => {
        const r = el.getBoundingClientRect();
        xTo((e.clientX - (r.left + r.width / 2)) * strength);
        yTo((e.clientY - (r.top + r.height / 2)) * strength);
      };
      const leave = () => {
        xTo(0);
        yTo(0);
      };
      el.addEventListener("mousemove", move);
      el.addEventListener("mouseleave", leave);
      return () => {
        el.removeEventListener("mousemove", move);
        el.removeEventListener("mouseleave", leave);
      };
    },
    { scope: ref },
  );
  return (
    <div ref={ref} className={cn("inline-block will-change-transform", className)}>
      {children}
    </div>
  );
}

export function Roll({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span className={cn("roll", className)}>
      <span>{children}</span>
      <span aria-hidden>{children}</span>
    </span>
  );
}

export function Arrow({ className, dir = "right" }: { className?: string; dir?: "right" | "down" | "up" | "ne" }) {
  const rot = { right: 0, down: 90, up: -90, ne: -45 }[dir];
  return (
    <svg viewBox="0 0 24 24" className={cn("h-4 w-4", className)} style={{ rotate: `${rot}deg` }} fill="none" stroke="currentColor" strokeWidth={1.75} aria-hidden>
      <path d="M3 12h17M14 5.5 20.5 12 14 18.5" strokeLinecap="square" />
    </svg>
  );
}

type BtnProps = {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "molten" | "bone" | "ink" | "ghost";
  className?: string;
  type?: "button" | "submit";
  disabled?: boolean;
  cursor?: string;
};

export function Btn({ children, href, onClick, variant = "molten", className, type = "button", disabled, cursor }: BtnProps) {
  const styles = {
    molten: "bg-molten text-ink",
    bone: "bg-bone text-ink",
    ink: "bg-ink text-bone",
    ghost: "border border-bone/25 text-bone",
  }[variant];
  const fill = { molten: "bg-bone", bone: "bg-molten", ink: "bg-molten", ghost: "bg-bone" }[variant];
  const inner = (
    <>
      <span className={cn("absolute inset-0 origin-bottom scale-y-0 transition-transform duration-500 ease-expo group-hover:scale-y-100", fill)} />
      <span className="relative z-10 flex items-center gap-3 transition-colors duration-500 group-hover:text-ink">
        <Roll>{children}</Roll>
        <Arrow className="h-3.5 w-3.5 transition-transform duration-500 ease-expo group-hover:translate-x-1" />
      </span>
    </>
  );
  const cls = cn(
    "group relative inline-flex items-center justify-center overflow-hidden px-6 py-4 font-mono text-[11px] font-medium uppercase tracking-[0.18em] disabled:pointer-events-none disabled:opacity-50",
    styles,
    className,
  );
  if (href)
    return (
      <a
        href={href}
        data-cursor={cursor}
        className={cls}
        onClick={(e) => {
          if (onClick) {
            e.preventDefault();
            onClick();
          }
        }}
      >
        {inner}
      </a>
    );
  return (
    <button type={type} onClick={onClick} disabled={disabled} data-cursor={cursor} className={cls}>
      {inner}
    </button>
  );
}

/** Muted looping video that only plays while on screen. */
export function LoopVideo({ src, poster, className }: { src: string; poster?: string; className?: string }) {
  const url = useBlobUrl(src);
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v || !url) return;
    v.muted = true;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.01 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, [url]);
  return <video ref={ref} src={url} poster={poster} muted loop playsInline autoPlay preload="auto" className={className} />;
}
