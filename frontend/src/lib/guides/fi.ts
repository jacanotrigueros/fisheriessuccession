/** The questions for FI: each one names the record of this edition that answers it. */
import { build } from "./build.ts";

export const fiGuide = build("FI", "fi", [
  {
    slug: "kalastajaksi-ryhtyminen",
    title: "Kalastajaksi ryhtyminen ja kalastusalus",
    hint: "Rekisterit, lupa ja tuet",
    about:
      "Miten rekisteröidytään kaupalliseksi kalastajaksi, miten alus ja vesiviljely rekisteröidään ja mitä tukia aloittava kalastaja voi saada.",
    stretches: [
      {
        title: "Rekisterit ja luvat",
        ask: [
          ["Kenen on rekisteröidyttävä kaupalliseksi kalastajaksi?", "fi-kaupallisen-kalastajan-rekisterointi", "whoCanUseIt"],
          ["Pitääkö kalastusalus rekisteröidä?", "fi-kalastusaluksen-rekisterointi"],
          ["Voiko yksityisellä vesialueella saada kalastusluvan?", "fi-alueellinen-kaupallisen-kalastuksen-lupa"],
          ["Mitä vesiviljelijän on ilmoitettava?", "fi-vesiviljelyrekisteriin-ilmoittautuminen"],
        ],
      },
      {
        title: "Tuet",
        ask: [
          ["Mitä tukia aloittava kalastaja voi saada?", "fi-aloittavan-kalastajan-tuet"],
          ["Paljonko tukea saa ensimmäisen aluksen hankintaan?", "fi-ensialuksen-hankinnan-tuki"],
          ["Kuka auttaa hakemuksen kanssa?", "fi-kalaleader-ryhmat"],
        ],
      },
    ],
  },
]);
