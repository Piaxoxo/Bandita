"use client";
import { Center, Text3D } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { scroll } from "@/lib/scroll-store";
import { useTier } from "@/lib/tier";
import { useViewSize } from "@/lib/view";

/*
  Signature moment 2 (asset A-11 + A-12): the visitor's brand name in Bodoni,
  extruded, behind a wall of pink glass that bends the light where the pointer is.
*/
export default function NameGlass({ name }: { name: string }) {
  const viewport = useViewSize();
  const { tier } = useTier();
  const wall = useRef<THREE.Mesh>(null);
  const light = useRef<THREE.PointLight>(null);
  const text = name.trim() || "Deine Marke";
  const size = Math.min(viewport.width / Math.max(6, text.length * 0.62), viewport.height * 0.32);
  const glass = useMemo(() => {
    const m = new THREE.MeshPhysicalMaterial({ color: "#ffd6e3", roughness: 0.04, clearcoat: 1, clearcoatRoughness: 0.04, envMapIntensity: 1.4, transparent: true, opacity: tier === "A" ? 1 : 0.18 });
    if (tier === "A") { m.transmission = 0.97; m.thickness = 0.8; m.ior = 1.45; m.attenuationColor = new THREE.Color("#ff8ab3"); m.attenuationDistance = 6; }
    return m;
  }, [tier]);
  const wallGeo = useMemo(() => {
    const g = new THREE.PlaneGeometry(viewport.width * 1.2, viewport.height * 1.2, 48, 48);
    const p = g.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin(p.getX(i) * 0.9) * 0.08 + Math.cos(p.getY(i) * 1.3) * 0.06);
    g.computeVertexNormals();
    return g;
  }, [viewport.width, viewport.height]);
  useFrame(({ clock }) => {
    if (light.current) {
      light.current.position.x = scroll.pointerX * viewport.width * 0.5;
      light.current.position.y = -scroll.pointerY * viewport.height * 0.5;
    }
    if (wall.current) wall.current.rotation.z = Math.sin(clock.elapsedTime * 0.2) * 0.01;
  });
  return (
    <>
      <Center position={[0, 0, -1.2]}>
        <Text3D font="/fonts/bodoni-500.typeface.json" size={size} height={size * 0.12} curveSegments={8} bevelEnabled bevelSize={size * 0.008} bevelThickness={size * 0.01} letterSpacing={-0.02}>
          {text}
          <meshPhysicalMaterial color="#FB003F" roughness={0.2} clearcoat={1} clearcoatRoughness={0.08} envMapIntensity={1.2} />
        </Text3D>
      </Center>
      <mesh ref={wall} geometry={wallGeo} material={glass} position={[0, 0, 0.6]} />
      <pointLight ref={light} color="#FF5C9E" intensity={120} distance={30} decay={2} position={[0, 0, 3]} />
    </>
  );
}
