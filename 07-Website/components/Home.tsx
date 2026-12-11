"use client";
import { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import Nav from "@/components/Nav";
import Title from "@/components/chapters/Title";
import Intro from "@/components/chapters/Intro";
import Services from "@/components/chapters/Services";
import Showcase from "@/components/chapters/Showcase";
import Manifesto from "@/components/chapters/Manifesto";
import Evidence from "@/components/chapters/Evidence";
import House from "@/components/chapters/House";
import FirstDay from "@/components/chapters/FirstDay";
import Questions from "@/components/chapters/Questions";
import Contact from "@/components/chapters/Contact";
import SmoothScroll from "@/components/SmoothScroll";
import { ScrollTrigger } from "@/lib/gsap";

const SceneCanvas = dynamic(() => import("@/components/scene/SceneCanvas"), { ssr: false });

/*
  Homepage rhythm (Phase 4): 01 Titel (ink, glass) · Einleitung (creme) ·
  02 Am Set / Leistungen (creme, silk) · 03 Schaustück (colour per cocktail) ·
  04 Haltung (creme) · 05 Beweisstücke (ink, glass) · Das Haus (creme) ·
  06 Der erste Tag (creme) · 07 Drei Fragen (ink, name behind glass) · Kontakt (pink).
*/
export default function Home() {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const t = window.setTimeout(() => ScrollTrigger.refresh(), 300);
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);
    return () => { window.clearTimeout(t); window.removeEventListener("load", onLoad); };
  }, []);
  return (
    <div ref={root} className="relative">
      <SmoothScroll />
      <Nav />
      <main>
        <Title />
        <Intro />
        <Services />
        <Showcase />
        <Manifesto />
        <Evidence />
        <House />
        <FirstDay />
        <Questions />
        <Contact />
      </main>
      <SceneCanvas eventSource={root} />
    </div>
  );
}
