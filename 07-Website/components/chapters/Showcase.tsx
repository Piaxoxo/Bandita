"use client";
import { Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { PerspectiveCamera, View } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { de } from "@/content/de";
import { gsap } from "@/lib/gsap";
import { scroll } from "@/lib/scroll-store";
import { useTier } from "@/lib/tier";
import { useViewSize } from "@/lib/view";
import { DarkLights } from "@/components/scene/Lights";

/*
  Chapter 03, Schaustück "Die Bar", rebuilt on the Kiwiously reference
  (Phase 4): a click, an arrow, a key or a swipe switches the cocktail, and the
  whole world changes in one second. The new background sweeps in from the side
  (slanted wipe), the name runs sideways to the next one, the glass leaves and
  the next glass swings in, and a handful of glossy objects in the cocktail's
  colour fly in through the letters and settle, bobbing. It also advances on
  its own every few seconds while in view, until the visitor takes over.
  Clearly labelled as a showpiece with AI-generated images. No client, no
  invented name.

  Layers, back to front: worlds (DOM, z 0/1) · name ticker (z auto) · WebGL
  objects (fixed canvas, z 1, drawn above the ticker) · glass (z 2) · head and
  controls (z 4). The section must not create a stacking context, so the
  objects can pass in front of the letters and behind the glass.
*/

type Cocktail = (typeof de.showcase.cocktails)[number];
type Sw = { from: number; to: number; t: number; dir: 1 | -1 };

const WORLDS: Record<string, { glow: string; shade: string; blobs: [string, string, string] }> = {
  chai: { glow: "#8A5A2B", shade: "#1F140C", blobs: ["#C9924A", "#E8B86D", "#7A4A1F"] },
  onyx: { glow: "#3A2347", shade: "#0B080E", blobs: ["#9E3050", "#5A2E6E", "#2B1E3A"] },
  pumpkin: { glow: "#9A4A1E", shade: "#2A1208", blobs: ["#FF8A5B", "#FFB347", "#6B2A12"] },
  truffle: { glow: "#5A3038", shade: "#160E0E", blobs: ["#FF5C9E", "#B36B6F", "#4A2A2E"] },
};

const CLIP_FULL = "polygon(-30% 0%, 130% 0%, 130% 100%, -30% 100%)";
const CLIP_OFF_RIGHT = "polygon(112% 0%, 130% 0%, 130% 100%, 100% 100%)";
const CLIP_OFF_LEFT = "polygon(-30% 0%, -12% 0%, 0% 100%, -30% 100%)";

/* glossy objects: x, y as fractions of the view (centre origin), size as a fraction of the view height */
const SHAPES = [
  { kind: "sphere", x: -0.34, y: 0.2, z: 2, s: 0.085 },
  { kind: "knot", x: 0.3, y: 0.24, z: -4, s: 0.105 },
  { kind: "torus", x: -0.2, y: -0.24, z: 3, s: 0.095 },
  { kind: "egg", x: 0.37, y: -0.16, z: 1, s: 0.075 },
  { kind: "sphere", x: 0.1, y: 0.36, z: -6, s: 0.045 },
  { kind: "sphere", x: -0.43, y: -0.04, z: -2, s: 0.04 },
  { kind: "torus", x: 0.45, y: 0.06, z: -8, s: 0.06 },
] as const;

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const backOut = (x: number) => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); };

