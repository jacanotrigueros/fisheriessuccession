/** Le pagine dell'Italia sul subentro: le domande e le parole che le accompagnano. */
import { reader, type Guide, type Page } from "../handover.ts";

const { territory, ask } = reader("IT");

const pages: Page[] = [
  {
    slug: "comprare-o-ereditare-un-peschereccio",
    linkText: "Comprare, vendere o ereditare un peschereccio",
    hint: "Proprietà, armatore e licenza",
    metaTitle: "Passaggio di proprietà del peschereccio: armatore e licenza",
    title: "Comprare, vendere o ereditare un peschereccio",
    description:
      "Acquisto, vendita o successione di un peschereccio: trascrizione del passaggio di proprietà, dichiarazione di armatore e licenza di pesca professionale.",
    lead: "La proprietà del peschereccio, la qualità di armatore e la licenza di pesca sono elementi distinti.",
    groups: [
      {
        id: "proprieta",
        title: "Proprietà",
        items: [
          ask("Come si trascrive il passaggio di proprietà?", "it-trascrizione-proprieta-nave"),
          ask("A quale ufficio si chiede la trascrizione?", "it-trascrizione-proprieta-nave", undefined, "howToAccess"),
          ask("Come si trascrive un peschereccio ereditato?", "it-trascrizione-proprieta-nave", undefined, "notes"),
        ],
      },
      {
        id: "armatore",
        title: "Armatore e licenza di pesca",
        items: [
          ask("Cosa deve fare chi assume l’esercizio della nave?", "it-dichiarazione-armatore"),
          ask(
            "Cosa succede alla licenza di pesca se la nave cambia proprietario?",
            "it-licenze-pesca-professionale",
            ["notes", "Secondo una circolare"],
            "whoCanUseIt",
          ),
          ask("Cosa devono fare gli eredi se muore il titolare della licenza?", "it-licenze-pesca-professionale", undefined, [
            "notes",
            "Se muore il titolare",
          ]),
        ],
      },
    ],
    related: [],
    pending: [],
    missing:
      "Dopo una vendita non è verificato che valga ancora il termine di centoventi giorni del decreto del 1995: il modello di domanda che elenca i dati è stato sostituito nel 2012.",
  },
  {
    slug: "subingresso-concessione-acquacoltura",
    linkText: "Subingresso in una concessione per acquacoltura",
    hint: "Eredi, vendita e autorizzazione",
    metaTitle: "Subingresso in concessioni demaniali per acquacoltura",
    title: "Subingresso in una concessione demaniale marittima per acquacoltura",
    description:
      "Cosa devono fare gli eredi e chi compra un impianto di acquacoltura o molluschi su demanio marittimo per subentrare nella concessione.",
    lead: "Le regole riguardano le concessioni demaniali marittime, comprese quelle destinate all’acquacoltura e alla molluschicoltura.",
    groups: [
      {
        id: "subingresso",
        items: [
          ask("Cosa succede alla concessione se il titolare muore?", "it-subingresso-concessione-demaniale"),
          ask("Si può trasferire la concessione a un altro soggetto?", "it-subingresso-concessione-demaniale", undefined, "howToAccess"),
          ask("Chi acquista l’impianto subentra anche nella concessione?", "it-subingresso-concessione-demaniale", undefined, "notes"),
        ],
      },
    ],
    related: [],
    pending: [],
    missing:
      "Questa pagina non tratta le procedure regionali né le concessioni d’acqua per gli impianti di acquacoltura nelle acque interne.",
  },
];

export const italyGuide: Guide = {
  country: "IT",
  language: "it",
  officialName: territory.data.officialName,
  pages,
  words: {
    sectionTitle: "Subentrare nella pesca e nell’acquacoltura",
    navLabel: "Subentrare",
    regionsNav: "Per regione",
    nationalNav: "Livello nazionale",
    askBefore: "Per domande c’è",
    askAfter: ", tra le",
    askLink: "risorse nazionali",
    notCovered:
      "Non trattiamo prezzi, imposte o acquirenti, né le condizioni che cambiano per ogni barca o pescato. La pesca nelle acque interne non è inclusa e le regole regionali compaiono solo per alcune regioni: se mancano, non significa che non esistano.",
    openLine: "Apri una domanda per leggere la scheda e le fonti originali.",
    pendingSummary: "Regioni senza informazioni in questa pagina",
    pendingNote: "La loro assenza non significa che non abbiano regole.",
    uncoveredTitle: "Cosa non trattiamo",
    related: "Vedi anche",
    everything: "Tutti gli argomenti",
    recordQuestions: "Domande collegate",
    source: "Fonte",
    readOn: "Letta il",
  },
};
