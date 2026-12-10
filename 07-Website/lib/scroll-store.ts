/*
  A mutable store that the DOM (GSAP ScrollTrigger) writes and the 3D scenes
  (useFrame) read, without React re-renders. One object per page.
*/
export const scroll = {
  title: 0, // 0..1 progress of the pinned title chapter
  services: 0, // 0..1 across the four services
  evidence: 0,
  questions: 0,
  contact: 0,
  pointerX: 0, // -1..1, from the viewport centre
  pointerY: 0,
};

export const titleLayout = {
  groundY: 0.5, // baseline of the first headline line, as a fraction of the viewport height from the top
  lineHeight: 0.2, // height of that line as a fraction of the viewport height
  letters: [] as { cx: number; w: number }[], // centre x and width of each kicked letter, as fractions of the viewport width
};

export function trackPointer() {
  if (typeof window === "undefined") return () => {};
  const onMove = (e: PointerEvent) => {
    scroll.pointerX = (e.clientX / window.innerWidth) * 2 - 1;
    scroll.pointerY = (e.clientY / window.innerHeight) * 2 - 1;
  };
  window.addEventListener("pointermove", onMove, { passive: true });
  return () => window.removeEventListener("pointermove", onMove);
}
