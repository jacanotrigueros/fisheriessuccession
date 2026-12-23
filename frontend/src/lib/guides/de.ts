/** The questions for DE: each one names the record of this edition that answers it. */
import { build } from "./build.ts";

export const deGuide = build("DE", "de", [
  {
    slug: "betrieb-in-fischerei-oder-aquakultur-uebernehmen",
    title: "Einen Fischerei- oder Aquakulturbetrieb übernehmen",
    hint: "Wasserrecht und Förderung der Länder",
    about:
      "Was bei der Übernahme mit der wasserrechtlichen Erlaubnis geschieht und wer die Förderung der Länder für den Einstieg beantragen kann.",
    stretches: [
      {
        title: "Wasserrecht",
        ask: [
          ["Geht die wasserrechtliche Erlaubnis auf den neuen Betreiber über?", "de-wasserrechtliche-rechtsnachfolge"],
          ["Regelt die Vorschrift auch Fischereirechte?", "de-wasserrechtliche-rechtsnachfolge", "notes"],
        ],
      },
      {
        title: "Förderung der Länder",
        perRegion: "Wer kann die Förderung beantragen? ({place})",
        records: [
          ["Mecklenburg-Vorpommern", "mecklenburg-vorpommern-ersterwerb-binnenfischereifahrzeug"],
          ["Niedersachsen", "niedersachsen-ersterwerb-fischereifahrzeug-binnenfischerei"],
          ["Nordrhein-Westfalen", "nordrhein-westfalen-emfaf-neueinsteiger"],
          ["Sachsen", "sachsen-aquakultur-foerderung-neueinsteiger"],
          ["Schleswig-Holstein", "schleswig-holstein-ersterwerb-fischereifahrzeug"],
        ],
      },
    ],
  },
]);
