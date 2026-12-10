"use client";
import { Suspense, useLayoutEffect, useMemo, useRef, useState } from "react";
import { PerspectiveCamera, View, useGLTF } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { de } from "@/content/de";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { scroll } from "@/lib/scroll-store";
import { useTier } from "@/lib/tier";
import { useViewSize } from "@/lib/view";
import Chapter from "@/components/ui/Chapter";
import SilkBand from "@/components/scene/SilkBand";
import { LightLights } from "@/components/scene/Lights";

/*
  Chapter 02, Am Set / Leistungen. Pinned for four screens. The silk band runs
  through the chapter and changes colour with the service; the text crossfades;
  the photographs are the agency's own, in black and white. For Film & Bild the
  camera rig (Tripo) turns toward the visitor.
*/

function Kamera({ activeRef }: { activeRef: React.MutableRefObject<number> }) {
  const { scene } = useGLTF("/models/kinokamera.glb", "/draco/");
  const viewport = useViewSize();
  const g = useRef<THREE.Group>(null);
  const model = useMemo(() => {
    const o = scene.clone(true);
    const box = new THREE.Box3().setFromObject(o); const s = box.getSize(new THREE.Vector3()); const c = box.getCenter(new THREE.Vector3());
    o.position.sub(c); o.scale.setScalar(1 / Math.max(s.x, s.y, s.z));
    return o;
  }, [scene]);
  useFrame(({ clock }, dt) => {
    if (!g.current) return;
    const on = activeRef.current === 2;
    const k = 1 - Math.pow(0.002, dt);
    const portrait = viewport.aspect < 1; // phones: smaller, lower right, under the text column
    const target = on ? viewport.height * (portrait ? 0.2 : 0.42) : 0.001;
    g.current.scale.setScalar(g.current.scale.x + (target - g.current.scale.x) * k);
    g.current.rotation.y += ((on ? -0.6 + scroll.pointerX * 0.5 : 1.2) - g.current.rotation.y) * k;
    g.current.rotation.x += ((scroll.pointerY * 0.15) - g.current.rotation.x) * k;
    g.current.position.set(viewport.width * (portrait ? 0.22 : 0.24), (portrait ? -viewport.height * 0.2 : 0) + Math.sin(clock.elapsedTime * 0.8) * 0.4, 2);
  });
  return <group ref={g}><primitive object={model} /></group>;
}

function ServicesScene({ colors, activeRef }: { colors: string[]; activeRef: React.MutableRefObject<number> }) {
  return (
    <>
      <PerspectiveCamera makeDefault fov={28} position={[0, 0, 78]} near={1} far={400} />
      <LightLights />
      <SilkBand colors={colors} progressKey="services" />
      <Kamera activeRef={activeRef} />
    </>
  );
}

