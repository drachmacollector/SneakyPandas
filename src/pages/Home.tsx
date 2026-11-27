import { home } from "../data/content";
import { Hero } from "../sections/Hero";
import { Biodata } from "../sections/Biodata";
import { Statement } from "../sections/Statement";
import { Base } from "../sections/Base";
import { Arts } from "../sections/Arts";
import { Marquee } from "../sections/Marquee";
import { Conquests } from "../sections/Conquests";
import { Way } from "../sections/Way";
import { Masters } from "../sections/Masters";
import { Pact } from "../sections/Pact";
import { TerritoryMap } from "../art/TerritoryMap";

const n = (i: number) => `${String(i).padStart(2, "0")}  /  09`;

export function Home() {
  const h = home;
  return (
    <>
      <Hero title="SneakyPandas" kana={h.hero.kana} lines={h.hero.lines} variant="studio" railLeft={h.hero.railLeft} railRight={h.hero.railRight} index={n(1)} />
      <Biodata crest={h.biodata.crest} mon="studio" stats={h.biodata.stats} index={n(2)} rail={h.biodata.rail} />
      <Statement head={h.statement.head} body={h.statement.body} index={n(3)} rail={h.statement.rail} railRight="SneakyPandas" />
      <Base
        head={h.territory.head}
        body={h.territory.body}
        index={n(4)}
        rail={h.territory.rail}
        railRight={h.territory.railRight}
        visual={<TerritoryMap regions={h.territory.regions} capital={h.territory.capital} className="absolute inset-0 h-full w-full" />}
      />
      <Arts id="arts" kicker={h.arts.kicker} word={h.arts.word} lead={h.arts.lead} cards={h.arts.cards} index={n(5)} rail={h.arts.rail} />
      <Marquee words={h.marquee} />
      <Conquests index={n(6)} />
      <Way index={n(7)} />
      <Masters
        id="masters"
        kicker={h.masters.kicker}
        word={h.masters.word}
        index={n(8)}
        rail={h.masters.rail}
        railRight={h.masters.railRight}
        cards={[
          { route: "nakul", panda: "nakul", name: "Nakul Bhadade", role: "The strategist" },
          { route: "siddhi", panda: "siddhi", name: "Siddhi Dhoke", role: "The mischief" },
        ]}
      />
      <Pact index={n(9)} />
    </>
  );
}
