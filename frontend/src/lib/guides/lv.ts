/** The questions for LV: each one names the record of this edition that answers it. */
import { build } from "./build.ts";

export const lvGuide = build("LV", "lv", [
  {
    slug: "kuga-un-zvejas-tiesibu-parnemsana",
    title: "Kuģa un zvejas tiesību pārņemšana",
    hint: "Noma, licence un atļauja",
    about: "Vai zvejas tiesības un licence pāriet pircējam, kur pārreģistrē licenci un kāds atbalsts paredzēts pirmajam zvejas kuģim.",
    stretches: [
      {
        ask: [
          ["Vai iznomātās zvejas tiesības pāriet pircējam?", "lv-zvejas-tiesibu-noma", "notes"],
          ["Vai licenci var nodot citai personai?", "lv-zvejas-licences-pargistracija", "notes"],
          ["Kur iesniedz iesniegumu par licenci?", "lv-zvejas-licences-pargistracija", "howToAccess"],
          ["Vai zivju audzēšanai vajag pašvaldības atļauju?", "lv-zivju-audzesanas-atlauja"],
          ["Kāds atbalsts ir pirmā zvejas kuģa iegādei?", "lv-zvejas-kuga-pirma-iegade"],
          ["Kas var saņemt atbalstu pirmajam kuģim?", "lv-zvejas-kuga-pirma-iegade", "whoCanUseIt"],
        ],
      },
    ],
  },
]);
