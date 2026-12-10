import { forwardRef, type ReactNode } from "react";

export type Tone = "ink" | "creme" | "pink";

/* A chapter is a landmark section with a tone. Everything inside inherits the tone's tokens.
   The ref reaches the <section>, so chapters can hand it to ScrollTrigger. */
const Chapter = forwardRef<HTMLElement, { id: string; tone: Tone; className?: string; children: ReactNode; label?: string; style?: React.CSSProperties }>(
  function Chapter({ id, tone, className = "", children, label, style }, ref) {
    return (
      <section ref={ref} id={id} data-tone={tone} aria-label={label} style={style} className={`chapter ${tone === "ink" ? "grain" : ""} ${className}`}>
        {children}
      </section>
    );
  }
);
export default Chapter;
