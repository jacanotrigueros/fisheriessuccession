/** The questions for HR: each one names the record of this edition that answers it. */
import { build } from "./build.ts";

export const hrGuide = build("HR", "hr", [
  {
    slug: "prijenos-plovila-i-povlastice",
    title: "Prijenos ribarskog plovila i povlastice",
    hint: "Prodaja, nasljeđivanje i potpora",
    about: "Može li se povlastica prenijeti s plovilom, što se događa kad vlasnik umre i kolika je potpora za prvu kupnju plovila.",
    stretches: [
      {
        title: "Povlastica",
        ask: [
          ["Prelazi li povlastica na novog vlasnika plovila?", "hr-prijenos-povlastice-gospodarski-ribolov-more"],
          ["Što se događa kad vlasnik plovila umre?", "hr-prijenos-povlastice-gospodarski-ribolov-more", "howToAccess"],
          ["Tko može tražiti povlasticu u kopnenim vodama?", "hr-povlastica-gospodarski-ribolov-slatkovodno", "whoCanUseIt"],
        ],
      },
      {
        title: "Potpora",
        ask: [
          ["Kolika je potpora za prvu kupnju plovila?", "hr-prva-kupnja-plovila-mladi-ribari"],
          ["Tko može tražiti potporu?", "hr-prva-kupnja-plovila-mladi-ribari", "whoCanUseIt"],
          ["Može li se prijaviti sada?", "hr-prva-kupnja-plovila-mladi-ribari", "notes"],
        ],
      },
    ],
  },
]);
