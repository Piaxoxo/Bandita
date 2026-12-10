"use client";
import { Suspense, useLayoutEffect, useRef, useState } from "react";
import { PerspectiveCamera, View } from "@react-three/drei";
import { de } from "@/content/de";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { scroll } from "@/lib/scroll-store";
import { useTier } from "@/lib/tier";
import Explosion from "@/components/scene/Explosion";

/*
  Kontakt, in pink. The chapter opens with the explosion; the e-mail address is
  text with a copy button (never a mailto link, D-009). Footer lines as in the
  content document; the pages behind them come in the next step.
*/
export default function Contact() {
  const section = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);
  const { tier, ready } = useTier();
  const webgl = ready && tier !== "C";

  useLayoutEffect(() => {
    if (!section.current) return;
    const ctx = gsap.context(() => {
      ScrollTrigger.create({ trigger: section.current, start: "top 85%", end: "top 15%", scrub: true, onUpdate: (st) => { scroll.contact = st.progress; } });
    }, section);
    return () => ctx.revert();
  }, []);

  const copy = async () => {
    try { await navigator.clipboard.writeText(de.contact.email); setCopied(true); window.setTimeout(() => setCopied(false), 2200); } catch { /* clipboard blocked: the address is visible text anyway */ }
  };

  return (
    <section ref={section} id="kontakt" data-tone="pink" aria-label="Kontakt" className="chapter relative overflow-hidden px-gutter pb-10 pt-[18vh]">
      {webgl && (
        <View className="absolute inset-0 z-[1]">
          <PerspectiveCamera makeDefault fov={30} position={[0, 0, 60]} near={1} far={400} />
          <Suspense fallback={null}><Explosion /></Suspense>
        </View>
      )}
      <div className="relative z-[2]">
        <p className="label" style={{ color: "var(--fg-muted)" }}>{de.contact.chapter}</p>
        <h2 className="display mt-4 max-w-[12ch] text-d2">{de.contact.headline}</h2>
        <p className="display-i mt-3 text-d4">{de.contact.line}</p>
        <div className="mt-16 grid gap-10 md:grid-cols-12 md:items-end">
          <div className="md:col-span-6">
            <p className="label" style={{ color: "var(--fg-muted)" }}>{de.contact.head}</p>
            <p className="mt-3 flex flex-wrap items-center gap-4">
              <span className="display select-all text-[clamp(1.4rem,3vw,3rem)]">{de.contact.email}</span>
              <button type="button" onClick={copy} className="btn" aria-live="polite">{copied ? de.contact.copied : de.contact.copy}</button>
            </p>
            <p className="mt-3 text-[0.95rem]" style={{ color: "var(--fg-muted)" }}>{de.contact.emailNote}</p>
            <p className="mt-6 max-w-[48ch] text-[0.95rem]" style={{ color: "var(--fg-muted)" }}>{de.contact.hours}</p>
          </div>
          <div className="md:col-span-5 md:col-start-8 md:text-right">
            <a href="#drei-fragen" className="btn">{de.nav.cta}</a>
          </div>
        </div>
        <footer className="mt-24 flex flex-wrap items-center justify-between gap-6 border-t pt-6" style={{ borderColor: "var(--rule)" }}>
          <p className="display text-[13px] tracking-[0.24em]">BANDITA</p>
          <ul className="flex flex-wrap gap-6">
            {de.contact.footer.map((f) => <li key={f}><span className="label" title="Seite folgt in der nächsten Stufe" style={{ color: "var(--fg-muted)" }}>{f}</span></li>)}
          </ul>
        </footer>
      </div>
    </section>
  );
}
