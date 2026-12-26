/** The questions for CZ: each one names the record of this edition that answers it. */
import { build } from "./build.ts";

export const czGuide = build("CZ", "cs", [
  {
    slug: "rybnikarstvi-a-rybarske-pravo",
    title: "Rybníkářství a rybářské právo",
    hint: "Nájem rybníka, povolení a podpora",
    about: "Kdo smí hospodařit na rybníku, co je třeba při převzetí cizího rybníka a zda koupě převádí povolení.",
    stretches: [
      {
        ask: [
          ["Kdo smí hospodařit na rybníku?", "cz-rybnikarstvi-vlastnik-nebo-najemce"],
          ["Co je třeba při převzetí cizího rybníka?", "cz-rybnikarstvi-vlastnik-nebo-najemce", "howToAccess"],
          ["Na jak dlouho se povoluje výkon rybářského práva?", "cz-povoleni-vykonu-rybarskeho-prava"],
          ["Převádí koupě rybníka povolení?", "cz-povoleni-vykonu-rybarskeho-prava", "notes"],
          ["Existuje podpora pro nové chovatele ryb?", "cz-oprybarstvi-investice-do-akvakultury"],
        ],
      },
    ],
  },
]);