function BarScene({ sw, cs }: { sw: React.MutableRefObject<Sw>; cs: readonly Cocktail[] }) {
  const viewport = useViewSize();
  const { tier } = useTier();
  const groups = useRef<(THREE.Group | null)[]>([]);
  const shapes = tier === "A" ? SHAPES : SHAPES.slice(0, 4);
  const geos = useMemo(() => ({
    sphere: new THREE.SphereGeometry(1, 48, 32),
    knot: new THREE.TorusKnotGeometry(0.62, 0.22, 180, 24),
    torus: new THREE.TorusGeometry(0.78, 0.3, 32, 96),
    egg: new THREE.SphereGeometry(1, 48, 32).scale(1, 1.3, 1),
  }), []);
  const mats = useMemo(() => cs.map((c) => {
    const a = new THREE.Color(c.accent);
    const light = a.clone().lerp(new THREE.Color("#fff6ea"), 0.45);
    const deep = a.clone().lerp(new THREE.Color(c.bg), 0.45);
    return [a, light, deep].map((col, k) => new THREE.MeshPhysicalMaterial({
      color: col, roughness: k === 1 ? 0.08 : 0.16, metalness: 0.05, clearcoat: 1, clearcoatRoughness: 0.08, envMapIntensity: 1.3,
      ...(k === 1 && tier === "A" ? { transmission: 0.55, thickness: 1.5, ior: 1.4 } : {}),
    }));
  }), [cs, tier]);

  useFrame(({ clock }) => {
    const { from, to, t, dir } = sw.current;
    const W = viewport.width, H = viewport.height, time = clock.elapsedTime;
    groups.current.forEach((g, w) => {
      if (!g) return;
      const isIn = w === to, isOut = w === from && from !== to;
      if (!isIn && !isOut) { g.visible = false; return; }
      g.visible = true;
      const mx = w % 2 ? -1 : 1;
      g.children.forEach((m, i) => {
        const sh = shapes[i]; if (!sh) return;
        const d = i * 0.07;
        let x = sh.x * mx * W, y = sh.y * H, sc = sh.s * H, rot = 0;
        if (isIn) {
          const e = backOut(clamp01((t - d) / (1 - d)));
          x += dir * W * 1.2 * (1 - e); rot = (1 - e) * 2.5 * dir; sc *= 0.7 + 0.3 * e;
        } else {
          const e = Math.pow(clamp01(t * 1.6), 2);
          x -= dir * W * 1.2 * e; rot = -e * 2 * dir; sc *= 1 - 0.3 * e;
        }
        y += Math.sin(time * 0.8 + i * 1.7) * H * 0.012;
        x += scroll.pointerX * W * 0.015 * (1 + sh.z * 0.08);
        y -= scroll.pointerY * H * 0.012;
        m.position.set(x, y, sh.z);
        m.rotation.set(time * 0.25 + i, time * 0.35 + rot, rot * 0.5);
        m.scale.setScalar(sc);
      });
    });
  });

  return (
    <>
      <PerspectiveCamera makeDefault fov={30} position={[0, 0, 60]} near={1} far={300} />
      <DarkLights candle={false} />
      {cs.map((c, w) => (
        <group key={c.id} ref={(el) => { groups.current[w] = el; }} visible={w === 0}>
          {shapes.map((sh, i) => <mesh key={i} geometry={geos[sh.kind]} material={mats[w][i % 3]} />)}
        </group>
      ))}
    </>
  );
}

