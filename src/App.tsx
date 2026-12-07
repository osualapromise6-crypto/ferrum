import { useEffect, useState } from "react";
import Lenis from "lenis";
import Calculator from "@/components/Calculator";
import Coaches from "@/components/Coaches";
import Cursor from "@/components/Cursor";
import Disciplines from "@/components/Disciplines";
import Floor from "@/components/Floor";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import JoinCTA from "@/components/JoinCTA";
import Manifesto from "@/components/Manifesto";
import MarqueeX from "@/components/MarqueeX";
import Membership from "@/components/Membership";
import Nav from "@/components/Nav";
import PRBoard from "@/components/PRBoard";
import Preloader from "@/components/Preloader";
import Timetable, { type Filter } from "@/components/Timetable";
import type { DisciplineId } from "@/lib/data";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { getLenis, scrollToTarget, setLenis } from "@/lib/scroll";

export default function App() {
  const [ready, setReady] = useState(false);
  const [filter, setFilter] = useState<Filter>("all");

  // Smooth scroll, driven by GSAP's ticker so ScrollTrigger and Lenis share one clock.
  useEffect(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lenis = new Lenis({ lerp: 0.09, smoothWheel: !reduce });
    setLenis(lenis);
    (window as unknown as { __lenis?: Lenis }).__lenis = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const raf = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    lenis.stop();
    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
      setLenis(null);
    };
  }, []);

  useEffect(() => {
    if (!ready) return;
    document.documentElement.classList.remove("is-loading");
    getLenis()?.start();
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 60);
    return () => window.clearTimeout(id);
  }, [ready]);

  // Generic fade-up for anything tagged [data-reveal].
  useGSAP(() => {
    const els = gsap.utils.toArray<HTMLElement>("[data-reveal]");
    gsap.set(els, { opacity: 0, y: 36 });
    ScrollTrigger.batch(els, {
      start: "top 90%",
      once: true,
      onEnter: (batch) => gsap.to(batch, { opacity: 1, y: 0, duration: 1.2, ease: "expo.out", stagger: 0.08, overwrite: true }),
    });
  });

  const selectDiscipline = (id: DisciplineId) => {
    setFilter(id);
    scrollToTarget("#timetable", -20);
  };

  return (
    <>
      <Preloader onDone={() => setReady(true)} />
      <Cursor />
      <div className="grain" aria-hidden />
      <Nav ready={ready} />
      <main>
        <Hero ready={ready} />
        <MarqueeX />
        <Manifesto />
        <Disciplines onSelect={selectDiscipline} />
        <Floor />
        <Calculator />
        <Coaches />
        <Timetable filter={filter} setFilter={setFilter} />
        <Membership />
        <PRBoard />
        <JoinCTA />
      </main>
      <Footer />
    </>
  );
}
