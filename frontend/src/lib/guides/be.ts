/** The questions for BE: each one names the record of this edition that answers it. */
import { build } from "./build.ts";

export const beGuide = build("BE", "nl", [
  {
    slug: "vissersvaartuig-kopen-of-verkopen",
    title: "Een vissersvaartuig kopen of verkopen",
    hint: "Visvergunning bij verandering van eigenaar",
    about:
      "Wat er met de visvergunning gebeurt als een vissersvaartuig van eigenaar verandert en welke steun er in Vlaanderen is voor een eerste vaartuig.",
    stretches: [
      {
        ask: [
          ["Wat gebeurt er met de visvergunning bij verkoop?", "be-visvergunning-nieuwe-eigenaar"],
          ["Wie kan eigenaar zijn van een vaartuig met vergunning?", "be-visvergunning-nieuwe-eigenaar", "whoCanUseIt"],
          ["Draagt de aankoop de vergunning over?", "be-visvergunning-nieuwe-eigenaar", "notes"],
          ["Is er steun voor een eerste vissersvaartuig?", "be-eerste-verwerving-vissersvaartuig"],
        ],
      },
    ],
  },
]);
