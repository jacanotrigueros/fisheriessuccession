/** The questions for EE: each one names the record of this edition that answers it. */
import { build } from "./build.ts";

export const eeGuide = build("EE", "et", [
  {
    slug: "puugioigus-laev-ja-vesiviljelus",
    title: "Püügiõigus, kalalaev ja vesiviljelus",
    hint: "Võõrandamine, register ja load",
    about: "Kuidas võõrandatakse ajaloolist püügiõigust, millal kantakse laev registrisse ja kas load lähevad ostjale üle.",
    stretches: [
      {
        ask: [
          ["Kas ajaloolist püügiõigust saab võõrandada?", "ee-ajaloolise-puugioiguse-voorandamine"],
          ["Kas laeva ostmine annab püügiõiguse?", "ee-ajaloolise-puugioiguse-voorandamine", "notes"],
          ["Kuidas kantakse laev kalalaevade registrisse?", "ee-laeva-registrisse-kandmise-oigus", "howToAccess"],
          ["Millal saab püügiluba taotleda?", "ee-kutselise-kalapuugi-load", "howToAccess"],
          ["Kas püügiluba läheb laeva ostjale üle?", "ee-kutselise-kalapuugi-load", "notes"],
          ["Kuidas saada vesiviljeluse tegevusluba?", "ee-vesiviljeluse-tegevusluba", "howToAccess"],
        ],
      },
    ],
  },
]);
