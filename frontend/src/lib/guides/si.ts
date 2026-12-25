/** The questions for SI: each one names the record of this edition that answers it. */
import { build } from "./build.ts";

export const siGuide = build("SI", "sl", [
  {
    slug: "prevzem-ribogojnice",
    title: "Prevzem ribogojnice: vodno dovoljenje",
    hint: "Prenos, dedovanje in razpis",
    about: "Kako se prenese vodno dovoljenje ob prevzemu ali dedovanju in katera sredstva so razpisana za naložbe v akvakulturo.",
    stretches: [
      {
        ask: [
          ["Ali je mogoče prenesti vodno dovoljenje?", "si-prenos-vodnega-dovoljenja"],
          ["Kaj storiti, če je imetnik umrl pred več kot enim letom?", "si-prenos-vodnega-dovoljenja", "howToAccess"],
          ["Ali vodno dovoljenje zadošča za ribogojstvo?", "si-prenos-vodnega-dovoljenja", "notes"],
          ["Katera sredstva so razpisana za akvakulturo?", "si-espra-akvakultura-nalozbe-male-vrednosti"],
          ["Do kdaj se sprejemajo vloge?", "si-espra-akvakultura-nalozbe-male-vrednosti", "howToAccess"],
        ],
      },
    ],
  },
]);
