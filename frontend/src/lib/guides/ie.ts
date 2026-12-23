/** The questions for IE: each one names the record of this edition that answers it. */
import { build } from "./build.ts";

export const ieGuide = build("IE", "en", [
  {
    slug: "buying-or-selling-a-fishing-boat",
    title: "Buying or selling a fishing boat",
    hint: "Licence, points and the Young Fisher Scheme",
    about:
      "What the pages read say about the licence when a boat is sold, what the seller must tell the buyer and the grant for a first vessel.",
    stretches: [
      {
        ask: [
          ["Does the licence pass to whoever buys the boat?", "ie-sea-fishing-boat-licence"],
          ["Where do licence applications go?", "ie-sea-fishing-boat-licence", "howToAccess"],
          ["What must the seller say about licence points?", "ie-points-disclosure-on-vessel-sale"],
          ["Is there a grant for a first fishing vessel?", "ie-young-fisher-scheme"],
          ["Who can apply for the Young Fisher Scheme?", "ie-young-fisher-scheme", "whoCanUseIt"],
        ],
      },
    ],
  },
  {
    slug: "aquaculture-and-oyster-licences",
    title: "Aquaculture and oyster dredge licences",
    hint: "Application, decision and appeal",
    about: "Who decides on an aquaculture licence, how to appeal and how to apply for an oyster dredge licence.",
    stretches: [
      {
        ask: [
          ["Who decides on an aquaculture licence, and does it transfer?", "ie-aquaculture-licence"],
          ["How do I apply, and can I appeal?", "ie-aquaculture-licence", "howToAccess"],
          ["Who can apply for an oyster dredge licence?", "ie-oyster-dredge-licence-applications", "whoCanUseIt"],
          ["How do I send the oyster licence application?", "ie-oyster-dredge-licence-applications", "howToAccess"],
        ],
      },
    ],
  },
]);
