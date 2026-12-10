"use client";
import { createContext, useContext, useEffect, useState } from "react";

/*
  Device tiers (Phase 6 asset list):
  A  desktop with a capable GPU: full 3D, glass with transmission.
  B  laptops and newer phones: 3D without transmission, fewer particles.
  C  reduced motion, data saver, weak or old devices, no WebGL: no canvas at all,
     static fallbacks, everything still readable and reachable.
*/
export type Tier = "A" | "B" | "C";

type TierState = { tier: Tier; reduced: boolean; ready: boolean; setReduced: (v: boolean) => void };
const Ctx = createContext<TierState>({ tier: "B", reduced: false, ready: false, setReduced: () => {} });

function detect(): { tier: Tier; reduced: boolean } {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
  const saveData = !!nav.connection?.saveData;
  const mem = nav.deviceMemory ?? 8;
  const small = window.innerWidth < 768;
  let webgl = false;
  try {
    const c = document.createElement("canvas");
    webgl = !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    webgl = false;
  }
  if (reduced || saveData || !webgl) return { tier: "C", reduced: reduced || saveData };
  if (small && mem < 4) return { tier: "C", reduced: false };
  if (small || mem < 8) return { tier: "B", reduced: false };
  return { tier: "A", reduced: false };
}

export function TierProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<{ tier: Tier; reduced: boolean; ready: boolean }>({ tier: "B", reduced: false, ready: false });
  const [override, setOverride] = useState<boolean | null>(null);
  useEffect(() => {
    const d = detect();
    setState({ ...d, ready: true });
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => setState({ ...detect(), ready: true });
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  const reduced = override ?? state.reduced;
  const tier: Tier = reduced ? "C" : state.tier;
  return <Ctx.Provider value={{ tier, reduced, ready: state.ready, setReduced: setOverride }}>{children}</Ctx.Provider>;
}

export const useTier = () => useContext(Ctx);
