/** The questions for MT: each one names the record of this edition that answers it. */
import { build } from "./build.ts";

export const mtGuide = build("MT", "mt", [
  {
    slug: "trasferiment-ta-licenzja-jew-permess",
    title: "Trasferiment ta’ liċenzja tas-sajd jew permess",
    hint: "Familja, akkwakultura u reġistru",
    about: "Kif tintalab il-liċenzja tas-sajd fi ħdan il-familja, jekk il-permess tal-akkwakultura jgħaddix max-xiri u x’inhu r-reġistru.",
    stretches: [
      {
        ask: [
          ["Min jista’ jieħu l-liċenzja tas-sajd fi ħdan il-familja?", "mt-licenzja-sajd-trasferiment-familja", "whoCanUseIt"],
          ["Kif isir it-talba?", "mt-licenzja-sajd-trasferiment-familja", "howToAccess"],
          ["Ix-xiri ta’ stabbiliment jittrasferixxi l-permess?", "mt-permess-akkwakultura-trasferiment", "notes"],
          ["X’irid isir qabel ftehim dwar l-akkwakultura?", "mt-permess-akkwakultura-trasferiment", "howToAccess"],
          ["Ir-reġistrazzjoni tal-bastiment hija liċenzja tas-sajd?", "mt-registru-bastimenti-sajd", "notes"],
        ],
      },
    ],
  },
]);
