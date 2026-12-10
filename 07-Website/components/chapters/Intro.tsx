import { de } from "@/content/de";
import Chapter from "@/components/ui/Chapter";
import Reveal from "@/components/ui/Reveal";

/* The editorial introduction, directly under the first screen. Light, quiet, one column of Bodoni. */
export default function Intro() {
  return (
    <Chapter id="inhalt" tone="creme" label="Einleitung" className="px-gutter py-[14vh]">
      <div className="grid gap-10 md:grid-cols-12">
        <Reveal mode="fade" className="md:col-span-3"><p className="label">{de.intro.claim}</p></Reveal>
        <Reveal mode="fade" delay={120} className="md:col-span-7 md:col-start-5">
          <p className="editorial text-[clamp(1.35rem,2.2vw,2.3rem)] leading-[1.4]">{de.intro.text}</p>
          <p className="mt-10"><a href="#beweisstuecke" className="arrow-link">{de.intro.cta}</a></p>
        </Reveal>
      </div>
    </Chapter>
  );
}
