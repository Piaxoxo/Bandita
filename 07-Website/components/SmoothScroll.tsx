"use client";
import { useEffect } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useTier } from "@/lib/tier";

/*
  Inertia scrolling (Lenis) on top of native scroll. ScrollTrigger keeps
  reading the window, Lenis only smooths the wheel and touch input, so the
  pinned chapters and the 3D scenes move without steps. Off for reduced motion
  and for tier C (native scroll stays). In-page anchors go through Lenis so the
  nav and the arrow links glide instead of jumping.
*/
export default function SmoothScroll() {
  const { ready, reduced, tier } = useTier();
  useEffect(() => {
    if (!ready || reduced || tier === "C") return;
    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.3,
    });
    const onScroll = () => ScrollTrigger.update();
    lenis.on("scroll", onScroll);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    document.documentElement.classList.add("lenis");

    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest?.('a[href^="#"]') as HTMLAnchorElement | null;
      if (!a) return;
      const id = decodeURIComponent(a.getAttribute("href")!.slice(1));
      const el = id ? document.getElementById(id) : null;
      if (!el) return;
      e.preventDefault();
      lenis.scrollTo(el, { offset: 0, duration: 1.4 });
      window.history.pushState(null, "", `#${id}`);
    };
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("click", onClick);
      gsap.ticker.remove(tick);
      lenis.destroy();
      document.documentElement.classList.remove("lenis");
    };
  }, [ready, reduced, tier]);
  return null;
}
