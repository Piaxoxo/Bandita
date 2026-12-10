import { de } from "@/content/de";
import Chapter from "@/components/ui/Chapter";
import Reveal from "@/components/ui/Reveal";

/* Chapter 04, Haltung. Eight lines, one at a time, the motto at the end. Reading is the interaction. */
export default function Manifesto() {
  return (
    <Chapter id="manifest" tone="creme" label="Manifest" className="px-gutter py-[16vh]">
      <p className="label">{de.manifesto.chapter}</p>
      <div className="mt-10 grid gap-10 md:grid-cols-12">
        <ol className="space-y-7 md:col-span-9 md:col-start-3">
          {de.manifesto.lines.map((l, i) => (
            <li key={l}>
              <Reveal as="p" className={i === 0 ? "display text-d3" : "editorial text-[clamp(1.5rem,3vw,3.2rem)] leading-[1.25]"} delay={i * 40}>{l}</Reveal>
            </li>
          ))}
          <li className="pt-6">
            <Reveal as="p" className="display-i text-d3 text-pink">{de.manifesto.motto}</Reveal>
          </li>
        </ol>
      </div>
      <p className="mt-16 md:ml-[16.666%]"><a href="#drei-fragen" className="arrow-link">{de.manifesto.cta}</a></p>
    </Chapter>
  );
}
