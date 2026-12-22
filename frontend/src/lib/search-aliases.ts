/**
 * Everyday words for what a record is about, where the record uses the administrative ones. They reach the
 * site's own search index only, as an attribute: the page does not show them and no search engine reads them.
 * A word goes here only if the record really treats the thing it names, in the record's own language.
 */
const FISH_FARM = ["piscifactoría", "granja de peces"];

export const SEARCH_ALIASES: Readonly<Record<string, readonly string[]>> = {
  "andalucia-traspaso-cultivos-marinos": FISH_FARM,
  "cantabria-cambio-titular-acuicultura": FISH_FARM,
  "cataluna-cambio-titular-cultivos-acuicolas": FISH_FARM,
  "comunidad-de-madrid-cambio-titular-acuicultura": FISH_FARM,
  "region-de-murcia-traspaso-cultivos-marinos": [...FISH_FARM, "heredar"],
  "galicia-transmision-bateas": ["mejillonera", "heredar", "jubilarse"],
};
