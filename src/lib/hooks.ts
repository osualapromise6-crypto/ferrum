import { useEffect, useState } from "react";

const NY = "America/New_York";

export function nyParts(d = new Date()) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: NY,
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  }).formatToParts(d);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "0";
  const h = Number(get("hour")) % 24;
  const m = Number(get("minute"));
  const s = Number(get("second"));
  const pad = (n: number) => String(n).padStart(2, "0");
  return { weekday: get("weekday"), h, m, s, mins: h * 60 + m, time: `${pad(h)}:${pad(m)}:${pad(s)}` };
}

/** Live Brooklyn clock, ticking every second. */
export function useNYClock() {
  const [p, setP] = useState(() => nyParts());
  useEffect(() => {
    const id = window.setInterval(() => setP(nyParts()), 1000);
    return () => window.clearInterval(id);
  }, []);
  return p;
}

/** A believable "people on the floor right now" number that drifts with the time of day. */
export function useFloorCount() {
  const base = () => {
    const { h } = nyParts();
    if (h >= 5 && h < 9) return 41;
    if (h >= 16 && h < 21) return 48;
    if (h >= 9 && h < 16) return 23;
    return 9;
  };
  const [n, setN] = useState(base);
  useEffect(() => {
    const id = window.setInterval(() => {
      setN((v) => {
        const b = base();
        const next = v + Math.round((b - v) * 0.2 + (Math.random() * 4 - 2));
        return Math.max(3, Math.min(72, next));
      });
    }, 2800);
    return () => window.clearInterval(id);
  }, []);
  return n;
}

/** Inlined (data:) media → blob URL. Safari is much happier streaming video from a blob. */
const blobCache = new Map<string, Promise<string>>();
export function useBlobUrl(src: string) {
  const [url, setUrl] = useState<string | undefined>(() => (src.startsWith("data:") ? undefined : src));
  useEffect(() => {
    if (!src.startsWith("data:")) {
      setUrl(src);
      return;
    }
    let alive = true;
    let p = blobCache.get(src);
    if (!p) {
      p = fetch(src)
        .then((r) => r.blob())
        .then((b) => URL.createObjectURL(b));
      blobCache.set(src, p);
    }
    p.then((u) => alive && setUrl(u)).catch(() => alive && setUrl(src));
    return () => {
      alive = false;
    };
  }, [src]);
  return url;
}

export function useMediaQuery(q: string) {
  const [m, setM] = useState(() => typeof window !== "undefined" && window.matchMedia(q).matches);
  useEffect(() => {
    const mq = window.matchMedia(q);
    const h = () => setM(mq.matches);
    h();
    mq.addEventListener("change", h);
    return () => mq.removeEventListener("change", h);
  }, [q]);
  return m;
}
