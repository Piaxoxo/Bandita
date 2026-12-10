import { de } from "@/content/de";
import Chapter from "@/components/ui/Chapter";
import Reveal from "@/components/ui/Reveal";

/* Das Haus: the founder's line, the house, the collective. Names and roles as approved in Phase 3. */
export default function House() {
  return (
    <Chapter id="das-haus" tone="creme" label="Das Haus" className="px-gutter py-[14vh]">
      <p className="label">{de.house.chapter}</p>
      <Reveal as="h2" className="display mt-4 text-d3 md:text-d2">{de.house.headline}</Reveal>
      <p className="editorial mt-3 text-line" style={{ color: "var(--fg-muted)" }}>{de.house.line}</p>
      <div className="mt-14 grid gap-12 md:grid-cols-12">
        <div className="md:col-span-5">
          <Reveal as="blockquote" mode="fade" delay={150} className="display-i max-w-[22ch] text-[clamp(1.6rem,3.2vw,3.4rem)] leading-[1.15] text-pink">{de.house.father}</Reveal>
          <p className="mt-10 max-w-[52ch] text-body">{de.house.text}</p>
          <p className="mt-8"><a href="#drei-fragen" className="arrow-link">{de.house.cta}</a></p>
        </div>
        <div className="md:col-span-6 md:col-start-7">
          <figure className="photo-bw">
            <img src={de.house.people[0].src} alt={de.house.people[0].name} width={900} height={1125} className="aspect-[4/5] w-full object-cover" loading="lazy" />
          </figure>
          <p className="label mt-14">{de.house.collective}</p>
          <ul className="mt-6 grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-4">
            {de.house.people.map((p, i) => (
              <li key={p.name}>
                <Reveal mode="fade" delay={i * 80}>
                  <div className="photo-bw"><img src={p.src} alt={p.name} className="aspect-square w-full object-cover" loading="lazy" /></div>
                  <p className="display mt-3 text-[1.05rem] leading-tight">{p.name}</p>
                  <p className="mt-1 text-[0.85rem]" style={{ color: "var(--fg-muted)" }}>{p.role}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Chapter>
  );
}
