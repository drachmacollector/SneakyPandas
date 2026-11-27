import { founderPages } from "../data/content";
import { founders } from "../config/site";
import { Hero } from "../sections/Hero";
import { Biodata } from "../sections/Biodata";
import { Statement } from "../sections/Statement";
import { Base, PhotoLens } from "../sections/Base";
import { Arts } from "../sections/Arts";
import { Masters, type MasterCard } from "../sections/Masters";
import { Frame } from "../ui/Frame";
import { BigWord } from "../ui/BigWord";
import { Accordion } from "../ui/Accordion";

const n = (i: number) => `${String(i).padStart(2, "0")}  /  07`;

/** A founder's scroll, modelled on the Ieyasu / Hideyoshi pages. */
export function Founder({ id }: { id: "nakul" | "siddhi" }) {
  const f = founderPages[id];
  const person = founders.find((p) => p.id === id)!;
  const fullName = f.lines.join(" ");
  const other = id === "nakul" ? "siddhi" : "nakul";
  const otherPerson = founders.find((p) => p.id === other)!;
  const explore: MasterCard[] = [
    { route: other, panda: other, name: otherPerson.name, role: otherPerson.role },
    { route: "home", panda: "studio", name: "SneakyPandas", role: "The studio" },
  ];

  return (
    <>
      <Hero title={fullName} kana={f.kana} lines={f.lines} variant={f.panda} railLeft={fullName} railRight={f.role} index={n(1)} />
      <Biodata crest={f.crest} mon={f.mon} stats={f.stats} index={n(2)} rail="Biodata" />
      <Statement head={f.statement.head} body={f.statement.body} index={n(3)} rail="Introduction" railRight={fullName} />
      <Base
        head={f.mask.head}
        body={f.mask.body}
        index={n(4)}
        rail="Behind the mask"
        railRight={fullName}
        visual={<PhotoLens src={f.mask.photo} alt={f.mask.alt} pos={f.mask.pos} />}
      />
      <Arts kicker="Weapons of" word="Choice" lead={f.weapons.lead} cards={f.weapons.cards} index={n(5)} rail="Weapons of choice" />
      <Frame tone="paper" index={n(6)} railLeft="The code" railRight={fullName} ruled bodyClassName="px-[clamp(1rem,3vw,3rem)] pt-[clamp(4rem,12vh,8rem)] pb-[clamp(4rem,12vh,8rem)]">
        <BigWord kicker="The" word="Code" />
        <p className="t-body mx-auto mt-6 max-w-[40ch] text-center text-shu-deep">{f.code.lead}</p>
        <Accordion className="mt-[clamp(3rem,9vh,5rem)]" items={f.code.rows.map((r) => ({ key: r.year, year: r.year, title: r.title, body: <p>{r.body}</p>, images: r.images }))} />
        <p className="mt-10 text-center">
          <a href={person.linkedin} target="_blank" rel="noreferrer" className="t-wide u-line text-shu" style={{ fontSize: "clamp(1rem, 1.8vw, 1.5rem)" }} data-cursor="Visit">
            {fullName} on LinkedIn ↗
          </a>
        </p>
      </Frame>
      <Masters kicker="Explore" word="More" cards={explore} index={n(7)} rail="Explore more" railRight="SneakyPandas" />
    </>
  );
}
