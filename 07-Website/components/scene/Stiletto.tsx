"use client";
import { useMemo } from "react";
import * as THREE from "three";
import { buildStilettoGeometry, SHOE } from "./stiletto-geometry";
import { useTier } from "@/lib/tier";

/* M-01 pink glass, M-03 pink lacquer. Transmission only on tier A (it needs a render target). */
export function useGlassMaterial(color = "#ff6fa3") {
  const { tier } = useTier();
  return useMemo(() => {
    const m = new THREE.MeshPhysicalMaterial({
      color, roughness: 0.08, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.05,
      emissive: new THREE.Color("#ff2d6a"), emissiveIntensity: 0.08, envMapIntensity: 2.0, side: THREE.DoubleSide,
    });
    if (tier === "A") {
      m.transmission = 0.88; m.thickness = 2.2; m.ior = 1.5;
      m.attenuationColor = new THREE.Color("#fb003f"); m.attenuationDistance = 5;
    } else {
      m.transparent = true; m.opacity = 0.82;
    }
    return m;
  }, [tier, color]);
}
export function useLacquerMaterial() {
  return useMemo(() => new THREE.MeshPhysicalMaterial({ color: "#FB003F", roughness: 0.18, clearcoat: 1, clearcoatRoughness: 0.08, envMapIntensity: 1.2 }), []);
}

export default function Stiletto({ scale = 1 }: { scale?: number }) {
  const parts = useMemo(() => buildStilettoGeometry(), []);
  const glass = useGlassMaterial();
  const lacquer = useLacquerMaterial();
  return (
    <group scale={scale} position={[-SHOE.L * scale * 0.5, 0, 0]}>
      {parts.glass.map((g, i) => <mesh key={`g${i}`} geometry={g} material={glass} />)}
      {parts.lacquer.map((g, i) => <mesh key={`l${i}`} geometry={g} material={lacquer} />)}
      <mesh geometry={parts.heel.geo} material={glass} position={parts.heel.position} />
      <mesh geometry={parts.tip.geo} material={lacquer} position={parts.tip.position} />
    </group>
  );
}
