/** The questions for HU: each one names the record of this edition that answers it. */
import { build } from "./build.ts";

export const huGuide = build("HU", "hu", [
  {
    slug: "halgazdalkodasi-jog-es-engedelyek",
    title: "Halgazdálkodási jog és engedélyek",
    hint: "Haszonbérlet, engedély és beruházás",
    about: "Átadható-e a halgazdálkodási jog vagy a halászati engedély, és milyen beruházási támogatás szerepel a pályázati portálon.",
    stretches: [
      {
        ask: [
          ["Haszonbérbe adható az állam halgazdálkodási joga?", "hu-halgazdalkodasi-jog-haszonberlet"],
          ["A föld vagy létesítmény megvétele átadja a jogot?", "hu-halgazdalkodasi-jog-haszonberlet", "notes"],
          ["Átruházható a halászati engedély?", "hu-halaszati-engedely"],
          ["Milyen támogatás van akvakultúra-beruházásra?", "hu-mahop-akvakultura-beruhazas"],
        ],
      },
    ],
  },
]);
