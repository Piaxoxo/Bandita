"use client";
import { Suspense, useEffect, useLayoutEffect, useRef } from "react";
import { PerspectiveCamera, View } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { de } from "@/content/de";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { scroll, titleLayout } from "@/lib/scroll-store";
import { useTier } from "@/lib/tier";
import { useViewSize } from "@/lib/view";
import Chapter from "@/components/ui/Chapter";
import Stiletto from "@/components/scene/Stiletto";
import Medallion from "@/components/scene/Medallion";
import { DarkLights } from "@/components/scene/Lights";
import { SHOE } from "@/components/scene/stiletto-geometry";

/*
  Chapter 01, Titel. The headline is real text. The stiletto (one WebGL object)
  walks across it on scroll and kicks the letters of "Brav" away; the letters
  are DOM spans animated by GSAP on the same scroll progress, so the 3D and the
  typography share one timeline. The medallion hangs at the right and tilts
  toward the pointer.
*/

function TitleScene({ mobile }: { mobile: boolean }) {
  const root = useRef<THREE.Group>(null);
  const med = useRef<THREE.Group>(null);
  const viewport = useViewSize();
  useFrame(() => {
    const p = scroll.title;
    const W = viewport.width, H = viewport.height;
    const S = (mobile ? H * 0.26 : H * 0.4) / SHOE.L;
    const xStart = W * 0.62, xEnd = -W * 0.62;
    const x = xStart + (xEnd - xStart) * p;
    const stride = Math.sin(p * Math.PI * 3);
    const lift = Math.max(0, stride) * H * 0.1;
    const groundY = (0.5 - titleLayout.groundY) * H;
    if (root.current) {
      root.current.position.set(x, groundY + lift, 3);
      root.current.rotation.set(0, -0.25, -0.1 + Math.max(0, stride) * 0.35);
      root.current.scale.setScalar(S);
    }
    if (med.current) {
      const k = 1 - THREE.MathUtils.smoothstep(p, 0.55, 1) * 0.55;
      med.current.scale.setScalar(k);
      med.current.position.set(mobile ? W * 0.24 : W * 0.36, (mobile ? H * 0.12 : -H * 0.08) + (1 - k) * H * 0.3, -2);
    }
  });
  return (
    <>
      <PerspectiveCamera makeDefault fov={28} position={[0, 0, 78]} near={1} far={400} />
      <DarkLights />
      <group ref={root}><Stiletto scale={1} /></group>
      <group ref={med}><Medallion variant="glass" size={mobile ? viewport.height * 0.26 : viewport.height * 0.34} /></group>
    </>
  );
}

export default function Title() {
  const section = useRef<HTMLElement>(null);
  const line1 = useRef<HTMLSpanElement>(null);
  const letters = useRef<(HTMLSpanElement | null)[]>([]);
  const { tier, ready } = useTier();
  const webgl = ready && tier !== "C";

  useLayoutEffect(() => {
    if (!section.current) return;
    const ctx = gsap.context(() => {
      // measure the headline for the 3D scene (where is the ground, where are the letters)
      const measure = () => {
        const r = line1.current?.getBoundingClientRect(); if (!r) return;
        titleLayout.groundY = (r.bottom - r.height * 0.1) / window.innerHeight;
        titleLayout.lineHeight = r.height / window.innerHeight;
        titleLayout.letters = letters.current.filter(Boolean).map((el) => { const b = el!.getBoundingClientRect(); return { cx: (b.left + b.width / 2) / window.innerWidth, w: b.width / window.innerWidth }; });
      };
      measure();
      const tl = gsap.timeline({ paused: true });
      tl.to({}, { duration: 1 }, 0);
      if (tier !== "C") {
        // each letter is kicked when the shoe passes it: shoe x runs from +0.62 to -0.62 of the view width (centre-relative)
        letters.current.forEach((el, i) => {
          if (!el) return;
          const l = titleLayout.letters[i]; if (!l) return;
          const at = Math.max(0.05, (0.62 - (l.cx - 0.5)) / 1.24 - 0.02);
          tl.to(el, { yPercent: -260, xPercent: -140 - i * 20, rotation: -120 - i * 25, opacity: 0, duration: 0.16, ease: "power2.in" }, at);
        });
      }
      ScrollTrigger.create({
        trigger: section.current, start: "top top", end: "bottom bottom", scrub: 0.4,
        onUpdate: (st) => { scroll.title = st.progress; tl.progress(st.progress); },
        onRefresh: measure,
      });
    }, section);
    return () => ctx.revert();
  }, [tier]);

  useEffect(() => { ScrollTrigger.refresh(); }, [webgl]);

  const [w1, w2, w3] = de.title.headline;
  return (
    <Chapter ref={section} id="titel" tone="ink" label="Titel" className="h-[320vh]">
      <div className="vignette sticky top-0 h-screen overflow-hidden">
        {webgl && (
          <View className="absolute inset-0 z-[1]">
            <Suspense fallback={null}><TitleScene mobile={typeof window !== "undefined" && window.innerWidth < 768} /></Suspense>
          </View>
        )}
        <div className="relative z-[3] flex h-full flex-col justify-end px-gutter pb-[8vh] pt-[var(--nav-h)] md:justify-center md:pb-0">
          <p className="label mb-6 md:mb-10">{de.title.chapter}</p>
          <h1 className="display text-d1" aria-label={de.title.headline.join(" ")}>
            <span ref={line1} className="block whitespace-nowrap" aria-hidden="true">
              {w1.split("").map((ch, i) => (
                <span key={i} ref={(el) => { letters.current[i] = el; }} className="inline-block will-change-transform">{ch}</span>
              ))}
              <span className="inline-block">&nbsp;{w2}</span>
            </span>
            <span className="display-i block text-pink" aria-hidden="true">{w3}</span>
          </h1>
          <div className="mt-8 grid gap-6 md:mt-12 md:grid-cols-12 md:items-end">
            <p className="editorial text-line md:col-span-6 lg:col-span-5">{de.title.line}</p>
            <div className="md:col-span-6 md:text-right"><a href="#drei-fragen" className="arrow-link">{de.title.cta}</a></div>
          </div>
        </div>
        <p className="vert label hidden md:block">{de.title.place}</p>
        {!webgl && ready && (
          <img src="/brand/illustration.webp" alt="" aria-hidden="true" className="pointer-events-none absolute right-[-4%] top-[14%] z-[2] w-[46vw] max-w-[420px] opacity-40 mix-blend-screen md:right-[4%] md:top-auto md:bottom-[18%] md:w-[26vw]" style={{ filter: "invert(1) hue-rotate(180deg) saturate(1.6)" }} />
        )}
      </div>
    </Chapter>
  );
}
