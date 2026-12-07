import { useEffect, useMemo, useState } from "react";
import { DAYS, DISCIPLINE_LABEL, WEEK, type DisciplineId } from "@/lib/data";
import { ScrollTrigger } from "@/lib/gsap";
import { useNYClock } from "@/lib/hooks";
import { cn } from "@/utils/cn";
import { RevealLines, SectionLabel } from "./ui";

export type Filter = DisciplineId | "all";
const FILTERS: Filter[] = ["all", "power", "oly", "strongman", "conditioning", "combat", "recovery"];

const toMins = (t: string) => {
  const [h, m] = t.split(":").map(Number);
  return h * 60 + m;
};
const fromMins = (m: number) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
/** Deterministic "spots already taken" so the board looks lived-in. */
const taken = (day: number, i: number, cap: number) => {
  const x = Math.sin(day * 12.9898 + i * 78.233) * 43758.5453;
  return Math.min(cap, Math.floor((x - Math.floor(x)) * (cap + 4)));
};

export default function Timetable({ filter, setFilter }: { filter: Filter; setFilter: (f: Filter) => void }) {
  const now = useNYClock();
  const today = Math.max(0, DAYS.indexOf(now.weekday as (typeof DAYS)[number]));
  const [day, setDay] = useState(today);
  const [booked, setBooked] = useState<Set<string>>(() => new Set());
  const [toast, setToast] = useState<{ id: number; msg: string } | null>(null);

  const sessions = useMemo(() => WEEK[day].map((s, i) => ({ ...s, i })).filter((s) => filter === "all" || s.d === filter), [day, filter]);

  useEffect(() => {
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 120);
    return () => window.clearTimeout(id);
  }, [day, filter]);

  useEffect(() => {
    if (!toast) return;
    const id = window.setTimeout(() => setToast(null), 3600);
    return () => window.clearTimeout(id);
  }, [toast]);

  const toggle = (key: string, title: string, time: string) => {
    const has = booked.has(key);
    setBooked((b) => {
      const n = new Set(b);
      if (has) n.delete(key);
      else n.add(key);
      return n;
    });
    setToast({ id: Date.now(), msg: has ? `Cancelled — ${title}` : `Booked — ${title} · ${DAYS[day]} ${time}. See you on the floor.` });
  };

  const cols = "md:grid-cols-[150px_minmax(0,1fr)_110px_110px_100px_140px]";

  return (
    <section id="timetable" className="relative border-t border-line bg-iron px-5 py-24 md:px-8 md:py-36">
      <div className="grid gap-10 md:grid-cols-12 md:items-end">
        <div className="md:col-span-7">
          <SectionLabel index="06">Timetable</SectionLabel>
          <RevealLines
            className="mt-8 font-display text-[16vw] font-black uppercase leading-[0.82] md:text-[8vw]"
            lines={[
              "This week",
              <>
                on the <span className="text-molten">floor.</span>
              </>,
            ]}
          />
        </div>
        <p data-reveal className="max-w-sm leading-relaxed text-bone/70 md:col-span-4 md:col-start-9">
          Classes cap at 10–20 so the coach actually sees your reps. Book a spot below — members get a text an hour before the bar gets loaded.
        </p>
      </div>

      <div className="mt-14 grid grid-cols-7 border-l border-t border-line md:mt-20" role="tablist" aria-label="Day of the week">
        {DAYS.map((d, i) => (
          <button
            key={d}
            type="button"
            role="tab"
            aria-selected={day === i}
            onClick={() => setDay(i)}
            className={cn(
              "relative border-b border-r border-line px-1 py-4 text-center transition-colors md:px-4 md:py-5 md:text-left",
              day === i ? "bg-bone text-ink" : "text-bone/70 hover:bg-steel hover:text-bone",
            )}
          >
            <span className="block font-display text-2xl font-black uppercase leading-none md:text-4xl">{d}</span>
            <span className={cn("mt-1.5 hidden font-mono text-[10px] uppercase tracking-[0.16em] md:block", day === i ? "text-ink/60" : "text-ash")}>
              {i === today ? "Today" : `${WEEK[i].length} classes`}
            </span>
            {i === today && <span className="absolute right-2 top-2 h-1.5 w-1.5 bg-molten" />}
          </button>
        ))}
      </div>

      <div className="no-scrollbar -mx-5 mt-6 flex gap-2 overflow-x-auto px-5 md:mx-0 md:flex-wrap md:px-0">
        {FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            aria-pressed={filter === f}
            className={cn(
              "shrink-0 border px-3.5 py-2 font-mono text-[10.5px] uppercase tracking-[0.16em] transition-colors",
              filter === f ? "border-molten bg-molten text-ink" : "border-line text-ash hover:border-bone/40 hover:text-bone",
            )}
          >
            {f === "all" ? "All classes" : DISCIPLINE_LABEL[f]}
          </button>
        ))}
      </div>

      <div className={cn("mt-10 hidden gap-6 border-b border-line pb-3 font-mono text-[10px] uppercase tracking-[0.18em] text-ash md:grid", cols)}>
        <span>Time</span>
        <span>Class</span>
        <span>Coach</span>
        <span>Intensity</span>
        <span>Spots</span>
        <span className="text-right">Reserve</span>
      </div>

      <ul className="mt-8 border-t border-line md:mt-0 md:border-t-0">
        {sessions.length === 0 && (
          <li className="border-b border-line py-16 text-center font-mono text-[11px] uppercase tracking-[0.18em] text-ash">
            Nothing like that on {DAYS[day]}. The open floor never closes, though.
          </li>
        )}
        {sessions.map((s) => {
          const key = `${day}-${s.i}`;
          const start = toMins(s.time);
          const end = start + s.dur;
          const isToday = day === today;
          const live = isToday && now.mins >= start && now.mins < end;
          const past = isToday && now.mins >= end;
          const isBooked = booked.has(key);
          const left = Math.max(0, s.cap - taken(day, s.i, s.cap) - (isBooked ? 1 : 0));
          const full = left === 0 && !isBooked;
          return (
            <li
              key={key}
              className={cn(
                "group relative grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-3 border-b border-line py-5 transition-colors duration-300 hover:bg-steel/60 md:gap-6 md:py-6",
                cols,
                past && "opacity-40",
              )}
            >
              <span className="absolute inset-y-0 -left-5 w-[2px] origin-top scale-y-0 bg-molten transition-transform duration-500 ease-expo group-hover:scale-y-100 md:-left-8" />
              <div className="col-span-2 flex items-center gap-2 font-mono text-sm tabular-nums md:col-span-1">
                <span>{s.time}</span>
                <span className="text-ash">—</span>
                <span className="text-ash">{fromMins(end)}</span>
                {live && (
                  <span className="ml-1 flex items-center gap-1.5 bg-molten px-1.5 py-0.5 text-[9px] font-medium uppercase tracking-[0.16em] text-ink">
                    <span className="h-1 w-1 animate-pulse bg-ink" />
                    Live
                  </span>
                )}
              </div>
              <div className="min-w-0">
                <div className="font-display text-3xl font-black uppercase leading-[0.92] tracking-tight md:truncate md:text-4xl md:leading-none">{s.title}</div>
                <div className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-ash">
                  {DISCIPLINE_LABEL[s.d]} · {s.dur} min
                  <span className="md:hidden">
                    {" "}
                    · {s.coach} · <span className={cn(full ? "line-through" : left <= 3 && "text-molten")}>{full ? "Full" : `${left} left`}</span>
                  </span>
                </div>
              </div>
              <div className="hidden font-mono text-[11px] uppercase tracking-[0.16em] text-bone/80 md:block">{s.coach}</div>
              <div className="hidden items-center gap-1 md:flex" aria-label={`Intensity ${s.level} of 5`}>
                {[1, 2, 3, 4, 5].map((n) => (
                  <span key={n} className={cn("h-3.5 w-2", n <= s.level ? "bg-molten" : "bg-line")} />
                ))}
              </div>
              <div
                className={cn(
                  "hidden font-mono text-[11px] uppercase tracking-[0.16em] md:block",
                  full ? "text-ash line-through" : left <= 3 ? "text-molten" : "text-bone/80",
                )}
              >
                {full ? "Full" : `${left} left`}
              </div>
              <div className="flex items-center justify-end">
                <button
                  type="button"
                  disabled={(full || past) && !isBooked}
                  onClick={() => toggle(key, s.title, s.time)}
                  className={cn(
                    "min-w-[112px] border px-4 py-2.5 font-mono text-[10.5px] uppercase tracking-[0.16em] transition-colors disabled:cursor-not-allowed disabled:opacity-40",
                    isBooked ? "border-molten bg-molten text-ink" : "border-bone/25 hover:border-bone hover:bg-bone hover:text-ink",
                  )}
                >
                  {isBooked ? "Booked ✓" : past ? "Done" : full ? "Full" : "Book"}
                </button>
              </div>
            </li>
          );
        })}
      </ul>

      {toast && (
        <div
          key={toast.id}
          role="status"
          className="fixed bottom-5 left-1/2 z-[95] w-[calc(100%-2.5rem)] max-w-md -translate-x-1/2 animate-toast border border-ink bg-bone px-5 py-4 font-mono text-[11px] uppercase leading-relaxed tracking-[0.14em] text-ink shadow-[0_20px_60px_-10px_rgba(0,0,0,0.7)]"
        >
          <span className="mr-2 inline-block h-2 w-2 bg-molten" />
          {toast.msg}
        </div>
      )}
    </section>
  );
}
