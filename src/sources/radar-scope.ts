/** What this directory wants to hear about from the grants register. Titles are matched without accents. */
import type { Scope } from "./bdns.ts";
import type { EuropeScope } from "./europe.ts";

export const SCOPE: Scope = {
  queries: ["pesca pescadores pesquero", "pesquera buque cofradías", "acuicultura marisqueo"],
  topic: /pesc|pesquer|buque|acuicult|aquicult|marisc|cofrad|arrantz/u,
  // A temporary stop pays for tying up for a while, which says nothing about entering or handing over.
  exclude: /paralizacion temporal/u,
  signal:
    /jove|joves|xove|mozos|mozas|gazte|relevo|relleu|remuda|primera instalacion|primera adquisicion|incorporacion|paralizacion|traspaso|fempa/u,
};

/** The same interest in the languages of the other registers. */
export const EUROPE: EuropeScope = {
  netherlands: { topic: /visser|aquacult|garnalen/u, signal: /visser|aquacult|garnalen/u },
  germany: { topic: /fischer|aquakultur|fischwirtschaft/u, signal: /fischer|aquakultur|fischwirtschaft/u },
  greece: { subjects: ["αλιέων", "αλιείας", "υδατοκαλλιέργειας"], topic: /αλιε|υδατοκαλλ/u, signal: /^.{0,40}(προσκληση|προκηρυξη)/u },
  slovakia: { topic: /rybar|rybolov|akvakult/u, signal: /rybar|rybolov|akvakult/u },
  france: {
    keywords: ["pêche maritime", "aquaculture", "conchyliculture"],
    topic: /peche|pecheur|aquacult|conchylicult|piscicult/u,
    signal: /peche maritime|pecheur|aquacult|conchylicult|piscicult/u,
  },
};
