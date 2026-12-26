/** The questions for SE: each one names the record of this edition that answers it. */
import { build } from "./build.ts";

export const seGuide = build("SE", "sv", [
  {
    slug: "kopa-eller-ta-over-en-fiskebat",
    title: "Köpa eller ta över en fiskebåt",
    hint: "Licens, ägarbyte och fiskerättigheter",
    about: "Om fiskelicensen följer med båten, hur ett ägarbyte anmäls och hur fiskerättigheter kan överlåtas.",
    stretches: [
      {
        title: "Båt och licens",
        ask: [
          ["Får jag en fiskelicens när jag köper ett fartyg?", "se-fiskelicens-havet", "notes"],
          ["Kan ett barn eller en delägare ta över licensen?", "se-byte-av-licensinnehavare"],
          ["Hur anmäls ägarbytet?", "se-agarbyte-fiskebat", "howToAccess"],
        ],
      },
      {
        title: "Fiskerättigheter och arrende",
        ask: [
          ["Kan fiskerättigheter överlåtas?", "se-overlatelse-fiskemojligheter"],
          ["Vad händer med fiskearrendet om arrendatorn dör?", "se-fiskearrende-overgang", "howToAccess"],
        ],
      },
    ],
  },
  {
    slug: "borja-med-fiske-eller-vattenbruk",
    title: "Börja med yrkesfiske eller vattenbruk",
    hint: "Licens och startstöd",
    about: "Hur du söker fiskelicens, vem som behöver en personlig licens och vilket startstöd som finns för vattenbruk.",
    stretches: [
      {
        ask: [
          ["Hur söker jag fiskelicens?", "se-fiskelicens-havet", "howToAccess"],
          ["Vem behöver en personlig fiskelicens?", "se-personlig-fiskelicens", "whoCanUseIt"],
          ["Vilket startstöd finns för vattenbruk?", "se-startstod-vattenbruk"],
          ["Vem kan få startstödet?", "se-startstod-vattenbruk", "whoCanUseIt"],
        ],
      },
    ],
  },
]);
