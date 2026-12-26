/** The questions for BG: each one names the record of this edition that answers it. */
import { build } from "./build.ts";

export const bgGuide = build("BG", "bg", [
  {
    slug: "korab-razreshitelno-i-akvakulturi",
    title: "Кораб, разрешително и аквакултури",
    hint: "Регистрация, право на ресурс и курс",
    about: "Дава ли покупката на кораб право на риболов, как се регистрира кораб и как се започва отглеждане на риба.",
    stretches: [
      {
        ask: [
          ["Дава ли покупката на кораб право на стопански риболов?", "bg-registraciya-na-ribolovni-korabi", "notes"],
          ["Как се регистрира риболовен кораб?", "bg-registraciya-na-ribolovni-korabi", "howToAccess"],
          ["Преминава ли разрешителното към купувача?", "bg-udostoverenie-za-resurs", "notes"],
          ["Как се регистрира отглеждане на риба?", "bg-registraciya-akvakulturi", "howToAccess"],
          ["Има ли курс за стопански риболов?", "bg-svidetelstvo-za-pravosposobnost"],
        ],
      },
    ],
  },
]);
