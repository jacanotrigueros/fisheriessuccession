/**
 * Everyday words for what a record is about, where the record uses the administrative ones. They reach the
 * site's own search index only, as an attribute: the page does not show them and no search engine reads them.
 * A phrase goes here only if the record really treats the thing it names. Use the record's language,
 * except for narrowly scoped equivalents in another official language of its territory.
 */
const FISH_FARM = ["piscifactoría", "granja de peces"];

export const SEARCH_ALIASES: Readonly<Record<string, readonly string[]>> = {
  "es-licencia-comunitaria-pesca": ["licencia de pesca profesional", "licencia de pesca marítima profesional"],
  "es-transmision-temporal-posibilidades": ["transferencia temporal de derechos de pesca entre barcos"],
  "es-paralizacion-definitiva-ayuda": ["cese de actividad de pesca por retirada definitiva de barco"],
  "pt-transmissao-taa-aguas-interiores": ["piscicultura Portugal transmissão do título em águas interiores"],
  "fr-demande-permis-mise-en-exploitation": ["permis de pêche professionnel pour exploiter un navire"],
  "bretagne-installation-jeunes-pecheurs": ["reprendre un navire de pêche première acquisition"],
  "corse-feampa-installation-pecheurs": ["reprendre un navire de pêche acquisition"],
  "mt-licenzja-sajd-trasferiment-familja": ["Malta fishing licence family transfer between parent and child"],
  "andalucia-traspaso-cultivos-marinos": FISH_FARM,
  "cantabria-cambio-titular-acuicultura": FISH_FARM,
  "cataluna-cambio-titular-cultivos-acuicolas": FISH_FARM,
  "comunidad-de-madrid-cambio-titular-acuicultura": FISH_FARM,
  "region-de-murcia-traspaso-cultivos-marinos": [...FISH_FARM, "heredar"],
  "galicia-transmision-bateas": ["mejillonera", "heredar", "jubilarse"],
};