export default function Showcase() {
  const section = useRef<HTMLElement>(null);
  const ticker = useRef<HTMLDivElement>(null);
  const worlds = useRef<(HTMLDivElement | null)[]>([]);
  const glasses = useRef<(HTMLImageElement | null)[]>([]);
  const sw = useRef<Sw>({ from: 0, to: 0, t: 1, dir: 1 });
  const idx = useRef(0);
  const busy = useRef(false);
  const touched = useRef(false);
  const pointer = useRef<{ x: number; y: number } | null>(null);
  const [active, setActive] = useState(0);
  const { tier, ready, reduced } = useTier();
  const webgl = ready && tier !== "C";
  const cs = de.showcase.cocktails;
  const n = cs.length;
  const c = cs[active];

  const go = useCallback((next: number, dirHint?: 1 | -1) => {
    const from = idx.current;
    next = ((next % n) + n) % n;
    if (busy.current || next === from) return;
    const dir: 1 | -1 = dirHint ?? (next > from ? 1 : -1);
    idx.current = next; busy.current = true; setActive(next);
    sw.current = { from, to: next, t: 0, dir };
    gsap.to(sw.current, { t: 1, duration: 1.3, ease: "none", onComplete: () => { busy.current = false; } });
    const w = worlds.current[next], wOld = worlds.current[from];
    if (w && wOld) {
      gsap.set(wOld, { zIndex: 0 });
      gsap.set(w, { zIndex: 1, clipPath: dir > 0 ? CLIP_OFF_RIGHT : CLIP_OFF_LEFT });
      gsap.to(w, { clipPath: CLIP_FULL, duration: 0.95, ease: "power3.inOut" });
    }
    if (ticker.current) gsap.to(ticker.current, { xPercent: -next * 100, duration: 1.05, ease: "power3.inOut" });
    const gNew = glasses.current[next], gOld = glasses.current[from];
    if (gOld) gsap.to(gOld, { x: `${-dir * 60}vw`, rotation: -dir * 14, opacity: 0, filter: "blur(8px)", duration: 0.75, ease: "power3.in", overwrite: true });
    if (gNew) gsap.fromTo(gNew, { x: `${dir * 60}vw`, rotation: dir * 18, opacity: 0, filter: "blur(10px)" }, { x: 0, rotation: 0, opacity: 1, filter: "blur(0px)", duration: 1.15, ease: "expo.out", delay: 0.2, overwrite: true });
  }, [n]);

  const user = (fn: () => void) => { touched.current = true; fn(); };

  // advances on its own while in view, until the visitor takes over
  useEffect(() => {
    const el = section.current;
    if (!el || reduced) return;
    let timer: number | undefined, visible = false;
    const stop = () => { if (timer) window.clearInterval(timer); timer = undefined; };
    const start = () => { stop(); if (visible && !touched.current) timer = window.setInterval(() => { if (touched.current) return stop(); go(idx.current + 1, 1); }, 5200); };
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting && e.intersectionRatio > 0.5; if (visible) start(); else stop(); }, { threshold: [0, 0.5, 1] });
    io.observe(el);
    return () => { stop(); io.disconnect(); };
  }, [go, reduced]);

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") { e.preventDefault(); user(() => go(idx.current + 1, 1)); }
    if (e.key === "ArrowLeft") { e.preventDefault(); user(() => go(idx.current - 1, -1)); }
  };
  const onDown = (e: React.PointerEvent) => { pointer.current = { x: e.clientX, y: e.clientY }; };
  const onUp = (e: React.PointerEvent) => {
    const p = pointer.current; pointer.current = null; if (!p) return;
    const dx = e.clientX - p.x, dy = e.clientY - p.y;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) user(() => go(idx.current + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1));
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

  return (
    <section ref={section} id="schaustueck" data-tone="ink" aria-label="Schaustück" className="chapter grain vignette flex min-h-screen flex-col overflow-hidden touch-pan-y"
      style={{ background: cs[0].bg, color: c.text }} onKeyDown={onKey} onPointerDown={onDown} onPointerUp={onUp}>
      {/* the worlds: one per cocktail, the active one on top, the next one wipes in from the side */}
      {cs.map((k, i) => {
        const w = WORLDS[k.id];
        return (
          <div key={k.id} ref={(el) => { worlds.current[i] = el; }} className="world absolute inset-0" aria-hidden="true"
            style={{ zIndex: i === 0 ? 1 : 0, clipPath: i === 0 ? CLIP_FULL : CLIP_OFF_RIGHT, background: `radial-gradient(120% 90% at 72% 8%, ${w.glow} 0%, transparent 62%), linear-gradient(160deg, ${k.bg} 0%, ${w.shade} 100%)` }}>
            <span className="blob b1" style={{ "--c": w.blobs[0] } as React.CSSProperties} />
            <span className="blob b2" style={{ "--c": w.blobs[1] } as React.CSSProperties} />
            <span className="blob b3" style={{ "--c": w.blobs[2] } as React.CSSProperties} />
            <span className="shaft" />
          </div>
        );
      })}

      {webgl && (
        <View className="absolute inset-0">
          <Suspense fallback={null}><BarScene sw={sw} cs={cs} /></Suspense>
        </View>
      )}

      <div className="relative z-[4] px-gutter pt-[calc(var(--nav-h)+1vh)] md:pt-[calc(var(--nav-h)+2vh)]"><Head accent={c.accent} /></div>

      <div className="relative flex-1">
        {/* the name runs sideways to the next cocktail; objects fly in front of it */}
        <div className="pointer-events-none absolute inset-x-0 top-[4%] z-[1] overflow-hidden md:top-[6%]" aria-hidden="true">
          <div className="ticker-idle">
            <div ref={ticker} className="flex whitespace-nowrap will-change-transform">
              {cs.map((k) => (
                <div key={k.id} className="display-i w-full shrink-0 text-center text-[clamp(4.5rem,15vw,15rem)] leading-[0.85]" style={{ color: k.accent }}>{k.name}</div>
              ))}
            </div>
          </div>
        </div>
        {/* the glasses: the old one leaves, the new one swings in */}
        {cs.map((k, i) => (
          <div key={k.id} className="pointer-events-none absolute inset-x-0 bottom-[2%] z-[2] flex justify-center">
            <img ref={(el) => { glasses.current[i] = el; }} src={k.src} alt={i === active ? `Cocktail ${k.name}, KI-generiert` : ""} aria-hidden={i !== active}
              className="h-[40vh] w-auto max-w-none object-contain drop-shadow-[0_40px_60px_rgba(0,0,0,.55)] will-change-transform md:h-[60vh]"
              style={i === 0 ? undefined : { opacity: 0, transform: "translateX(60vw)" }} loading={i === 0 ? "eager" : "lazy"} />
          </div>
        ))}
        <h3 className="sr-only" aria-live="polite">{c.name}</h3>
      </div>

      <div className="relative z-[4] mb-[4vh] flex flex-wrap items-end justify-between gap-6 px-gutter">
        <div className="flex flex-wrap items-center gap-5">
          <div className="flex gap-2" aria-label="Cocktail wechseln">
            <button type="button" onClick={() => user(() => go(idx.current - 1, -1))} aria-label="Vorheriger Cocktail" className="bar-arrow" style={{ borderColor: c.accent, color: c.accent }}>←</button>
            <button type="button" onClick={() => user(() => go(idx.current + 1, 1))} aria-label="Nächster Cocktail" className="bar-arrow" style={{ borderColor: c.accent, color: c.accent }}>→</button>
          </div>
          <p className="label sm:hidden" style={{ color: c.accent }}>{String(active + 1).padStart(2, "0")} · {c.name}</p>
          <ol className="hidden flex-wrap gap-5 sm:flex" role="tablist" aria-label="Cocktail wählen">
            {cs.map((k, i) => (
              <li key={k.id}>
                <button type="button" role="tab" onClick={() => user(() => go(i))} aria-selected={i === active} className="label pb-2 whitespace-nowrap"
                  style={{ color: i === active ? k.accent : "rgba(252,246,236,.6)", borderBottom: `1px solid ${i === active ? k.accent : "transparent"}` }}>
                  {String(i + 1).padStart(2, "0")} {k.name}
                </button>
              </li>
            ))}
          </ol>
        </div>
        <a href="#leistungen" className="arrow-link" style={{ color: "#FCF6EC", borderColor: c.accent }}>{de.showcase.cta}</a>
      </div>
      <p className="vert label hidden md:block" style={{ color: "rgba(252,246,236,.5)" }}>{de.showcase.chapter}</p>
    </section>
  );
}

function Head({ accent = "#FF5C9E" }: { accent?: string }) {
  return (
    <div className="grid gap-3 md:grid-cols-12 md:items-end">
      <div className="md:col-span-7">
        <p className="label" style={{ color: accent }}>{de.showcase.label}</p>
        <h2 className="display mt-3 text-d4">{de.showcase.headline}</h2>
      </div>
      <p className="hidden text-[0.95rem] md:col-span-5 md:block" style={{ color: "rgba(252,246,236,.7)" }}>{de.showcase.note}</p>
    </div>
  );
}
