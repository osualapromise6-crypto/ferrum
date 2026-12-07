import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { cn } from "@/utils/cn";

type Mode = "idle" | "link" | "label" | "hidden";

/** Square reticle cursor. Grows on links, turns into a molten label over [data-cursor] targets. */
export default function Cursor() {
  const box = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [mode, setMode] = useState<Mode>("idle");
  const [label, setLabel] = useState("");
  const [down, setDown] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      setEnabled(true);
      document.documentElement.classList.add("has-cursor");
    }
    return () => document.documentElement.classList.remove("has-cursor");
  }, []);

  useEffect(() => {
    if (!enabled || !box.current || !dot.current) return;
    gsap.set([box.current, dot.current], { xPercent: -50, yPercent: -50, x: -200, y: -200 });
    const bx = gsap.quickTo(box.current, "x", { duration: 0.45, ease: "power3" });
    const by = gsap.quickTo(box.current, "y", { duration: 0.45, ease: "power3" });
    const dx = gsap.quickTo(dot.current, "x", { duration: 0.08, ease: "power3" });
    const dy = gsap.quickTo(dot.current, "y", { duration: 0.08, ease: "power3" });

    const move = (e: PointerEvent) => {
      bx(e.clientX);
      by(e.clientY);
      dx(e.clientX);
      dy(e.clientY);
    };
    const over = (e: PointerEvent) => {
      const t = e.target as Element | null;
      const el = t?.closest?.("[data-cursor], a, button, input, textarea, select, label") as HTMLElement | null;
      if (!el) return setMode("idle");
      const c = el.getAttribute("data-cursor");
      if (c === "none") return setMode("hidden");
      if (c) {
        setLabel(c);
        return setMode("label");
      }
      if (el.matches("input:not([type='range']), textarea, select")) return setMode("hidden");
      setMode("link");
    };
    const leave = () => setMode("hidden");
    const enter = () => setMode("idle");
    const md = () => setDown(true);
    const mu = () => setDown(false);

    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerover", over);
    document.documentElement.addEventListener("pointerleave", leave);
    document.documentElement.addEventListener("pointerenter", enter);
    window.addEventListener("pointerdown", md);
    window.addEventListener("pointerup", mu);
    return () => {
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerover", over);
      document.documentElement.removeEventListener("pointerleave", leave);
      document.documentElement.removeEventListener("pointerenter", enter);
      window.removeEventListener("pointerdown", md);
      window.removeEventListener("pointerup", mu);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <div ref={box} className="pointer-events-none fixed left-0 top-0 z-[130]" aria-hidden>
        <div
          className={cn(
            "flex items-center justify-center transition-all duration-500 ease-expo",
            mode === "idle" && "h-7 w-7 border border-bone/60",
            mode === "link" && "h-12 w-12 rotate-45 border border-molten",
            mode === "label" && "h-24 w-24 bg-molten",
            mode === "hidden" && "h-0 w-0 opacity-0",
            down && "scale-75",
          )}
        >
          <span
            className={cn(
              "whitespace-nowrap font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-ink transition-opacity duration-300",
              mode === "label" ? "opacity-100" : "opacity-0",
            )}
          >
            {label}
          </span>
        </div>
      </div>
      <div
        ref={dot}
        aria-hidden
        className={cn(
          "pointer-events-none fixed left-0 top-0 z-[131] h-1 w-1 bg-molten transition-opacity duration-300",
          (mode === "label" || mode === "hidden") && "opacity-0",
        )}
      />
    </>
  );
}
