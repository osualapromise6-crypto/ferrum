import { useState, type FormEvent, type ReactNode } from "react";
import chalkVid from "@/assets/video/chalk.mp4";
import { cn } from "@/utils/cn";
import { Arrow, LoopVideo, RevealLines } from "./ui";

const GOALS = ["Get strong", "Compete", "Learn the lifts", "Fight", "Just start"];
const TIMES = ["Early", "Midday", "Evening"];
const EMPTY = { name: "", email: "", phone: "", goal: GOALS[0], time: TIMES[2] };

function Field({ label, error, children }: { label: string; error?: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="flex items-baseline justify-between gap-4 font-mono text-[10.5px] uppercase tracking-[0.18em] text-ink/70">
        <span>{label}</span>
        {error && <span className="text-right normal-case tracking-normal text-ink">{error}</span>}
      </span>
      {children}
    </label>
  );
}

function Chips({ legend, options, value, onChange }: { legend: string; options: string[]; value: string; onChange: (v: string) => void }) {
  return (
    <fieldset>
      <legend className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-ink/70">{legend}</legend>
      <div className="mt-3 flex flex-wrap gap-2">
        {options.map((o) => (
          <button
            key={o}
            type="button"
            onClick={() => onChange(o)}
            aria-pressed={value === o}
            className={cn(
              "border px-3 py-2 font-mono text-[10.5px] uppercase tracking-[0.14em] transition-colors",
              value === o ? "border-ink bg-ink text-molten" : "border-ink/30 hover:border-ink",
            )}
          >
            {o}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

export default function JoinCTA() {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({});
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const er: typeof errors = {};
    if (!form.name.trim()) er.name = "We need a name to yell on your last rep.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) er.email = "That email doesn't look right.";
    setErrors(er);
    if (Object.keys(er).length) return;
    setState("sending");
    window.setTimeout(() => setState("done"), 1200);
  };

  const first = form.name.trim().split(/\s+/)[0];
  const input =
    "field mt-2 w-full border-b bg-transparent pb-3 text-2xl font-medium tracking-tight text-ink outline-none transition-colors placeholder:text-ink/35 focus:border-ink";

  return (
    <section id="join" className="relative overflow-hidden bg-molten text-ink">
      <div className="relative grid gap-14 px-5 py-24 md:px-8 md:py-32 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-ink/70">
            <span>(09)</span>
            <span className="h-px w-8 bg-current opacity-40" />
            <span>Free week</span>
          </div>
          <RevealLines className="mt-8 font-display text-[19vw] font-black uppercase leading-[0.8] md:text-[12vw] lg:text-[9.2vw]" lines={["First week's", "on us."]} />

          <div className="mt-12 grid gap-8 sm:grid-cols-[1fr_1.1fr] sm:items-end">
            <div className="relative isolate aspect-[4/3] overflow-hidden bg-molten">
              <LoopVideo src={chalkVid} className="h-full w-full object-cover mix-blend-multiply contrast-125" />
              <span className="absolute bottom-0 left-0 bg-ink px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-bone">Chalk's on us too</span>
            </div>
            <ul className="border-t border-ink/20 font-mono text-[11px] uppercase leading-relaxed tracking-[0.14em]">
              {["Seven days of everything", "A 1:1 movement assessment", "Classes, plunge & sauna included", "No card. No sales calls. Promise."].map((x, i) => (
                <li key={x} className="flex gap-4 border-b border-ink/20 py-3">
                  <span className="text-ink/50">{String(i + 1).padStart(2, "0")}</span>
                  {x}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="lg:col-span-5 lg:pt-16">
          {state !== "done" ? (
            <form onSubmit={submit} noValidate className="flex flex-col gap-7">
              <div className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-ink">Claim it in thirty seconds</div>
              <Field label="Name" error={errors.name}>
                <input
                  className={cn(input, errors.name ? "border-ink" : "border-ink/30")}
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your name"
                  autoComplete="name"
                  aria-invalid={!!errors.name}
                />
              </Field>
              <Field label="Email" error={errors.email}>
                <input
                  type="email"
                  className={cn(input, errors.email ? "border-ink" : "border-ink/30")}
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@email.com"
                  autoComplete="email"
                  aria-invalid={!!errors.email}
                />
              </Field>
              <Field label="Phone — optional">
                <input
                  type="tel"
                  className={cn(input, "border-ink/30")}
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="(718) 000-0000"
                  autoComplete="tel"
                />
              </Field>
              <Chips legend="Training for" options={GOALS} value={form.goal} onChange={(goal) => setForm({ ...form, goal })} />
              <Chips legend="Best time to train" options={TIMES} value={form.time} onChange={(time) => setForm({ ...form, time })} />
              <button
                type="submit"
                disabled={state === "sending"}
                className="group relative mt-2 flex items-center justify-between overflow-hidden bg-ink px-6 py-5 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-bone disabled:opacity-80"
              >
                <span className="absolute inset-0 origin-bottom scale-y-0 bg-bone transition-transform duration-500 ease-expo group-hover:scale-y-100" />
                <span className="relative transition-colors duration-500 group-hover:text-ink">{state === "sending" ? "Loading the bar…" : "Claim my free week"}</span>
                <Arrow className="relative transition-[color,translate] duration-500 ease-expo group-hover:translate-x-1 group-hover:text-ink" />
              </button>
              <p className="font-mono text-[10px] uppercase leading-relaxed tracking-[0.14em] text-ink/60">We'll text you once to book your first session. That's it.</p>
            </form>
          ) : (
            <div role="status" className="flex flex-col border-t-2 border-ink pt-8">
              <div className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-ink/70">Confirmed — {form.goal}, {form.time.toLowerCase()} sessions</div>
              <div className="mt-5 font-display text-6xl font-black uppercase leading-[0.85] md:text-7xl">You're in{first ? `, ${first}` : ""}.</div>
              <p className="mt-6 max-w-sm text-lg leading-relaxed">
                Teo will text you within 24 hours to lock in your assessment. Bring shoes you can lift in. We'll handle the chalk.
              </p>
              <ol className="mt-8 border-t border-ink/20 font-mono text-[11px] uppercase tracking-[0.14em]">
                {["We text you a time", "45-minute assessment", "Seven days of everything"].map((x, i) => (
                  <li key={x} className="flex gap-4 border-b border-ink/20 py-3">
                    <span className="text-ink/50">{String(i + 1).padStart(2, "0")}</span>
                    {x}
                  </li>
                ))}
              </ol>
              <button
                type="button"
                onClick={() => {
                  setForm(EMPTY);
                  setState("idle");
                }}
                className="mt-8 self-start border-b border-ink pb-0.5 font-mono text-[10.5px] uppercase tracking-[0.16em]"
              >
                Sign up someone else
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
