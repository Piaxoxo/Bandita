"use client";
import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { scroll } from "@/lib/scroll-store";
import { useTier } from "@/lib/tier";
import { useViewSize } from "@/lib/view";

/*
  The contact chapter opens with an explosion in pink (asset A-13): glass shards
  and silk scraps fly from the centre, then drift. Driven by the chapter's scroll
  progress; the pointer pushes particles away.
*/
export default function Explosion() {
  const viewport = useViewSize();
  const { tier } = useTier();
  const count = tier === "A" ? 9000 : 3500;
  const points = useRef<THREE.Points>(null);
  const { positions, dirs, speeds, sizes } = useMemo(() => {
    const positions = new Float32Array(count * 3), dirs = new Float32Array(count * 3), speeds = new Float32Array(count), sizes = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      const v = new THREE.Vector3().randomDirection();
      dirs.set([v.x, v.y * 0.75, v.z * 0.4], i * 3);
      speeds[i] = 0.4 + Math.random() ** 2 * 1.6;
      sizes[i] = 0.4 + Math.random() * 1.6;
    }
    return { positions, dirs, speeds, sizes };
  }, [count]);
  const sprite = useMemo(() => {
    const c = document.createElement("canvas"); c.width = c.height = 64;
    const g = c.getContext("2d")!;
    const grd = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    grd.addColorStop(0, "rgba(255,255,255,1)"); grd.addColorStop(0.3, "rgba(255,230,240,0.9)"); grd.addColorStop(1, "rgba(255,92,158,0)");
    g.fillStyle = grd; g.fillRect(0, 0, 64, 64);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
  }, []);
  const geo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    g.setAttribute("size", new THREE.BufferAttribute(sizes, 1));
    return g;
  }, [positions, sizes]);
  useFrame(({ clock }) => {
    const p = scroll.contact; // 0 before the chapter, 1 when fully in view
    const burst = THREE.MathUtils.smoothstep(p, 0.05, 0.6);
    const radius = Math.max(viewport.width, viewport.height) * 0.9;
    const t = clock.elapsedTime;
    const pos = geo.attributes.position as THREE.BufferAttribute;
    const px = scroll.pointerX * viewport.width * 0.5, py = -scroll.pointerY * viewport.height * 0.5;
    for (let i = 0; i < count; i++) {
      const r = radius * burst * speeds[i];
      let x = dirs[i * 3] * r + Math.sin(t * 0.5 + i) * 0.3;
      let y = dirs[i * 3 + 1] * r + Math.cos(t * 0.4 + i * 0.7) * 0.3 - (p > 0.6 ? (p - 0.6) * 12 : 0);
      const z = dirs[i * 3 + 2] * r;
      const dx = x - px, dy = y - py; const d2 = dx * dx + dy * dy; const rr = viewport.width * 0.12;
      if (d2 < rr * rr) { const d = Math.sqrt(d2) + 1e-3; const f = (rr - d) / rr; x += (dx / d) * f * 2.5; y += (dy / d) * f * 2.5; }
      pos.setXYZ(i, x, y, z);
    }
    pos.needsUpdate = true;
    if (points.current) (points.current.material as THREE.PointsMaterial).opacity = 0.25 + burst * 0.75;
  });
  return (
    <points ref={points} geometry={geo}>
      <pointsMaterial map={sprite} size={0.5} sizeAttenuation transparent depthWrite={false} blending={THREE.AdditiveBlending} color="#ffd6e3" opacity={0.3} />
    </points>
  );
}
