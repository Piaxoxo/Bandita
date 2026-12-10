"use client";
import { useEffect, useRef, type ElementType, type ReactNode } from "react";

/* Adds .is-in once the element enters the viewport. Pure CSS does the rest (see globals.css). */
export default function Reveal({ as: Tag = "div", className = "", mode = "reveal", delay = 0, children }: { as?: ElementType; className?: string; mode?: "reveal" | "fade"; delay?: number; children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) { el.classList.add("is-in"); io.disconnect(); }
    }, { threshold: 0.15, rootMargin: "0px 0px -8% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag ref={ref} className={`${mode} ${className}`} style={delay ? { transitionDelay: `${delay}ms` } : undefined}>
      {mode === "reveal" ? <span style={delay ? { transitionDelay: `${delay}ms` } : undefined}>{children}</span> : children}
    </Tag>
  );
}
