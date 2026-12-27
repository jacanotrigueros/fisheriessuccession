/** What this directory wants to hear about from the grants register. Titles are matched without accents. */
import type { Scope } from "./bdns.ts";

export const SCOPE: Scope = {
  queries: ["pesca pescadores pesquero", "pesquera buque cofradías", "acuicultura marisqueo"],
  topic: /pesc|pesquer|buque|acuicult|aquicult|marisc|cofrad|arrantz/u,
  signal:
    /jove|joves|xove|mozos|mozas|gazte|relevo|relleu|remuda|primera instalacion|primera adquisicion|incorporacion|paralizacion|traspaso|fempa/u,
};
