"use client";
import { Environment, Lightformer } from "@react-three/drei";

/* L-01: dark chapters. Warm key from top right, rosé fill from the left, a candle in coral from below. */
export function DarkLights({ candle = true }: { candle?: boolean }) {
  return (
    <>
      <directionalLight color="#fff1e6" intensity={2.4} position={[30, 60, 50]} />
      <directionalLight color="#FF5C9E" intensity={1.4} position={[-50, 10, 40]} />
      {candle && <pointLight color="#FF8A5B" intensity={600} distance={120} decay={2} position={[20, -20, 30]} />}
      <Environment resolution={128} frames={1}>
        <Lightformer form="rect" intensity={3} color="#fff1e6" position={[8, 6, 4]} scale={[6, 4, 1]} />
        <Lightformer form="rect" intensity={1.6} color="#FF5C9E" position={[-8, 1, 3]} rotation={[0, Math.PI / 2, 0]} scale={[1, 6, 1]} />
        <Lightformer form="circle" intensity={2} color="#FF8A5B" position={[2, -6, 4]} scale={2} />
      </Environment>
    </>
  );
}

/* L-02: light chapters. Soft, no candle, environment dimmed. */
export function LightLights() {
  return (
    <>
      <hemisphereLight color="#fff6ea" groundColor="#ffc2d4" intensity={1.2} />
      <directionalLight color="#fff6ea" intensity={2.4} position={[-30, 50, 40]} />
      <directionalLight color="#FF5C9E" intensity={0.9} position={[40, -10, 30]} />
      <directionalLight color="#fff6ea" intensity={1.0} position={[0, -20, -40]} />
      <Environment resolution={128} frames={1}>
        <Lightformer form="rect" intensity={2} color="#fff6ea" position={[-6, 6, 4]} scale={[6, 4, 1]} />
        <Lightformer form="rect" intensity={0.8} color="#FFB3C8" position={[8, 0, 3]} rotation={[0, -Math.PI / 2, 0]} scale={[1, 6, 1]} />
      </Environment>
    </>
  );
}
