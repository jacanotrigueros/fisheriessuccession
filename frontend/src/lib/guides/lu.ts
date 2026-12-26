/** The questions for LU: each one names the record of this edition that answers it. */
import { build } from "./build.ts";

export const luGuide = build("LU", "fr", [
  {
    slug: "aquaculture-aide-et-autorisations",
    title: "Aquaculture : aide et autorisations",
    hint: "Aide, établissement classé et eau",
    about: "Quelle aide existe pour l’aquaculture en circuit fermé et quelles autorisations concernent l’élevage et l’eau.",
    stretches: [
      {
        ask: [
          ["Quelle aide existe pour l’aquaculture en circuit fermé ?", "lu-aide-aquaculture-recirculation"],
          ["Qui peut demander cette aide ?", "lu-aide-aquaculture-recirculation", "whoCanUseIt"],
          ["Faut-il une autorisation pour prélever ou déverser de l’eau ?", "lu-autorisation-eau-aquaculture"],
          ["Comment un élevage d’animaux aquatiques est-il classé ?", "lu-pisciculture-etablissement-classe"],
          ["Que devient l’autorisation si l’exploitant change ?", "lu-pisciculture-etablissement-classe", "notes"],
        ],
      },
    ],
  },
]);