export default function Services() {
  const section = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const activeRef = useRef(0);
  const { tier, ready, reduced } = useTier();
  const webgl = ready && tier !== "C";
  const items = de.services.items;
  const colors = items.map((i) => i.color);

  useLayoutEffect(() => {
    if (!section.current || reduced) return;
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section.current, start: "top top", end: "bottom bottom", scrub: true,
        onUpdate: (st) => {
          scroll.services = st.progress;
          const i = Math.min(items.length - 1, Math.floor(st.progress * items.length));
          if (i !== activeRef.current) { activeRef.current = i; setActive(i); }
        },
      });
    }, section);
    return () => ctx.revert();
  }, [items.length, reduced]);

  const jump = (i: number) => {
    if (!section.current) return;
    const top = section.current.offsetTop + (section.current.offsetHeight - window.innerHeight) * ((i + 0.5) / items.length);
    window.scrollTo({ top, behavior: reduced ? "auto" : "smooth" });
  };

  if (reduced) {
    // No pinning, no crossfade: the four services as four readable blocks.
    return (
      <Chapter id="leistungen" tone="creme" label="Leistungen" className="px-gutter py-[12vh]">
        <Header />
        <ol className="mt-16 grid gap-16 md:grid-cols-2">
          {items.map((it, i) => <li key={it.id}><ServiceText it={it} i={i} /></li>)}
        </ol>
      </Chapter>
    );
  }

  return (
    <Chapter ref={section} id="leistungen" tone="creme" label="Leistungen" className="h-[460vh]">
      {/* z-[2]: the text sits above the one fixed canvas, the band runs behind the words and the photograph */}
      <div className="sticky top-0 z-[2] h-screen overflow-hidden">
        {webgl ? (
          <View className="absolute inset-0 z-[1]">
            <Suspense fallback={null}><ServicesScene colors={colors} activeRef={activeRef} /></Suspense>
          </View>
        ) : (
          <svg className="silk-svg absolute inset-0 z-[1] h-full w-full" viewBox="0 0 1600 900" preserveAspectRatio="none" aria-hidden="true">
            <path d="M-50 640 C 300 520, 520 760, 820 600 S 1300 380, 1700 520" fill="none" stroke={items[active].color} strokeWidth="46" strokeLinecap="round" style={{ transition: "stroke 0.6s" }} />
            <path d="M-50 640 C 300 520, 520 760, 820 600 S 1300 380, 1700 520" fill="none" stroke="#fff" strokeWidth="7" opacity=".35" />
          </svg>
        )}
        <div className="relative z-[2] flex h-full flex-col px-gutter pt-[calc(var(--nav-h)+1vh)]">
          <Header compact />
          <div className="relative mt-4 min-h-0 flex-1 md:mt-5">
            {items.map((it, i) => (
              <div key={it.id} aria-hidden={i !== active} className="absolute inset-0 grid gap-8 md:grid-cols-12" style={{ opacity: i === active ? 1 : 0, transform: `translateY(${i === active ? 0 : i < active ? -24 : 24}px)`, transition: "opacity 0.7s var(--ease-editorial), transform 0.9s var(--ease-editorial)", pointerEvents: i === active ? "auto" : "none" }}>
                <div className="min-h-0 overflow-hidden md:col-span-6 lg:col-span-5"><ServiceText it={it} i={i} compact /></div>
                <figure className="photo-bw hidden md:col-span-4 md:col-start-9 md:flex md:flex-col md:items-end">
                  <div className="relative aspect-[4/5] h-[min(46vh,100%)] max-w-full overflow-hidden">
                    <img src={it.photo.src} alt={it.photo.alt} width={it.photo.w} height={it.photo.h} className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
                    <span aria-hidden="true" className="absolute left-[58%] top-[62%] h-[9%] w-[9%] rounded-full bg-pink shadow-[0_0_40px_rgba(251,0,63,.6)]" />
                  </div>
                  <figcaption className="label mt-3 text-right">{it.photo.alt} · Schwarzweiß, ein Objekt in Pink</figcaption>
                </figure>
              </div>
            ))}
          </div>
          <ol className="mb-[4vh] flex flex-wrap gap-x-6 gap-y-2" aria-label="Leistung wählen">
            {items.map((it, i) => (
              <li key={it.id}>
                <button type="button" onClick={() => jump(i)} aria-current={i === active ? "true" : undefined} className="label whitespace-nowrap pb-2 transition-colors" style={{ color: i === active ? it.color : undefined, borderBottom: i === active ? `1px solid ${it.color}` : "1px solid transparent" }}>0{i + 1} {it.name}</button>
              </li>
            ))}
          </ol>
        </div>
        <p className="vert label hidden md:block">{de.services.chapter}</p>
      </div>
    </Chapter>
  );
}

function Header({ compact = false }: { compact?: boolean }) {
  if (compact) {
    // Pinned variant: one line of headline, the sentence beside it.
    return (
      <div className="grid gap-2 md:grid-cols-12 md:items-end">
        <h2 className="display whitespace-nowrap text-[clamp(1.6rem,4.2vw,4.5rem)] leading-[0.95] tracking-[-0.02em] md:col-span-8">{de.services.headline[0]} <em className="display-i text-pink">{de.services.headline[1]}</em></h2>
        <p className="editorial hidden text-line md:col-span-4 md:block" style={{ color: "var(--fg-muted)" }}>{de.services.line}</p>
      </div>
    );
  }
  return (
    <div className="grid gap-4 md:grid-cols-12 md:items-end">
      <h2 className="display text-d2 md:col-span-7">{de.services.headline[0]} <em className="display-i text-pink">{de.services.headline[1]}</em></h2>
      <p className="editorial text-line md:col-span-5">{de.services.line}</p>
    </div>
  );
}

function ServiceText({ it, i, compact = false }: { it: (typeof de.services.items)[number]; i: number; compact?: boolean }) {
  return (
    <div>
      <p className="label" style={{ color: it.color }}>0{i + 1} · {it.name}</p>
      <h3 className={`display mt-3 ${compact ? "text-[clamp(1.7rem,3.8vw,4.2rem)] leading-[0.95] tracking-[-0.02em]" : "text-d4"}`}>{it.graefin}</h3>
      <p className="editorial mt-3 text-line" style={{ color: "var(--fg-muted)" }}>{it.rockerin}</p>
      <p className="mt-5 max-w-[52ch] text-body">{it.text}</p>
      <ul className={`mt-5 max-w-[52ch] space-y-1.5 border-t pt-4 text-[0.95rem] ${compact ? "hidden [@media(min-height:880px)]:block" : ""}`} style={{ borderColor: "var(--rule)" }}>
        {it.gets.map((g) => <li key={g} className="flex gap-3"><span aria-hidden="true" style={{ color: it.color }}>→</span><span>{g}</span></li>)}
      </ul>
      <p className="mt-5 text-[0.95rem]" style={{ color: "var(--fg-muted)" }}>{it.price}</p>
      <p className="mt-4"><a href="#drei-fragen" className="arrow-link">{it.cta}</a></p>
    </div>
  );
}

useGLTF.preload("/models/kinokamera.glb", "/draco/");
