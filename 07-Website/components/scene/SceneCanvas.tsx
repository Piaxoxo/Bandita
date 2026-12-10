"use client";
import { Canvas } from "@react-three/fiber";
import { View, Preload } from "@react-three/drei";
import { useTier } from "@/lib/tier";
import { useEffect } from "react";
import { trackPointer } from "@/lib/scroll-store";
import * as THREE from "three";

/*
  One WebGL context for the whole page. The canvas is fixed and ignores the
  pointer; each chapter places a <View> where its 3D belongs, and drei renders
  that scene into the matching rectangle. The page stays a normal page: text is
  text, links are links, scrolling is scrolling.
*/
export default function SceneCanvas({ eventSource }: { eventSource: React.MutableRefObject<HTMLElement | null> }) {
  const { tier, ready } = useTier();
  useEffect(() => trackPointer(), []);
  if (!ready || tier === "C") return null;
  return (
    <Canvas
      className="scene-canvas"
      eventSource={eventSource as React.MutableRefObject<HTMLElement>}
      eventPrefix="client"
      dpr={tier === "A" ? [1, 2] : [1, 1.5]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance", toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.05 }}
      style={{ position: "fixed" }}
    >
      <View.Port />
      <Preload all />
    </Canvas>
  );
}
