import { home } from "../data/content";
import { Hero } from "../sections/Hero";
import { About } from "../sections/About";
import { Base } from "../sections/Base";
import { Arts } from "../sections/Arts";
import { Marquee } from "../sections/Marquee";
import { Conquests } from "../sections/Conquests";
import { Way } from "../sections/Way";
import { Masters } from "../sections/Masters";
import { Pact } from "../sections/Pact";
import { TerritoryMap } from "../art/TerritoryMap";

const n = (i: number) => `${String(i).padStart(2, "0")}  /  08`;

export function Home() {
  const h = home;
  return (
    <>
      <Hero title="SneakyPandas" kana={h.hero.kana} lines={h.hero.lines} variant="studio" railLeft={h.hero.railLeft} railRight={h.hero.railRight} index={n(1)} />
      <About crest={h.about.crest} mon="studio" head={h.about.head} body={h.about.body} facts={h.about.facts} index={n(2)} rail={h.about.rail} railRight={h.about.railRight} />
      <Base
        head={h.territory.head}
        body={h.territory.body}
        index={n(3)}
        rail={h.territory.rail}
        railRight={h.territory.railRight}
        visual={<TerritoryMap regions={h.territory.regions} capital={h.territory.capital} className="absolute inset-0 h-full w-full" />}
      />
      <Arts id="arts" kicker={h.arts.kicker} word={h.arts.word} lead={h.arts.lead} cards={h.arts.cards} index={n(4)} rail={h.arts.rail} />
      <Marquee words={h.marquee} />
      <Conquests index={n(5)} />
      <Way index={n(6)} />
      <Masters index={n(7)} />
      <Pact index={n(8)} />
    </>
  );
}
