"use client";
import { useGLTF } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { scroll } from "@/lib/scroll-store";
import { useTier } from "@/lib/tier";

/*
  The Banditin as a relief (Tripo, from the brand illustration). Two versions:
  "glass" (A-03, second file) for the dark title, "porcelain" (A-02, first file)
  for light chapters. The back is never shown.
*/
const FILES = { glass: "/models/banditin-relief-2.glb", porcelain: "/models/banditin.glb" } as const;

export default function Medallion({ variant = "glass", size = 1, tilt = 0.2 }: { variant?: "glass" | "porcelain"; size?: number; tilt?: number }) {
  const { scene } = useGLTF(FILES[variant], "/draco/");
  const { tier } = useTier();
  const group = useRef<THREE.Group>(null);
  const model = useMemo(() => {
    const o = scene.clone(true);
    const box = new THREE.Box3().setFromObject(o);
    const s = box.getSize(new THREE.Vector3()); const c = box.getCenter(new THREE.Vector3());
    o.position.sub(c);
    const axis = ["x", "y", "z"][[s.x, s.y, s.z].indexOf(Math.min(s.x, s.y, s.z))];
    if (axis === "x") o.rotation.y = -Math.PI / 2;
    if (axis === "y") o.rotation.x = Math.PI / 2;
    const k = size / Math.max(s.x, s.y, s.z);
    o.scale.setScalar(k);
    o.traverse((m) => {
      if (!(m as THREE.Mesh).isMesh) return;
      const mesh = m as THREE.Mesh;
      const old = mesh.material as THREE.MeshStandardMaterial;
      const map = old.map ?? null, normalMap = old.normalMap ?? null;
      const mat = variant === "glass"
        ? new THREE.MeshPhysicalMaterial({ map, normalMap, normalScale: new THREE.Vector2(1.2, 1.2), color: "#ffe4ec", roughness: 0.08, clearcoat: 1, clearcoatRoughness: 0.06, emissive: new THREE.Color("#FB003F"), emissiveMap: map, emissiveIntensity: 0.3, envMapIntensity: 1.8, side: THREE.FrontSide })
        : new THREE.MeshPhysicalMaterial({ map, normalMap, color: "#fff4ea", roughness: 0.45, clearcoat: 0.8, clearcoatRoughness: 0.22, emissive: new THREE.Color("#FB003F"), emissiveMap: map, emissiveIntensity: 0.12, envMapIntensity: 0.7, side: THREE.FrontSide });
      if (variant === "glass") {
        if (tier === "A") { mat.transmission = 0.96; mat.thickness = 0.35; mat.ior = 1.45; mat.attenuationColor = new THREE.Color("#ff7aa8"); mat.attenuationDistance = 2.4; }
        else { mat.transparent = true; mat.opacity = 0.9; }
      }
      mesh.material = mat;
    });
    return o;
  }, [scene, size, variant, tier]);

  useFrame((_, dt) => {
    if (!group.current) return;
    const k = 1 - Math.pow(0.001, dt); // frame-rate independent easing
    group.current.rotation.y += ((-0.35 + scroll.pointerX * tilt) - group.current.rotation.y) * k;
    group.current.rotation.x += ((0.1 + scroll.pointerY * tilt * 0.6) - group.current.rotation.x) * k;
  });
  return <group ref={group}><primitive object={model} /></group>;
}

useGLTF.preload(FILES.glass, "/draco/");
