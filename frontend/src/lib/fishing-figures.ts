/**
 * The words of "fishing in figures", the fisheries counterpart of FarmSuccession's "farming in figures".
 *
 * The age table counts everyone working on board, as the Member States report it to the EU social data
 * call, so the labels say "people working in the fishing fleet", never "owners" or "skippers". The EU
 * reference is the sum of the Member States that reported, not an EU-27 total, and says so.
 */
import type { Language } from "./language.ts";

type Ages = { employed: number; upTo14: number; from15To24: number; from25To39: number; atLeast65: number };
/** Shares over everyone counted, including people whose age was not reported, as STECF computes them. */
export const olderShare = (table: Ages) => table.atLeast65 / table.employed;
export const youngerShare = (table: Ages) => (table.upTo14 + table.from15To24 + table.from25To39) / table.employed;

export type FishingFigures = {
  title: string;
  keyFigures: string;
  ageOfWorkers: string;
  olderShare: string;
  youngerShare: string;
  europeAverage: string;
  seeChart: string;
  europe: string;
  europe27: string;
  unknown: string;
  note: string;
  workforceSource: string;
  report: string;
  fleet: string;
  vessels: string;
  fleetSource: string;
  aquaculture: string;
  tonnes: string;
  aquacultureSource: string;
  imputed: string;
  provisional: string;
};

