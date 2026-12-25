/** The questions for RO: each one names the record of this edition that answers it. */
import { build } from "./build.ts";

export const roGuide = build("RO", "ro", [
  {
    slug: "preluarea-unei-nave-sau-ferme-piscicole",
    title: "Preluarea unei nave sau a unei ferme piscicole",
    hint: "Licență, permis și notificare",
    about:
      "Dacă licența și permisul trec la noul proprietar și ce trebuie notificat când se schimbă titularul unei unități de acvacultură.",
    stretches: [
      {
        ask: [
          ["Licența de pescuit trece la noul proprietar al navei?", "ro-licenta-la-schimbarea-proprietarului", "notes"],
          ["Ce fac înainte de a prelua nava?", "ro-licenta-la-schimbarea-proprietarului", "howToAccess"],
          ["Înscrierea în fișierul navelor este o licență?", "ro-fisierul-navelor-de-pescuit", "notes"],
          ["Un succesor primește permisul altcuiva?", "ro-permis-de-pescuit-comercial", "notes"],
          ["Ce fac dacă preiau o fermă de acvacultură?", "ro-licenta-de-acvacultura", "howToAccess"],
          ["Preluarea fermei înseamnă și preluarea licenței?", "ro-licenta-de-acvacultura", "notes"],
        ],
      },
    ],
  },
]);
