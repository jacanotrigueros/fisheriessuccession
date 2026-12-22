/** De pagina's van Nederland over overnemen: de vragen en de woorden eromheen. */
import { reader, type Guide, type Page } from "../handover.ts";

const { territory, ask } = reader("NL");

const pages: Page[] = [
  {
    slug: "vissersschip-overnemen",
    linkText: "Een vissersschip kopen, verkopen of overnemen",
    hint: "Register, vismachtiging en contingent",
    metaTitle: "Vissersschip overnemen: visvergunning en registratie",
    title: "Een vissersschip kopen, verkopen of overnemen",
    description:
      "Wat verandert bij de overname van een vissersvaartuig: registratie bij RVO, ILT-certificaten, vismachtigingen, garnalenvergunning en vangstcontingenten.",
    lead: "Wat aan het schip gekoppeld is, wat op naam staat en wat niet automatisch overgaat.",
    groups: [
      {
        id: "eigendom",
        title: "Eigendom en registratie",
        items: [
          ask("Wat doet u als het schip van eigenaar wisselt?", "nl-registratie-vissersvaartuig", undefined, "howToAccess"),
          ask("Welke certificaten heeft u nodig bij de overname van een vissersvaartuig?", "nl-ilt-certificaten-bij-overname"),
        ],
      },
      {
        id: "machtiging",
        title: "Vergunningen",
        items: [
          ask("Gaat de vismachtiging mee naar de nieuwe eigenaar?", "nl-vismachtigingen-zeevisserij", undefined, "notes"),
          ask("Kunt u een garnalenvergunning overnemen?", "nl-garnalenvergunning-wijzigen", ["notes", "Het motorvermogen"]),
          ask("Kunt u een vergunning voor vaste vistuigen in de kustwateren overdragen?", "nl-vaste-vistuigen-overdracht", [
            "notes",
            "Voor overdracht van een vergunning",
          ]),
        ],
      },
      {
        id: "contingent",
        title: "Vangstcontingent",
        items: [
          ask("Wat gebeurt er als u een contingent aan een andere ondernemer overdraagt?", "nl-contingenttransacties", undefined, "notes"),
          ask("Hoe draagt u een contingent over?", "nl-contingenttransacties", undefined, "howToAccess"),
        ],
      },
    ],
    related: [],
    pending: [],
    missing: "De hier gebruikte bronnen geven geen uitsluitsel over wat er bij het overlijden van de eigenaar gebeurt.",
  },
  {
    slug: "binnenvisserij-overnemen",
    linkText: "Beroepsvisserij op binnenwateren overnemen",
    hint: "Visrecht, vergunningen en registratie",
    metaTitle: "Visrecht en visvergunning overdragen: binnenvisserij",
    title: "Een beroepsvisserijbedrijf op de binnenwateren overnemen",
    description:
      "Overname in de binnenvisserij: gehuurd visrecht bij overlijden, verlenging van de huur, IJsselmeervergunningen en registratie als beroepsvisser.",
    lead: "Vergunningen en visrecht: wat u kunt overdragen en hoe u als beroepsvisser begint.",
    groups: [
      {
        id: "overlijden-en-pensioen",
        title: "Bij overlijden of pensioen",
        items: [
          ask("Wat gebeurt er met gehuurd visrecht als de huurder overlijdt?", "nl-visrecht-huur-bij-overlijden", [
            "notes",
            "Deze regel geldt niet",
          ]),
          ask("Kunt u verlenging van gehuurd visrecht vragen als u de AOW-leeftijd bereikt?", "nl-visrecht-verlenging-pensioenleeftijd", [
            "notes",
            "Deze regeling geldt niet",
          ]),
        ],
      },
      {
        id: "overdragen",
        title: "Overdragen en beginnen",
        items: [
          ask("Kunt u een vergunning voor het IJsselmeer overnemen?", "nl-ijsselmeer-visvergunning-overdragen"),
          ask("Hoe draagt u gehuurd visrecht op staatswater over?", "nl-visrecht-binnenwateren-overdragen", ["notes", "Laat u een ander"]),
          ask(
            "Wat hebt u nodig om als nieuwe beroepsvisser te beginnen?",
            "nl-registratie-nieuwe-beroepsvisser",
            ["whoCanUseIt", "De registratie is bedoeld"],
            "howToAccess",
          ),
        ],
      },
    ],
    related: [],
    pending: [],
    missing: "De hier gebruikte bronnen geven geen uitsluitsel over wat er bij overlijden met een IJsselmeervergunning gebeurt.",
  },
  {
    slug: "aquacultuurbedrijf-overnemen",
    linkText: "Een viskwekerij of schelpdierbedrijf overnemen",
    hint: "NVWA-erkenningen en schelpdierrechten",
    metaTitle: "Viskwekerij of schelpdierbedrijf overnemen: NVWA en RVO",
    title: "Een viskwekerij of schelpdierbedrijf overnemen",
    description:
      "Wat de oude en de nieuwe exploitant regelen bij de NVWA en bij RVO: erkenningen, registraties, schelpdiervergunningen en huurcontracten.",
    lead: "Wat niet automatisch overgaat en wat de oude en de nieuwe exploitant aanvragen.",
    groups: [
      {
        id: "overname",
        items: [
          ask(
            "Gaan NVWA-erkenningen en registraties over op de nieuwe exploitant?",
            "nl-nvwa-bedrijfsovername-erkenningen",
            undefined,
            "notes",
          ),
          ask("Wie regelt wat bij een bedrijfsovername?", "nl-nvwa-bedrijfsovername-erkenningen", undefined, "howToAccess"),
          ask("Hebt u een erkenning nodig, of is registratie genoeg?", "nl-aquacultuur-erkenning-registratie"),
          ask("Kunt u mossel- en oesterpercelen overdragen?", "nl-schelpdierrechten-overdragen", ["notes", "Niet elk schelpdierrecht"]),
        ],
      },
    ],
    related: [],
    pending: [],
    missing:
      "Deze pagina behandelt NVWA-erkenningen en registraties en enkele schelpdierrechten. Andere vergunningen voor aquacultuurbedrijven staan hier niet.",
  },
];

export const netherlandsGuide: Guide = {
  country: "NL",
  language: "nl",
  officialName: territory.data.officialName,
  pages,
  words: {
    sectionTitle: "Overnemen in visserij en aquacultuur",
    navLabel: "Overnemen",
    regionsNav: "Per provincie",
    nationalNav: "Landelijk",
    askBefore: "Vragen? Er is",
    askAfter: ", te vinden bij de",
    askLink: "landelijke bronnen",
    notCovered:
      "We behandelen geen prijzen, belastingen of kopers, en niet de voorwaarden die per schip of vangst verschillen. Erfenis en pensioen komen alleen aan bod waar een bron ze beschrijft.",
    openLine: "Open een vraag voor de fiche en de oorspronkelijke bronnen.",
    pendingSummary: "Provincies zonder informatie op deze pagina",
    pendingNote: "Dat ze hier ontbreken, betekent niet dat ze geen regels hebben.",
    uncoveredTitle: "Wat we niet behandelen",
    related: "Zie ook",
    everything: "Alle onderwerpen",
    recordQuestions: "Gerelateerde vragen",
    source: "Bron",
    readOn: "Gelezen op",
  },
};