export const fishingFigures = {
  en: {
    title: "Fishing in figures",
    keyFigures: "Generational renewal in fishing · {country}, {year}",
    ageOfWorkers: "Age of the people working in the fishing fleet",
    olderShare: "65 or over",
    youngerShare: "Under 40",
    europeAverage: "EU: {value}",
    seeChart: "See the chart and its source",
    europe: "EU (Member States that reported)",
    europe27: "EU-27",
    unknown: "{value} of the people counted have no recorded age.",
    note: "The table counts everyone working on board, not only vessel owners. Retirement ages differ between countries, so a small share aged 65 or over does not mean that renewal is assured.",
    workforceSource: "Age data from STECF",
    report: "STECF report",
    fleet: "Vessels in the fishing fleet register",
    vessels: "{value} vessels",
    fleetSource: "Fleet data on Eurostat",
    aquaculture: "Aquaculture production",
    tonnes: "{value} tonnes",
    aquacultureSource: "Aquaculture data on Eurostat",
    imputed: "Eurostat estimate",
    provisional: "Provisional figure, may be revised",
  },
  es: {
    title: "La pesca en cifras",
    keyFigures: "Relevo generacional en la pesca · {country}, {year}",
    ageOfWorkers: "Edad de quienes trabajan en la flota pesquera",
    olderShare: "65 años o más",
    youngerShare: "Menos de 40 años",
    europeAverage: "UE: {value}",
    seeChart: "Ver el gráfico y su fuente",
    europe: "UE (Estados miembros que enviaron datos)",
    europe27: "UE-27",
    unknown: "El {value} de las personas contadas no tiene la edad registrada.",
    note: "La tabla cuenta a todas las personas que trabajan a bordo, no solo a quienes son armadores. La edad de jubilación cambia de un país a otro, así que una proporción baja de 65 años o más no significa que el relevo esté asegurado.",
    workforceSource: "Datos de edad del STECF",
    report: "Informe del STECF",
    fleet: "Buques del registro de la flota pesquera",
    vessels: "{value} buques",
    fleetSource: "Datos de flota en Eurostat",
    aquaculture: "Producción de acuicultura",
    tonnes: "{value} toneladas",
    aquacultureSource: "Datos de acuicultura en Eurostat",
    imputed: "Estimación de Eurostat",
    provisional: "Dato provisional, puede revisarse",
  },
  pt: {
    title: "A pesca em números",
    keyFigures: "Renovação geracional na pesca · {country}, {year}",
    ageOfWorkers: "Idade de quem trabalha na frota de pesca",
    olderShare: "65 anos ou mais",
    youngerShare: "Menos de 40 anos",
    europeAverage: "UE: {value}",
    seeChart: "Ver o gráfico e a sua fonte",
    europe: "UE (Estados-Membros que enviaram dados)",
    europe27: "UE-27",
    unknown: "{value} das pessoas contadas não têm idade registada.",
    note: "A tabela conta todas as pessoas que trabalham a bordo, não apenas os armadores. A idade da reforma varia entre países, por isso uma pequena proporção com 65 anos ou mais não significa que a renovação esteja assegurada.",
    workforceSource: "Dados de idade do STECF",
    report: "Relatório do STECF",
    fleet: "Embarcações no registo da frota de pesca",
    vessels: "{value} embarcações",
    fleetSource: "Dados da frota no Eurostat",
    aquaculture: "Produção aquícola",
    tonnes: "{value} toneladas",
    aquacultureSource: "Dados de aquicultura no Eurostat",
    imputed: "Estimativa do Eurostat",
    provisional: "Valor provisório, pode ser revisto",
  },
  it: {
    title: "La pesca in cifre",
    keyFigures: "Ricambio generazionale nella pesca · {country}, {year}",
    ageOfWorkers: "Età di chi lavora nella flotta peschereccia",
    olderShare: "65 anni o più",
    youngerShare: "Meno di 40 anni",
    europeAverage: "UE: {value}",
    seeChart: "Vedi il grafico e la fonte",
    europe: "UE (Stati membri che hanno inviato i dati)",
    europe27: "UE-27",
    unknown: "Il {value} delle persone contate non ha l’età registrata.",
    note: "La tabella conta tutte le persone che lavorano a bordo, non solo gli armatori. L’età della pensione varia da un paese all’altro, quindi una quota bassa di persone con 65 anni o più non significa che il ricambio sia assicurato.",
    workforceSource: "Dati sull’età dello STECF",
    report: "Relazione dello STECF",
    fleet: "Pescherecci nel registro della flotta",
    vessels: "{value} pescherecci",
    fleetSource: "Dati sulla flotta su Eurostat",
    aquaculture: "Produzione dell’acquacoltura",
    tonnes: "{value} tonnellate",
    aquacultureSource: "Dati sull’acquacoltura su Eurostat",
    imputed: "Stima di Eurostat",
    provisional: "Dato provvisorio, può essere rivisto",
  },
  nl: {
    title: "Visserij in cijfers",
    keyFigures: "Generatiewissel in de visserij · {country}, {year}",
    ageOfWorkers: "Leeftijd van wie in de vissersvloot werkt",
    olderShare: "65 jaar of ouder",
    youngerShare: "Jonger dan 40",
    europeAverage: "EU: {value}",
    seeChart: "Bekijk de grafiek en de bron",
    europe: "EU (lidstaten die gegevens leverden)",
    europe27: "EU-27",
    unknown: "Van {value} van de getelde mensen is de leeftijd niet geregistreerd.",
    note: "De tabel telt iedereen die aan boord werkt, niet alleen de eigenaren van schepen. De pensioenleeftijd verschilt per land, dus een klein aandeel van 65 jaar of ouder betekent niet dat de opvolging verzekerd is.",
    workforceSource: "Leeftijdsgegevens van STECF",
    report: "STECF-rapport",
    fleet: "Vaartuigen in het vlootregister",
    vessels: "{value} vaartuigen",
    fleetSource: "Vlootgegevens bij Eurostat",
    aquaculture: "Aquacultuurproductie",
    tonnes: "{value} ton",
    aquacultureSource: "Aquacultuurgegevens bij Eurostat",
    imputed: "Schatting van Eurostat",
    provisional: "Voorlopig cijfer, kan worden herzien",
  },
  de: {
    title: "Fischerei in Zahlen",
    keyFigures: "Generationswechsel in der Fischerei · {country}, {year}",
    ageOfWorkers: "Alter der Menschen, die in der Fischereiflotte arbeiten",
    olderShare: "65 Jahre oder älter",
    youngerShare: "Unter 40 Jahren",
    europeAverage: "EU: {value}",
    seeChart: "Diagramm und Quelle ansehen",
    europe: "EU (Mitgliedstaaten, die Daten gemeldet haben)",
    europe27: "EU-27",
    unknown: "Bei {value} der gezählten Personen ist das Alter nicht erfasst.",
    note: "Die Tabelle zählt alle, die an Bord arbeiten, nicht nur Schiffseigner. Das Rentenalter ist von Land zu Land verschieden, ein kleiner Anteil von 65 Jahren oder älter bedeutet also nicht, dass die Nachfolge gesichert ist.",
    workforceSource: "Altersdaten des STECF",
    report: "STECF-Bericht",
    fleet: "Schiffe im Fischereiflottenregister",
    vessels: "{value} Schiffe",
    fleetSource: "Flottendaten bei Eurostat",
    aquaculture: "Aquakulturproduktion",
    tonnes: "{value} Tonnen",
    aquacultureSource: "Aquakulturdaten bei Eurostat",
    imputed: "Schätzung von Eurostat",
    provisional: "Vorläufiger Wert, kann revidiert werden",
  },
  fr: {
    title: "La pêche en chiffres",
    keyFigures: "Renouvellement des générations dans la pêche · {country}, {year}",
    ageOfWorkers: "Âge des personnes qui travaillent dans la flotte de pêche",
    olderShare: "65 ans ou plus",
    youngerShare: "Moins de 40 ans",
    europeAverage: "UE : {value}",
    seeChart: "Voir le graphique et sa source",
    europe: "UE (États membres ayant transmis des données)",
    europe27: "UE-27",
    unknown: "{value} des personnes comptées n’ont pas d’âge enregistré.",
    note: "Le tableau compte toutes les personnes qui travaillent à bord, pas seulement les armateurs. L’âge de la retraite varie d’un pays à l’autre : une faible part de 65 ans ou plus ne signifie donc pas que le renouvellement est assuré.",
    workforceSource: "Données d’âge du CSTEP (STECF)",
    report: "Rapport du CSTEP (STECF)",
    fleet: "Navires inscrits au fichier de la flotte de pêche",
    vessels: "{value} navires",
    fleetSource: "Données sur la flotte sur Eurostat",
    aquaculture: "Production aquacole",
    tonnes: "{value} tonnes",
    aquacultureSource: "Données aquacoles sur Eurostat",
    imputed: "Estimation d’Eurostat",
    provisional: "Chiffre provisoire, susceptible d’être révisé",
  },
  pl: {
    title: "Rybołówstwo w liczbach",
    keyFigures: "Wymiana pokoleń w rybołówstwie · {country}, {year}",
    ageOfWorkers: "Wiek osób pracujących we flocie rybackiej",
    olderShare: "65 lat lub więcej",
    youngerShare: "Poniżej 40 lat",
    europeAverage: "UE: {value}",
    seeChart: "Zobacz wykres i źródło",
    europe: "UE (państwa członkowskie, które przekazały dane)",
    europe27: "UE-27",
    unknown: "{value} policzonych osób nie ma zarejestrowanego wieku.",
    note: "Tabela obejmuje wszystkie osoby pracujące na pokładzie, nie tylko armatorów. Wiek emerytalny różni się między państwami, więc niewielki udział osób w wieku 65 lat lub więcej nie oznacza, że wymiana pokoleń jest zapewniona.",
    workforceSource: "Dane o wieku z STECF",
    report: "Raport STECF",
    fleet: "Statki w rejestrze floty rybackiej",
    vessels: "Statki: {value}",
    fleetSource: "Dane o flocie w Eurostacie",
    aquaculture: "Produkcja akwakultury",
    tonnes: "{value} t",
    aquacultureSource: "Dane o akwakulturze w Eurostacie",
    imputed: "Szacunek Eurostatu",
    provisional: "Dane wstępne, mogą zostać zmienione",
  },
} as const satisfies Record<Language, FishingFigures>;
