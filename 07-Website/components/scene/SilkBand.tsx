"use client";
import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { scroll } from "@/lib/scroll-store";
import { useViewSize } from "@/lib/view";

/*
  The silk band (asset A-04): a wide ribbon on a Catmull-Rom curve, breathing
  with noise, sliding with scroll, changing colour per service. Procedural.
*/
export default function SilkBand({ colors, progressKey = "services" }: { colors: string[]; progressKey?: keyof typeof scroll }) {
  const viewport = useViewSize();
  const mesh = useRef<THREE.Mesh>(null);
  const W = viewport.width, H = viewport.height;
  const segments = 220;
  const geometry = useMemo(() => new THREE.PlaneGeometry(1, 1, segments, 1), []);
  const material = useMemo(() => new THREE.MeshPhysicalMaterial({
    color: "#FB003F", emissive: "#FB003F", emissiveIntensity: 1, roughness: 0.45, metalness: 0, sheen: 1, sheenColor: new THREE.Color("#FFB3C8"), sheenRoughness: 0.4,
    clearcoat: 0.15, side: THREE.DoubleSide, envMapIntensity: 0.9,
  }), []);
  const palette = useMemo(() => colors.map((c) => new THREE.Color(c)), [colors]);
  const tmp = useMemo(() => ({ c: new THREE.Color(), p: new THREE.Vector3(), n: new THREE.Vector3(), t: new THREE.Vector3() }), []);

  useFrame(({ clock }) => {
    if (!mesh.current) return;
    const time = clock.elapsedTime;
    const p = scroll[progressKey] as number;
    // colour: lerp between the service colours
    const f = p * (palette.length - 1); const i = Math.min(palette.length - 2, Math.floor(f)); const k = f - i;
    tmp.c.copy(palette[i]).lerp(palette[i + 1], k);
    material.color.copy(tmp.c);
    material.emissive.copy(tmp.c).multiplyScalar(0.28); // never black, whatever the light does
    // curve: S-curve across the view, shifting with scroll, breathing with time
    const pos = geometry.attributes.position as THREE.BufferAttribute;
    const width = H * 0.09;
    for (let s = 0; s <= segments; s++) {
      const u = s / segments;
      const x = (u - 0.5) * W * 1.4;
      const phase = u * Math.PI * 2.2 - p * 3.0 + time * 0.25;
      const y = Math.sin(phase) * H * 0.16 + Math.sin(u * 9 + time * 0.6) * H * 0.012 - H * 0.08;
      const z = Math.cos(phase * 0.8) * 1.5;
      // tangent for a ribbon that twists
      const tw = Math.cos(phase) * 0.9;
      const nx = -Math.sin(tw) * 0.2, ny = Math.cos(tw), nz = Math.sin(tw) * 0.9;
      for (let v = 0; v <= 1; v++) {
        const idx = v * (segments + 1) + s;
        const d = (v - 0.5) * width;
        pos.setXYZ(idx, x + nx * d, y + ny * d, z + nz * d);
      }
    }
    pos.needsUpdate = true;
    geometry.computeVertexNormals();
  });
  return <mesh ref={mesh} geometry={geometry} material={material} />;
}
