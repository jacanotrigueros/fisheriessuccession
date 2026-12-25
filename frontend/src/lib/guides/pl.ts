/** The questions for PL: each one names the record of this edition that answers it. */
import { build } from "./build.ts";

export const plGuide = build("PL", "pl", [
  {
    slug: "przejecie-obwodu-i-statku-rybackiego",
    title: "Przejęcie obwodu i statku rybackiego",
    hint: "Umowa, rejestr i licencja",
    about: "Kiedy następca może przejąć umowę użytkowania obwodu, jak zmienić dane statku w rejestrze i gdzie złożyć wniosek o licencję.",
    stretches: [
      {
        title: "Obwód rybacki",
        ask: [
          ["Czy następca może przejąć umowę użytkowania obwodu?", "pl-nastepstwo-prawne-obwodu-rybackiego"],
          ["W jakim terminie złożyć wniosek?", "pl-nastepstwo-prawne-obwodu-rybackiego", "howToAccess"],
          ["Jakie warunki musi spełnić następca?", "pl-nastepstwo-prawne-obwodu-rybackiego", "whoCanUseIt"],
        ],
      },
      {
        title: "Statek rybacki",
        ask: [
          ["Jak zmienić dane statku w rejestrze?", "pl-zmiana-wpisu-statku-rybackiego", "howToAccess"],
          ["Czy zmiana wpisu daje licencję połowową?", "pl-zmiana-wpisu-statku-rybackiego", "notes"],
          ["Gdzie złożyć wniosek o licencję?", "pl-licencja-polowowa", "howToAccess"],
        ],
      },
    ],
  },
]);
