/** The questions for AT: each one names the record of this edition that answers it. */
import { build } from "./build.ts";

export const atGuide = build("AT", "de", [
  {
    slug: "fischzucht-uebernehmen-und-ausbildung",
    title: "Eine Fischzucht übernehmen und sich ausbilden",
    hint: "Wasserrechte, Facharbeiter und Meister",
    about:
      "Was mit den Wasserrechten geschieht, wenn eine Fischzucht den Eigentümer wechselt, und welche Ausbildung es in der Fischereiwirtschaft gibt.",
    stretches: [
      {
        title: "Wasserrechte",
        ask: [
          ["Wem steht das Wasserbenutzungsrecht nach der Übernahme zu?", "at-wasserbenutzungsrechte-betriebsuebertragung"],
          ["Wo ist die Übertragung anzuzeigen?", "at-wasserbenutzungsrechte-betriebsuebertragung", "howToAccess"],
          ["Wann geht das Recht nicht mit dem Eigentum über?", "at-wasserbenutzungsrechte-betriebsuebertragung", "notes"],
        ],
      },
      {
        title: "Ausbildung",
        ask: [
          ["Welche Facharbeiterausbildung gibt es?", "at-facharbeiter-fischereiwirtschaft"],
          ["Welche Meisterkurse gibt es?", "at-meister-fischereiwirtschaft"],
          ["Wie melde ich mich zum Meisterkurs an?", "at-meister-fischereiwirtschaft", "howToAccess"],
        ],
      },
    ],
  },
]);
