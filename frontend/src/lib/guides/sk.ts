/** The questions for SK: each one names the record of this edition that answers it. */
import { build } from "./build.ts";

export const skGuide = build("SK", "sk", [
  {
    slug: "rybarske-pravo-a-chov-ryb",
    title: "Rybárske právo a chov rýb",
    hint: "Zákaz prevodu a hospodársky chov",
    about: "Či možno previesť výkon rybárskeho práva, čo treba na hospodársky chov rýb a kde sú výzvy programu.",
    stretches: [
      {
        ask: [
          ["Možno previesť výkon rybárskeho práva?", "sk-zakaz-prevodu-rybarskeho-prava"],
          ["Prechádza právo pri prevzatí podniku alebo pozemku?", "sk-zakaz-prevodu-rybarskeho-prava", "notes"],
          ["Čo treba na hospodársky chov rýb v malej nádrži?", "sk-hospodarsky-chov-ryb-mala-vodna-nadrz"],
          ["Stačí vlastniť alebo mať v nájme pozemok?", "sk-hospodarsky-chov-ryb-mala-vodna-nadrz", "notes"],
          ["Kde sú výzvy pre akvakultúru?", "sk-program-rybne-hospodarstvo"],
        ],
      },
    ],
  },
]);
