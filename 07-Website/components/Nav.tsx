"use client";
import { useEffect, useState } from "react";
import { de } from "@/content/de";
import { useTier } from "@/lib/tier";

/*
  The navigation follows the chapter under it: ink, creme or pink. Five items
  (Phase 3 §10) and the one call to action. On phones: a full-screen "Inhalt".
*/
export default function Nav() {
  const [tone, setTone] = useState<string>("ink");
  const [open, setOpen] = useState(false);
  const { reduced, setReduced } = useTier();

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>("section[data-tone]"));
    const update = () => {
      const y = 40;
      for (const s of sections) {
        const r = s.getBoundingClientRect();
        if (r.top <= y && r.bottom > y) { setTone(s.dataset.tone || "ink"); break; }
      }
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => { window.removeEventListener("scroll", update); window.removeEventListener("resize", update); };
  }, []);

  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; }, [open]);

  return (
    <>
      <a href="#inhalt" className="skip-link">{de.nav.skip}</a>
      <header data-tone={tone} className="fixed inset-x-0 top-0 z-40 transition-colors duration-500" style={{ color: "var(--fg)" }}>
        <nav aria-label="Hauptnavigation" className="flex h-[var(--nav-h)] items-center justify-between px-gutter">
          <a href="#titel" className="display text-[15px] tracking-[0.24em]" aria-label="Bandita, zur Startseite">BANDITA</a>
          <ul className="hidden items-center gap-7 md:flex">
            {de.nav.items.map((it) => (
              <li key={it.href}><a href={it.href} className="label transition-colors hover:text-[color:var(--accent)]" style={{ color: "var(--fg)" }}>{it.label}</a></li>
            ))}
          </ul>
          <div className="flex items-center gap-4">
            <button type="button" onClick={() => setReduced(!reduced)} aria-pressed={reduced} className="label hidden md:inline" title={de.a11y.panel}>{de.a11y.motion}</button>
            <a href="#drei-fragen" className="btn hidden md:inline-flex">{de.nav.cta}</a>
            <button type="button" className="label md:hidden" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>{open ? "Schließen" : de.nav.menu}</button>
          </div>
        </nav>
      </header>
      <div id="menu" data-tone="ink" className={`fixed inset-0 z-30 flex-col justify-end px-gutter pb-16 pt-24 md:hidden ${open ? "flex" : "hidden"}`} style={{ background: "var(--bg)", color: "var(--fg)" }}>
        <ul className="space-y-5">
          {de.nav.items.map((it, i) => (
            <li key={it.href}><a href={it.href} onClick={() => setOpen(false)} className="display block text-d4"><span className="label mr-4 align-middle">0{i + 1}</span>{it.label}</a></li>
          ))}
        </ul>
        <div className="mt-10 flex items-center justify-between">
          <a href="#drei-fragen" onClick={() => setOpen(false)} className="btn">{de.nav.cta}</a>
          <button type="button" onClick={() => setReduced(!reduced)} aria-pressed={reduced} className="label">{de.a11y.motion}</button>
        </div>
      </div>
    </>
  );
}
