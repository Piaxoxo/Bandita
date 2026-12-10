/*
  Procedural stiletto pump (asset A-01, proof of concept from experiments/stiletto).
  Units: centimetres. Toe at x = 0, heel at x = L. The production model is
  planned in Blender (brief B-01); until then this is the shoe.
*/
import * as THREE from "three";

export const SHOE = { L: 24, heel: 10.5, ballX: 7.5, vampEnd: 12.5, counterStart: 16.5 };

const smooth = (t: number, a: number, b: number) => THREE.MathUtils.smoothstep(t, a, b);

export function halfWidth(x: number) {
  const { L } = SHOE;
  const t = x / L;
  const toe = Math.pow(smooth(t, 0, 0.42), 0.55) * 4.2;
  const waist = 1 - 0.28 * Math.exp(-Math.pow((t - 0.62) / 0.13, 2));
  const heelRound = t > 0.86 ? Math.sqrt(Math.max(0, 1 - Math.pow((t - 0.86) / 0.14, 2))) : 1;
  return Math.max(0.05, toe * waist * heelRound);
}

export function soleY(x: number) {
  const { L, heel, ballX } = SHOE;
  if (x <= ballX) return 0.15 * (1 - x / ballX) ** 2;
  const t = (x - ballX) / (L - ballX);
  return heel * Math.pow(smooth(t, 0, 1), 1.35);
}

function surface(fn: (u: number, v: number) => THREE.Vector3, nu: number, nv: number) {
  const geo = new THREE.BufferGeometry();
  const pos: number[] = [], uv: number[] = [], idx: number[] = [];
  for (let i = 0; i <= nu; i++)
    for (let j = 0; j <= nv; j++) {
      const p = fn(i / nu, j / nv);
      pos.push(p.x, p.y, p.z);
      uv.push(i / nu, j / nv);
    }
  for (let i = 0; i < nu; i++)
    for (let j = 0; j < nv; j++) {
      const a = i * (nv + 1) + j, b = a + nv + 1;
      idx.push(a, b, a + 1, b, b + 1, a + 1);
    }
  geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return geo;
}

function soleGeometry(thick = 0.7) {
  const { L } = SHOE;
  const top = surface((u, v) => { const x = u * L, w = halfWidth(x); return new THREE.Vector3(x, soleY(x) + 0.01, (v * 2 - 1) * w); }, 96, 10);
  const bottom = surface((u, v) => { const x = u * L, w = halfWidth(x); return new THREE.Vector3(x, soleY(x) - thick, (1 - v * 2) * w); }, 96, 10);
  const side = surface((u, v) => {
    const ang = u * Math.PI * 2; const s = (Math.cos(ang) + 1) / 2;
    const x = s * L, w = halfWidth(x) * (Math.sin(ang) >= 0 ? 1 : -1);
    return new THREE.Vector3(x, soleY(x) - thick + v * (thick + 0.01), w);
  }, 192, 1);
  return [top, bottom, side];
}

function shellGeometry(x0: number, x1: number, heightFn: (x: number) => number, nu = 48, nv = 24) {
  return surface((u, v) => {
    const x = x0 + u * (x1 - x0); const w = halfWidth(x) * 1.03; const h = heightFn(x);
    const ang = v * Math.PI;
    return new THREE.Vector3(x, soleY(x) + Math.sin(ang) * h, Math.cos(ang) * w);
  }, nu, nv);
}

export type StilettoParts = { glass: THREE.BufferGeometry[]; lacquer: THREE.BufferGeometry[]; heel: { geo: THREE.BufferGeometry; position: [number, number, number] }; tip: { geo: THREE.BufferGeometry; position: [number, number, number] } };

export function buildStilettoGeometry(): StilettoParts {
  const { L, vampEnd, counterStart } = SHOE;
  const glass: THREE.BufferGeometry[] = [...soleGeometry()];
  glass.push(shellGeometry(0, vampEnd, (x) => { const t = x / vampEnd; return 0.25 + 3.9 * Math.sin(Math.pow(t, 0.8) * Math.PI) * (1 - 0.3 * t); }));
  glass.push(shellGeometry(counterStart, L, (x) => { const t = (x - counterStart) / (L - counterStart); return 0.3 + 5.2 * Math.pow(Math.sin(t * Math.PI * 0.5), 0.9) * (1 - Math.pow(t, 6)); }));
  const lacquer = [surface((u, v) => { const x = vampEnd - 1.5 + u * (counterStart + 3 - vampEnd); const w = halfWidth(x) * 0.92; return new THREE.Vector3(x, soleY(x) + 0.08, (v * 2 - 1) * w); }, 24, 6)];
  const hx = L - 2.6; const top = soleY(hx) - 0.6;
  const heelGeo = new THREE.CylinderGeometry(0.42, 1.25, top, 24, 12, false);
  const p = heelGeo.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < p.count; i++) {
    const y = p.getY(i); const t = (y + top / 2) / top;
    p.setX(i, p.getX(i) + Math.pow(1 - t, 2) * 0.9);
  }
  heelGeo.computeVertexNormals();
  return {
    glass, lacquer,
    heel: { geo: heelGeo, position: [hx, top / 2, 0] },
    tip: { geo: new THREE.CylinderGeometry(0.45, 0.45, 0.5, 16), position: [hx + 0.9, 0.25, 0] },
  };
}
