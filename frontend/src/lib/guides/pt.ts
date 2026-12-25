/** The questions for PT: each one names the record of this edition that answers it. */
import { build } from "./build.ts";

export const ptGuide = build("PT", "pt", [
  {
    slug: "comprar-ou-herdar-embarcacao-de-pesca",
    title: "Comprar ou herdar uma embarcação de pesca",
    hint: "Autorização, licença e apoio",
    about:
      "Como comunicar ou pedir autorização para adquirir uma embarcação, o que fazer com a licença de pesca e que apoio existe para jovens pescadores.",
    stretches: [
      {
        title: "Adquirir a embarcação",
        ask: [
          ["É preciso autorização para comprar ou receber uma embarcação?", "pt-aquisicao-embarcacoes-pesca"],
          ["Que prazo há para registar a embarcação?", "pt-aquisicao-embarcacoes-pesca", "howToAccess"],
          ["Como se pede a primeira licença de pesca?", "pt-licenca-inicial-pesca-embarcacao", "howToAccess"],
          ["Como se comunica a transferência de quotas de pescada?", "pt-transferencia-quotas-pescada"],
        ],
      },
      {
        title: "Apoio",
        ask: [
          ["Que apoio existe para a primeira embarcação?", "pt-arranque-jovens-pescadores"],
          ["Quem pode pedir o apoio?", "pt-arranque-jovens-pescadores", "whoCanUseIt"],
        ],
      },
    ],
  },
  {
    slug: "transmitir-estabelecimento-aquicola",
    title: "Transmitir um estabelecimento aquícola",
    hint: "Título, prazos e herdeiros",
    about: "Como passa o título de atividade aquícola para outro titular, em águas marinhas e interiores, e que prazo têm os herdeiros.",
    stretches: [
      {
        title: "Águas marinhas",
        ask: [
          ["Pode transmitir-se o título em águas marinhas?", "pt-transmissao-taa-aguas-marinhas"],
          ["Que prazo têm os herdeiros?", "pt-transmissao-taa-aguas-marinhas", "howToAccess"],
        ],
      },
      {
        title: "Águas interiores",
        ask: [
          ["Como se comunica a mudança de titular em águas interiores?", "pt-transmissao-taa-aguas-interiores"],
          ["Com que antecedência se comunica?", "pt-transmissao-taa-aguas-interiores", "howToAccess"],
          ["E se deixarem de se cumprir os requisitos?", "pt-transmissao-taa-aguas-interiores", "notes"],
          ["Como se pede um título para um estabelecimento novo?", "pt-instalar-estabelecimento-aquicola"],
        ],
      },
    ],
  },
]);
