/** The questions for DK: each one names the record of this edition that answers it. */
import { build } from "./build.ts";

export const dkGuide = build("DK", "da", [
  {
    slug: "fiskefartoej-skifter-ejer",
    title: "Når et fiskefartøj skifter ejer",
    hint: "Licens, kvoter og registrering",
    about: "Hvad der sker med fiskerilicensen ved salg eller arv, hvordan kvoter overdrages, og hvor ejerskiftet anmeldes.",
    stretches: [
      {
        ask: [
          ["Bortfalder fiskerilicensen, når fartøjet skifter ejer?", "dk-fiskerilicens-ejerskifte"],
          ["Hvornår skal ejerskiftet meddeles?", "dk-fiskerilicens-ejerskifte", "howToAccess"],
          ["Hvor er skemaerne til overdragelse af kvoteandele?", "dk-overdragelse-kvoteandele"],
          ["Følger kvoterne med fartøjet?", "dk-overdragelse-kvoteandele", "notes"],
          ["Hvor anmeldes ejerskiftet af skibet?", "dk-ejerskifte-skibsregistret"],
        ],
      },
    ],
  },
  {
    slug: "start-i-fiskeri-eller-akvakultur",
    title: "Start i fiskeri eller akvakultur",
    hint: "Lånekvoter og godkendelse",
    about: "Lånekvoter til førstegangsetablerede fiskere og godkendelse af en akvakulturvirksomhed.",
    stretches: [
      {
        ask: [
          ["Kan nye fiskere låne kvoter?", "dk-foerstegangsetablerede-laanekvoter"],
          ["Hvornår skal der søges om lånekvoter?", "dk-foerstegangsetablerede-laanekvoter", "howToAccess"],
          ["Skal en akvakulturvirksomhed godkendes?", "dk-godkendelse-akvakulturvirksomhed", "howToAccess"],
          ["Kan godkendelsen overdrages til en ny ejer?", "dk-godkendelse-akvakulturvirksomhed", "notes"],
        ],
      },
    ],
  },
]);
