"use client";
import { useEffect, useRef, useState } from "react";
import { de } from "@/content/de";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useTier } from "@/lib/tier";

/*
  Chapter 03, Schaustück "Die Bar" (Kiwiously principle): the whole chapter
  changes colour with the cocktail, the name runs sideways like a ticker, the
  glass slides in. Clearly labelled as a showpiece with AI-generated images.
  No client, no invented name. Pure DOM and CSS: the effect lives on tempo, not
  geometry, so it costs nothing on phones. The scroll progress writes styles
  directly (no React render per frame); React only knows the active cocktail.
*/
export default function Showcase() {
  const section = useRef<HTMLElement>(null);
  const ticker = useRef<HTMLDivElement>(null);
  const glasses = useRef<(HTMLImageElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const { reduced } = useTier();
  const cs = de.showcase.cocktails;
  const n = cs.length;
  const c = cs[active];

  useEffect(() => {
    const el = section.current;
    if (!el || reduced) return;
    const apply = (f: number) => {
      if (ticker.current) ticker.current.style.transform = `translateX(${-f * 100}%)`;
      glasses.current.forEach((img, i) => {
        if (!img) return;
        const d = i - f;
        img.style.transform = `translateX(calc(-50% + ${d * 55}vw)) rotate(${d * 8}deg) scale(${1 - Math.abs(d) * 0.15})`;
        img.style.opacity = String(Math.max(0, 1 - Math.abs(d) * 1.2));
        img.style.filter = `blur(${Math.min(12, Math.abs(d) * 6)}px)`;
      });
      const i = Math.max(0, Math.min(n - 1, Math.round(f)));
      el.style.setProperty("--bar-bg", cs[i].bg);
      el.style.setProperty("--bar-accent", cs[i].accent);
      setActive((a) => (a === i ? a : i));
    };
    apply(0);
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: el, start: "top top", end: "bottom bottom", scrub: true,
        onUpdate: (st) => apply(st.progress * (n - 1)),
      });
    }, el);
    return () => ctx.revert();
  }, [cs, n, reduced]);

  const jump = (i: number) => {
    if (!section.current) return;
    const top = section.current.offsetTop + (section.current.offsetHeight - window.innerHeight) * (i / (n - 1));
    window.scrollTo({ top, behavior: reduced ? "auto" : "smooth" });
  };

  if (reduced) {
    return (
      <section id="schaustueck" data-tone="ink" aria-label="Schaustück" className="chapter px-gutter py-[12vh]" style={{ background: cs[0].bg }}>
        <Head />
        <ul className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {cs.map((k) => (
            <li key={k.id} className="p-6" style={{ background: k.bg }}>
              <img src={k.src} alt={`Cocktail ${k.name}, KI-generiert`} className="mx-auto h-[40vh] w-auto object-contain" loading="lazy" />
              <p className="display-i mt-4 text-d4" style={{ color: k.accent }}>{k.name}</p>
            </li>
          ))}
        </ul>
      </section>
    );
  }

  const style = { "--bar-bg": cs[0].bg, "--bar-accent": cs[0].accent, background: "var(--bar-bg)", color: c.text, transition: "background 0.7s var(--ease-editorial)" } as React.CSSProperties;

  return (
    <section ref={section} id="schaustueck" data-tone="ink" aria-label="Schaustück" className="chapter grain h-[400vh]" style={style}>
      <div className="vignette sticky top-0 flex h-screen flex-col overflow-hidden px-gutter pt-[calc(var(--nav-h)+2vh)]">
        <Head accent={c.accent} />
        <div className="relative flex-1">
          {/* the ticker: four names in a row, slid by scroll */}
          <div className="pointer-events-none absolute inset-x-0 top-[8%] z-[2] overflow-hidden" aria-hidden="true">
            <div ref={ticker} className="flex whitespace-nowrap will-change-transform">
              {cs.map((k) => (
                <div key={k.id} className="display-i w-full shrink-0 text-center text-[clamp(5rem,20vw,22rem)] leading-[0.85]" style={{ color: k.accent, opacity: 0.95 }}>{k.name}</div>
              ))}
            </div>
          </div>
          {/* the glasses: slide sideways, nearest one sharp */}
          {cs.map((k, i) => (
            <img key={k.id} ref={(el) => { glasses.current[i] = el; }} src={k.src} alt={i === active ? `Cocktail ${k.name}, KI-generiert` : ""} aria-hidden={i !== active}
              className="absolute bottom-[4%] left-1/2 z-[3] h-[58vh] w-auto max-w-none object-contain drop-shadow-[0_40px_60px_rgba(0,0,0,.5)] will-change-transform md:h-[66vh]"
              style={{ transform: `translateX(calc(-50% + ${i * 55}vw))`, opacity: i === 0 ? 1 : 0 }} loading={i === 0 ? "eager" : "lazy"} />
          ))}
          <h3 className="sr-only">{c.name}</h3>
        </div>
        <div className="relative z-[4] mb-[5vh] flex flex-wrap items-end justify-between gap-6">
          <ol className="flex gap-5" aria-label="Cocktail wählen">
            {cs.map((k, i) => (
              <li key={k.id}><button type="button" onClick={() => jump(i)} aria-current={i === active ? "true" : undefined} className="label pb-2" style={{ color: i === active ? k.accent : "rgba(252,246,236,.6)", borderBottom: `1px solid ${i === active ? k.accent : "transparent"}` }}>{k.name}</button></li>
            ))}
          </ol>
          <a href="#leistungen" className="arrow-link" style={{ color: "#FCF6EC", borderColor: c.accent }}>{de.showcase.cta}</a>
        </div>
        <p className="vert label hidden md:block" style={{ color: "rgba(252,246,236,.5)" }}>{de.showcase.chapter}</p>
      </div>
    </section>
  );
}

function Head({ accent = "#FF5C9E" }: { accent?: string }) {
  return (
    <div className="relative z-[4] grid gap-3 md:grid-cols-12 md:items-end">
      <div className="md:col-span-7">
        <p className="label" style={{ color: accent }}>{de.showcase.label}</p>
        <h2 className="display mt-3 text-d4">{de.showcase.headline}</h2>
      </div>
      <p className="text-[0.95rem] md:col-span-5" style={{ color: "rgba(252,246,236,.7)" }}>{de.showcase.note}</p>
    </div>
  );
}
