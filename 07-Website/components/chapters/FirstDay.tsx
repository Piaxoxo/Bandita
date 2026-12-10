import { de } from "@/content/de";
import Chapter from "@/components/ui/Chapter";
import Reveal from "@/components/ui/Reveal";

/* Chapter 06, Der erste Tag. The one public price, the four things you leave with. */
export default function FirstDay() {
  return (
    <Chapter id="der-erste-tag" tone="creme" label="Der erste Tag" className="border-t px-gutter py-[14vh]" >
      <div className="grid gap-10 md:grid-cols-12 md:items-start">
        <div className="md:col-span-5">
          <p className="label">{de.firstDay.chapter}</p>
          <Reveal as="h2" className="display mt-4 text-d2">{de.firstDay.headline}</Reveal>
          <p className="editorial mt-4 max-w-[32ch] text-line">{de.firstDay.line}</p>
        </div>
        <div className="md:col-span-6 md:col-start-7">
          <p className="display text-[clamp(4rem,10vw,11rem)] leading-none text-pink">{de.firstDay.price}</p>
          <p className="label mt-2">{de.firstDay.priceNote}</p>
          <p className="mt-8 max-w-[52ch] text-body">{de.firstDay.text}</p>
          <ol className="mt-8 grid grid-cols-2 gap-x-6 gap-y-4 border-t pt-6 sm:grid-cols-4" style={{ borderColor: "var(--rule)" }}>
            {de.firstDay.steps.map((s, i) => (
              <li key={s}><p className="label">0{i + 1}</p><p className="display mt-1 text-[1.2rem]">{s}</p></li>
            ))}
          </ol>
          <p className="mt-10"><a href="#drei-fragen" className="btn">{de.firstDay.cta}</a></p>
        </div>
      </div>
    </Chapter>
  );
}
