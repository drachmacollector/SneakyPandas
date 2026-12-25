import { Frame } from "../ui/Frame";
import { BigWord } from "../ui/BigWord";
import { Accordion, type AccordionItem } from "../ui/Accordion";
import { projects } from "../data/projects";
import { home } from "../data/content";

const coverFor = (slug: string, cover?: string) => (cover ? cover.replace(/\.jpg$/, ".webp") : `/work/${slug}.webp`);

/** "Pivotal moments" → the work list. Rows unfold into the case. */
export function Conquests({ index }: { index: string }) {
  const c = home.conquests;
  const items: AccordionItem[] = [...projects]
    .sort((a, b) => Number(a.concept) - Number(b.concept) || b.year - a.year)
    .map((p) => ({
      key: p.slug,
      year: String(p.year),
      title: p.title,
      body: (
        <>
          <p className="t-label mb-3 text-paper/80">{p.client}</p>
          <p className="mb-3 text-[1.05em]">{p.outcome}</p>
          <p className="font-medium opacity-90">{p.description}</p>
        </>
      ),
      aside: (
        <div className="flex flex-wrap items-center gap-2">
          {p.tags.map((t) => (
            <span key={t} className="t-label rounded-full border border-paper/50 px-3 py-1.5 text-[0.7rem]">
              {t}
            </span>
          ))}
          {p.concept ? (
            <span className="t-label rounded-full bg-paper px-3 py-1.5 text-[0.7rem] text-shu-deep">{c.concept}</span>
          ) : (
            <a href={p.link} target="_blank" rel="noreferrer" className="t-label u-line ml-1 text-[0.8rem]" data-cursor="Visit">
              {c.live} ↗
            </a>
          )}
        </div>
      ),
      images: [{ src: coverFor(p.slug, p.cover), alt: `${p.title} — cover`, pos: "50% 0%" }],
    }));

  return (
    <Frame id="conquests" tone="paper" index={index} railLeft={c.rail} ruled bodyClassName="px-[clamp(1rem,3vw,3rem)] pt-[clamp(3.5rem,9vh,6rem)] pb-[clamp(3.5rem,9vh,6rem)]">
      <BigWord kicker={c.kicker} word={c.word} size="clamp(3.6rem, 15vw, 15rem)" />
      <p className="t-body mx-auto mt-6 max-w-[46ch] text-center text-shu-deep">{c.lead}</p>
      <Accordion items={items} className="mt-[clamp(2.25rem,6vh,3.75rem)]" />
    </Frame>
  );
}
