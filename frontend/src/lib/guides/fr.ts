/** The questions for FR: each one names the record of this edition that answers it. */
import { build } from "./build.ts";

export const frGuide = build("FR", "fr", [
  {
    slug: "navire-de-peche-permis-et-capacite",
    title: "Navire de pêche : permis et capacité",
    hint: "Permis de mise en exploitation",
    about:
      "Quel formulaire sert à demander un permis de mise en exploitation, comment réserver une capacité et ce que ces fiches ne disent pas sur la reprise.",
    stretches: [
      {
        ask: [
          ["Quel formulaire sert à demander le permis de mise en exploitation ?", "fr-demande-permis-mise-en-exploitation"],
          ["La fiche explique-t-elle la reprise d’un navire ?", "fr-demande-permis-mise-en-exploitation", "notes"],
          ["Comment réserver une capacité de pêche ?", "fr-reservation-capacite-permis-exploitation"],
          ["À qui envoyer la demande de réservation ?", "fr-reservation-capacite-permis-exploitation", "howToAccess"],
          [
            "Quel formulaire permet de demander un transfert d’éligibilité d’une autorisation de pêche ?",
            "fr-demande-transfert-eligibilite-aep",
          ],
          ["Que vérifier avant de déposer la demande ?", "fr-demande-transfert-eligibilite-aep", "howToAccess"],
        ],
      },
    ],
  },
]);
