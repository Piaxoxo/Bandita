"use client";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";

/*
  The visible world size of a <View>. drei's View gives each view its own size,
  but the `viewport` of the derived store is computed from whichever camera was
  current when the view was created, not from the camera the view then makes
  default. This hook derives width and height (in world units at the origin)
  from the view's current camera and size, so the scenes can place things in
  fractions of the screen.
*/
export type ViewSize = { width: number; height: number; aspect: number };

function compute(camera: THREE.Camera, w: number, h: number): ViewSize {
  const aspect = h > 0 ? w / h : 1;
  if ((camera as THREE.PerspectiveCamera).isPerspectiveCamera) {
    const cam = camera as THREE.PerspectiveCamera;
    const dist = cam.position.length(); // the cameras look at the origin
    const height = 2 * dist * Math.tan(THREE.MathUtils.DEG2RAD * cam.fov * 0.5);
    return { width: height * aspect, height, aspect };
  }
  return { width: 10 * aspect, height: 10, aspect };
}

const same = (a: ViewSize, b: ViewSize) => a.width === b.width && a.height === b.height;

export function useViewSize(): ViewSize {
  return useThree((s) => compute(s.camera, s.size.width, s.size.height), same);
}
