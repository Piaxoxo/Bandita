"use client";
import { useFrame, type ThreeEvent } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { useTier } from "@/lib/tier";
import { useViewSize } from "@/lib/view";

/*
  Five glass cards in an arc (asset A-05, Sculpture-Gallery principle): the
  middle one large and frontal, the others smaller and turned into depth. The
  index is React state in the chapter; the cards ease toward their targets here.
*/
export type CardItem = { image: string; nr: string };

function roundedRect(w: number, h: number, r: number) {
  const s = new THREE.Shape();
  s.moveTo(-w / 2 + r, -h / 2);
  s.lineTo(w / 2 - r, -h / 2); s.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + r);
  s.lineTo(w / 2, h / 2 - r); s.quadraticCurveTo(w / 2, h / 2, w / 2 - r, h / 2);
  s.lineTo(-w / 2 + r, h / 2); s.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - r);
  s.lineTo(-w / 2, -h / 2 + r); s.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + r, -h / 2);
  return s;
}

function Card({ item, slot, onPick, cardW, cardH, glass }: { item: CardItem; slot: number; onPick: () => void; cardW: number; cardH: number; glass: THREE.Material }) {
  const tex = useTexture(item.image);
  const g = useRef<THREE.Group>(null);
  const target = useMemo(() => new THREE.Vector3(), []);
  const hovered = useRef(false);
  useFrame((_, dt) => {
    if (!g.current) return;
    const k = 1 - Math.pow(0.0005, dt);
    const abs = Math.abs(slot);
    const x = Math.sign(slot) * (cardW * 0.78 * abs + cardW * 0.22 * Math.max(0, abs - 1));
    const z = -abs * cardW * 0.55 - (abs > 1 ? cardW * 0.3 : 0);
    const y = hovered.current && slot === 0 ? cardH * 0.03 : 0;
    target.set(x, y, z);
    g.current.position.lerp(target, k);
    const ry = -slot * 0.42;
    g.current.rotation.y += (ry - g.current.rotation.y) * k;
    const s = slot === 0 ? 1.25 : abs === 1 ? 0.92 : 0.78;
    g.current.scale.setScalar(g.current.scale.x + (s - g.current.scale.x) * k);
  });
  // cover-fit the image into the 4:5 card
  const imgAspect = (tex.image?.width ?? 4) / (tex.image?.height ?? 5);
  const cardAspect = cardW / cardH;
  const repeat = imgAspect > cardAspect ? [cardAspect / imgAspect, 1] : [1, imgAspect / cardAspect];
  tex.wrapS = tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.repeat.set(repeat[0], repeat[1]); tex.offset.set((1 - repeat[0]) / 2, (1 - repeat[1]) / 2);
  tex.colorSpace = THREE.SRGBColorSpace;
  const shape = useMemo(() => roundedRect(cardW * 1.06, cardH * 1.06, cardW * 0.06), [cardW, cardH]);
  return (
    <group ref={g}
      onClick={(e: ThreeEvent<MouseEvent>) => { e.stopPropagation(); onPick(); }}
      onPointerOver={() => { hovered.current = true; document.body.style.cursor = "pointer"; }}
      onPointerOut={() => { hovered.current = false; document.body.style.cursor = ""; }}>
      <mesh position={[0, 0, -0.02]}>
        <planeGeometry args={[cardW, cardH]} />
        <meshBasicMaterial map={tex} toneMapped={false} />
      </mesh>
      <mesh position={[0, 0, 0.12]} material={glass}>
        <extrudeGeometry args={[shape, { depth: 0.12, bevelEnabled: true, bevelSize: 0.04, bevelThickness: 0.04, bevelSegments: 2 }]} />
      </mesh>
    </group>
  );
}

export default function GlassCards({ items, index, onPick }: { items: CardItem[]; index: number; onPick: (i: number) => void }) {
  const viewport = useViewSize();
  const { tier } = useTier();
  const cardH = Math.min(viewport.height * 0.62, viewport.width * 0.5);
  const cardW = cardH * 0.8;
  const glass = useMemo(() => {
    const m = new THREE.MeshPhysicalMaterial({ color: "#ffd0dd", roughness: 0.05, clearcoat: 1, clearcoatRoughness: 0.08, envMapIntensity: 1.4, transparent: true, opacity: tier === "A" ? 1 : 0.22, side: THREE.FrontSide });
    if (tier === "A") { m.transmission = 0.95; m.thickness = 0.25; m.ior = 1.35; m.attenuationColor = new THREE.Color("#ffb3cc"); m.attenuationDistance = 10; }
    return m;
  }, [tier]);
  const n = items.length;
  return (
    <group position={[0, cardH * 0.02, 0]}>
      {items.map((item, i) => {
        let slot = i - index; // shortest way around the ring
        if (slot > n / 2) slot -= n; if (slot < -n / 2) slot += n;
        return <Card key={item.nr} item={item} slot={slot} onPick={() => onPick(i)} cardW={cardW} cardH={cardH} glass={glass} />;
      })}
    </group>
  );
}
