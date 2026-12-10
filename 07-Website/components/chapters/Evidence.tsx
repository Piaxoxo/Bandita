"use client";
import { Suspense, useCallback, useEffect, useRef, useState } from "react";
import { PerspectiveCamera, View } from "@react-three/drei";
import { de } from "@/content/de";
import { useTier } from "@/lib/tier";
import GlassCards from "@/components/scene/GlassCards";
import { DarkLights } from "@/components/scene/Lights";

/*
  Chapter 05, Beweisstücke. Five glass cards in an arc (Sculpture Gallery
  principle). Arrows, keyboard, swipe and a click on a side card turn the arc;
  number, name and tag are DOM text under the middle card. The hall behind is a
  CSS placeholder until the rendered backdrop exists (asset A-06).
*/
export default function Evidence() {
  const [index, setIndex] = useState(0);
  const { tier, ready } = useTier();
  const webgl = ready && tier !== "C";
  const items = de.evidence.items;
  const n = items.length;
  const go = useCallback((d: number) => setIndex((i) => (i + d + n) % n), [n]);
  const wrap = useRef<HTMLDivElement>(null);
  const touch = useRef<number | null>(null);

  useEffect(() => {
    const el = wrap.current; if (!el) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "ArrowRight") { e.preventDefault(); go(1); } if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); } };
    el.addEventListener("keydown", onKey);
    return () => el.removeEventListener("keydown", onKey);
  }, [go]);

  const it = items[index];
  return (
    <section id="beweisstuecke" data-tone="ink" aria-label="Beweisstücke" className="chapter grain">
      <div className="relative overflow-hidden px-gutter pt-[calc(var(--nav-h)+6vh)]">
        <div className="hall" aria-hidden="true" />
        <div className="relative z-[3]">
          <p className="label">{de.evidence.chapter}</p>
          <h2 className="display mt-3 text-d2">{de.evidence.headline}</h2>
          <div className="mt-3 grid gap-4 md:grid-cols-12 md:items-start">
            <p className="editorial text-line md:col-span-6" style={{ color: "var(--fg-muted)" }}>{de.evidence.line}</p>
            <p className="max-w-[46ch] text-[0.95rem] md:col-span-5 md:col-start-8" style={{ color: "var(--fg-muted)" }}>{de.evidence.text}</p>
          </div>
        </div>

        <div ref={wrap} tabIndex={0} role="region" aria-roledescription="Karussell" aria-label="Beweisstücke, mit Pfeiltasten blättern" className="relative mt-6 h-[62vh] outline-none md:h-[70vh]"
          onTouchStart={(e) => { touch.current = e.touches[0].clientX; }}
          onTouchEnd={(e) => { if (touch.current == null) return; const dx = e.changedTouches[0].clientX - touch.current; if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1); touch.current = null; }}>
          {webgl ? (
            <View className="absolute inset-0 z-[2]" style={{ pointerEvents: "auto" }}>
              <PerspectiveCamera makeDefault fov={30} position={[0, 0, 60]} near={1} far={400} />
              <DarkLights candle={false} />
              <Suspense fallback={null}><GlassCards items={items.map((i) => ({ image: i.image, nr: i.nr }))} index={index} onPick={setIndex} /></Suspense>
            </View>
          ) : (
            <ul className="absolute inset-0 z-[2] flex items-center justify-center [perspective:1200px]" aria-hidden="true">
              {items.map((k, i) => { let s = i - index; if (s > n / 2) s -= n; if (s < -n / 2) s += n; return (
                <li key={k.nr} className="absolute aspect-[4/5] h-[70%] overflow-hidden rounded-[18px] border border-rose/30 bg-rose/10 shadow-[0_30px_60px_rgba(0,0,0,.45)] transition-transform duration-700 ease-editorial" style={{ transform: `translateX(${s * 62}%) translateZ(${-Math.abs(s) * 220}px) rotateY(${-s * 24}deg) scale(${s === 0 ? 1.1 : 0.85})`, zIndex: 10 - Math.abs(s), opacity: Math.abs(s) > 2 ? 0 : 1 }}>
                  <img src={k.image} alt="" className="h-full w-full object-cover opacity-90" loading="lazy" />
                </li>); })}
            </ul>
          )}
        </div>

        <div className="relative z-[3] grid items-center gap-6 pb-[8vh] pt-4 md:grid-cols-12">
          <div className="flex gap-3 md:col-span-2">
            <button type="button" className="btn" onClick={() => go(-1)} aria-label={de.evidence.prev}>←</button>
            <button type="button" className="btn" onClick={() => go(1)} aria-label={de.evidence.next}>→</button>
          </div>
          <div className="md:col-span-7 md:text-center" aria-live="polite">
            <p className="label">Beweisstück {it.nr} · {it.service}</p>
            <h3 className="display mt-2 text-d4">{it.name}</h3>
            <p className="editorial mt-1 text-line" style={{ color: "var(--fg-muted)" }}>{it.tag}</p>
          </div>
          <div className="flex items-center justify-between gap-6 md:col-span-3 md:justify-end">
            <ol className="flex gap-2" aria-hidden="true">{items.map((k, i) => <li key={k.nr} className="h-[6px] w-[6px] rounded-full" style={{ background: i === index ? "var(--pink)" : "var(--rule)" }} />)}</ol>
            <a href="#drei-fragen" className="arrow-link">{de.evidence.cta}</a>
          </div>
        </div>
      </div>
    </section>
  );
}
