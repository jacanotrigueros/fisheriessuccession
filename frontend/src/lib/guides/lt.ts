/** The questions for LT: each one names the record of this edition that answers it. */
import { build } from "./build.ts";

export const ltGuide = build("LT", "lt", [
  {
    slug: "zukles-laivo-ir-teisiu-perleidimas",
    title: "Žūklės laivo ir žvejybos teisių perleidimas",
    hint: "Pajėgumas, teisės ir kvotos",
    about: "Ką patikrinti perkant ar paveldint žūklės laivą ir ar kartu pereina žvejybos teisės bei kvotos.",
    stretches: [
      {
        ask: [
          ["Ką patikrinti prieš perleidžiant laivą?", "lt-laivo-zvejybos-pajegumas", "howToAccess"],
          ["Ar žvejybos pajėgumas yra tas pats, kas leidimas žvejoti?", "lt-laivo-zvejybos-pajegumas", "notes"],
          ["Ar įsigijus laivą gaunamos žvejybos teisės?", "lt-zvejybos-teisiu-juru-vandenyse-perleidimas", "notes"],
          ["Kas gali gauti kvotą vidaus vandenyse?", "lt-vidaus-vandenu-zvejybos-kvotos-perleidimas", "notes"],
          ["Ką aptarti perimant akvakultūros ūkį?", "lt-akvakulturos-zuvu-nuosavybe", "howToAccess"],
        ],
      },
    ],
  },
]);
