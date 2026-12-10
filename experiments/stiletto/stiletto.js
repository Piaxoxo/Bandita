// Procedural stiletto pump in pink glass. Proof of concept, Phase 6.
// Units: centimetres. Shoe points toward -x (toe at x = 0, heel at x = L).
import * as THREE from "three";

export const SHOE = { L: 24, heel: 10.5, ballX: 7.5, vampEnd: 12.5, counterStart: 16.5 };

// Half-width of the sole outline at x (0 = toe tip, L = heel end). Pointed toe, waist, rounded heel.
export function halfWidth(x) {
  const { L } = SHOE;
  const t = x / L;
  const toe = Math.pow(THREE.MathUtils.smoothstep(t, 0, 0.42), 0.55) * 4.2; // grows to the ball
  const waist = 1 - 0.28 * Math.exp(-Math.pow((t - 0.62) / 0.13, 2)); // narrower waist
  const heelRound = t > 0.86 ? Math.sqrt(Math.max(0, 1 - Math.pow((t - 0.86) / 0.14, 2))) : 1;
  return Math.max(0.05, toe * waist * heelRound);
}

// Sole height (pitch): flat at the toe, rising to the heel.
export function soleY(x) {
  const { L, heel, ballX } = SHOE;
  if (x <= ballX) return 0.15 * (1 - x / ballX) ** 2; // slight toe spring
  const t = (x - ballX) / (L - ballX);
  return heel * Math.pow(THREE.MathUtils.smoothstep(t, 0, 1), 1.35);
}

function surface(fn, nu, nv) {
  const geo = new THREE.BufferGeometry();
  const pos = [], uv = [], idx = [];
  for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) {
    const p = fn(i / nu, j / nv); pos.push(p.x, p.y, p.z); uv.push(i / nu, j / nv);
  }
  for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) {
    const a = i * (nv + 1) + j, b = a + nv + 1;
    idx.push(a, b, a + 1, b, b + 1, a + 1);
  }
  geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  geo.setIndex(idx); geo.computeVertexNormals();
  return geo;
}

// Sole: a thick slab following the outline and the pitch.
function soleGeometry(thick = 0.7) {
  const { L } = SHOE;
  const top = surface((u, v) => { const x = u * L, w = halfWidth(x); return new THREE.Vector3(x, soleY(x) + 0.01, (v * 2 - 1) * w); }, 96, 10);
  const bottom = surface((u, v) => { const x = u * L, w = halfWidth(x); return new THREE.Vector3(x, soleY(x) - thick, (1 - v * 2) * w); }, 96, 10);
  const side = surface((u, v) => {
    const ang = u * Math.PI * 2; const s = (Math.cos(ang) + 1) / 2; // 0..1 along x
    const x = s * L, w = halfWidth(x) * (Math.sin(ang) >= 0 ? 1 : -1);
    return new THREE.Vector3(x, soleY(x) - thick + v * (thick + 0.01), w);
  }, 192, 1);
  return [top, bottom, side];
}

// Upper shell: vamp (toe box) from the toe to vampEnd, counter from counterStart to the heel.
function shellGeometry(x0, x1, heightFn, nu = 48, nv = 24) {
  return surface((u, v) => {
    const x = x0 + u * (x1 - x0); const w = halfWidth(x) * 1.03; const h = heightFn(x);
    const ang = v * Math.PI; // from -z over the top to +z
    const z = Math.cos(ang) * w, y = soleY(x) + Math.sin(ang) * h;
    return new THREE.Vector3(x, y, z);
  }, nu, nv);
}

export function buildStiletto(material, innerMaterial) {
  const g = new THREE.Group();
  const { L, heel, vampEnd, counterStart } = SHOE;
  const add = (geo, m = material) => { const mesh = new THREE.Mesh(geo, m); mesh.castShadow = true; g.add(mesh); return mesh; };
  soleGeometry().forEach((geo) => add(geo));
  // vamp: low at the toe, highest around the ball, open edge at vampEnd
  add(shellGeometry(0, vampEnd, (x) => {
    const t = x / vampEnd; return 0.25 + 3.9 * Math.sin(Math.pow(t, 0.8) * Math.PI) * (1 - 0.3 * t);
  }));
  // counter: rises toward the back
  add(shellGeometry(counterStart, L, (x) => {
    const t = (x - counterStart) / (L - counterStart); return 0.3 + 5.2 * Math.pow(Math.sin(t * Math.PI * 0.5), 0.9) * (1 - Math.pow(t, 6));
  }));
  // insole: visible lacquer inside the open part
  add(surface((u, v) => { const x = vampEnd - 1.5 + u * (counterStart + 1.5 - vampEnd + 1.5); const w = halfWidth(x) * 0.92; return new THREE.Vector3(x, soleY(x) + 0.08, (v * 2 - 1) * w); }, 24, 6), innerMaterial);
  // heel: tapered, slightly curved
  const hx = L - 2.6; const top = soleY(hx) - 0.6;
  const heelGeo = new THREE.CylinderGeometry(0.42, 1.25, top, 24, 12, false);
  const p = heelGeo.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const y = p.getY(i); const t = (y + top / 2) / top; // 0 bottom .. 1 top
    p.setX(p.getX(i) + Math.pow(1 - t, 2) * 0.9); // sweeps forward toward the tip
  }
  heelGeo.computeVertexNormals();
  const heelMesh = add(heelGeo); heelMesh.position.set(hx, top / 2, 0);
  const tip = add(new THREE.CylinderGeometry(0.45, 0.45, 0.5, 16), innerMaterial); tip.position.set(hx + 0.9, 0.25, 0);
  return g;
}

export function glassMaterial(color = "#ff6fa3") {
  return new THREE.MeshPhysicalMaterial({
    color, transmission: 0.88, thickness: 2.2, ior: 1.5, roughness: 0.08, metalness: 0,
    clearcoat: 1, clearcoatRoughness: 0.05, attenuationColor: new THREE.Color("#fb003f"), attenuationDistance: 5,
    emissive: new THREE.Color("#ff2d6a"), emissiveIntensity: 0.08, envMapIntensity: 2.0, side: THREE.DoubleSide
  });
}
export function lacquerMaterial() {
  return new THREE.MeshPhysicalMaterial({ color: "#FB003F", roughness: 0.18, clearcoat: 1, clearcoatRoughness: 0.08, envMapIntensity: 1.2 });
}
