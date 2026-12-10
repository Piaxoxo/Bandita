"use client";
import { Suspense, useId, useState } from "react";
import { PerspectiveCamera, View } from "@react-three/drei";
import { de } from "@/content/de";
import { useTier } from "@/lib/tier";
import Chapter from "@/components/ui/Chapter";
import NameGlass from "@/components/scene/NameGlass";
import { DarkLights } from "@/components/scene/Lights";

/*
  Chapter 07, Drei Fragen. The visitor types the brand name and sees it set in
  Bodoni behind pink glass (signature moment 2). Three questions, an e-mail,
  optional phone. The prototype validates and shows the success state locally;
  it sends nothing yet (no backend in Phase 7).
*/
type Errors = Partial<Record<"name" | "email" | "phone" | "slot", string>>;

export default function Questions() {
  const { tier, ready } = useTier();
  const webgl = ready && tier !== "C";
  const q = de.questions;
  const id = useId();
  const [name, setName] = useState("");
  const [goals, setGoals] = useState<string[]>([]);
  const [free, setFree] = useState("");
  const [slot, setSlot] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");

  const toggle = (g: string) => setGoals((s) => (s.includes(g) ? s.filter((x) => x !== g) : [...s, g]));
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const er: Errors = {};
    if (!name.trim()) er.name = q.errors.name;
    if (!email.trim()) er.email = q.errors.emailEmpty;
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) er.email = q.errors.emailInvalid;
    if (phone && !/^[+0-9 ()/-]{6,}$/.test(phone)) er.phone = q.errors.phone;
    if (!slot.trim()) er.slot = q.errors.slot;
    setErrors(er);
    if (Object.keys(er).length) return;
    setState("sending");
    window.setTimeout(() => setState("done"), 700); // prototype: no transport yet
  };

  return (
    <Chapter id="drei-fragen" tone="ink" label="Drei Fragen" className="vignette px-gutter pb-[14vh] pt-[calc(var(--nav-h)+8vh)]">
      <div className="relative z-[3]">
        <p className="label">{q.chapter}</p>
        <h2 className="display mt-3 text-d2">{q.headline}</h2>
        <div className="mt-3 grid gap-4 md:grid-cols-12 md:items-start">
          <p className="editorial text-line md:col-span-6" style={{ color: "var(--fg-muted)" }}>{q.line}</p>
          <p className="max-w-[46ch] text-[0.95rem] md:col-span-5 md:col-start-8" style={{ color: "var(--fg-muted)" }}>{q.intro}</p>
        </div>
      </div>

      {/* signature moment: the name behind glass */}
      <div className="relative z-[2] mt-10 h-[38vh] md:h-[46vh]" aria-hidden="true">
        {webgl ? (
          <View className="absolute inset-0">
            <PerspectiveCamera makeDefault fov={30} position={[0, 0, 40]} near={1} far={200} />
            <DarkLights />
            <Suspense fallback={null}><NameGlass name={name} /></Suspense>
          </View>
        ) : (
          <div className="flex h-full items-center justify-center overflow-hidden rounded-[24px] border border-rose/20 bg-rose/5 backdrop-blur-sm">
            <p className="display max-w-full truncate px-6 text-center text-[clamp(2.5rem,9vw,9rem)] text-pink">{name.trim() || "Deine Marke"}</p>
          </div>
        )}
        <p className="label absolute bottom-3 left-1/2 -translate-x-1/2">{q.q1Note}</p>
      </div>

      {state === "done" ? (
        <p role="status" className="editorial relative z-[3] mx-auto mt-12 max-w-[40ch] text-center text-[clamp(1.4rem,2.4vw,2.4rem)] leading-[1.35]">{q.success}</p>
      ) : (
        <form onSubmit={submit} noValidate className="relative z-[3] mx-auto mt-10 grid max-w-[880px] gap-12" aria-describedby={`${id}-privacy`}>
          <div>
            <label htmlFor={`${id}-name`} className="label block">01 · {q.q1}</label>
            <input id={`${id}-name`} className="field mt-3" value={name} onChange={(e) => setName(e.target.value)} placeholder={q.q1Placeholder} autoComplete="organization" aria-invalid={!!errors.name} aria-describedby={errors.name ? `${id}-name-err` : undefined} required />
            {errors.name && <p id={`${id}-name-err`} className="mt-2 text-[0.9rem] text-rose">{errors.name}</p>}
          </div>
          <fieldset>
            <legend className="label">02 · {q.q2}</legend>
            <div className="mt-4 flex flex-wrap gap-2">
              {q.q2Options.map((o) => <button key={o} type="button" className="chip" aria-pressed={goals.includes(o)} onClick={() => toggle(o)}>{o}</button>)}
            </div>
            <input className="field mt-4 text-[1.2rem]" value={free} onChange={(e) => setFree(e.target.value)} placeholder={q.q2Placeholder} aria-label={q.q2Placeholder} />
          </fieldset>
          <div>
            <label htmlFor={`${id}-slot`} className="label block">03 · {q.q3}</label>
            <input id={`${id}-slot`} className="field mt-3" value={slot} onChange={(e) => setSlot(e.target.value)} placeholder={q.q3Placeholder} aria-invalid={!!errors.slot} aria-describedby={errors.slot ? `${id}-slot-err` : undefined} required />
            {errors.slot && <p id={`${id}-slot-err`} className="mt-2 text-[0.9rem] text-rose">{errors.slot}</p>}
            <p className="mt-3 text-[0.9rem]" style={{ color: "var(--fg-muted)" }}>{q.q3Note}</p>
          </div>
          <div className="grid gap-8 md:grid-cols-2">
            <div>
              <label htmlFor={`${id}-email`} className="label block">{q.email}</label>
              <input id={`${id}-email`} type="email" className="field mt-3 text-[1.3rem]" value={email} onChange={(e) => setEmail(e.target.value)} placeholder={q.emailPlaceholder} autoComplete="email" inputMode="email" aria-invalid={!!errors.email} aria-describedby={errors.email ? `${id}-email-err` : undefined} required />
              {errors.email && <p id={`${id}-email-err`} className="mt-2 text-[0.9rem] text-rose">{errors.email}</p>}
            </div>
            <div>
              <label htmlFor={`${id}-phone`} className="label block">{q.phone}</label>
              <input id={`${id}-phone`} type="tel" className="field mt-3 text-[1.3rem]" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder={q.phonePlaceholder} autoComplete="tel" inputMode="tel" aria-invalid={!!errors.phone} aria-describedby={errors.phone ? `${id}-phone-err` : undefined} />
              {errors.phone && <p id={`${id}-phone-err`} className="mt-2 text-[0.9rem] text-rose">{errors.phone}</p>}
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-6">
            <button type="submit" className="btn" disabled={state === "sending"}>{state === "sending" ? q.sending : q.submit}</button>
            <p id={`${id}-privacy`} className="max-w-[44ch] text-[0.8rem]" style={{ color: "var(--fg-muted)" }}>{q.privacy}</p>
          </div>
        </form>
      )}
    </Chapter>
  );
}
