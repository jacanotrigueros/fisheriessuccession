/**
 * The words for the codes the data uses.
 *
 * The schema records `ANNOUNCED_NOT_OPERATING`, `FIRST_ESTABLISHMENT` and `FEE_REQUIRED` because a check
 * has to be able to reason about them and because a closed list is what keeps two territories comparable.
 * None of those is a thing anybody says out loud, and the audience this site is built for — a working
 * fisher, not a policy specialist — should never be handed one. Every code the data can hold is answered
 * here, in each language the site writes, and that is the only place a page is allowed to get it from.
 *
 * `satisfies` against the generated types is what makes this safe: a value added to `schema/` and
 * regenerated breaks this file at type-check time, instead of printing a code at a reader.
 */
import type { Call, ContactPoint, EditionSnapshot, Metric, NewsItem, Resource, Scope } from "../../../src/types/edition.ts";
import type { Forms } from "./words.ts";
import { asLanguage, listIn, moneyIn, type Language } from "./language.ts";
import { counted } from "../../public/locale.js";

/**
 * One translated vocabulary: a complete table per language, read by key. Missing a key in either language
 * is a compile error, which is the point — a half-translated table is a page that shows a reader a code.
 */
const vocabulary =
  <Key extends string>(tables: Record<Language, Record<Key, string>>) =>
  (key: Key, language: string): string =>
    tables[asLanguage(language)][key];

/** Nouns that have to agree with a count, so "1 sources" never reaches a page. */
const countedVocabulary =
  <Key extends string>(tables: Record<Language, Record<Key, Forms>>) =>
  (key: Key, howMany: number, language: string): string =>
    counted(howMany, tables[asLanguage(language)][key], language);

/**
 * What each kind is, in one line: the label alone says "Rules 3", which tells nobody what a rule is doing
 * in a list of things to apply for. Shown where kinds are listed rather than beside every record, because
 * a reader who has opened a record is past needing the category explained.
 */
export const kindBlurb = vocabulary<Resource["kind"]>({
  en: {
    FINANCIAL_SUPPORT: "Grants, premiums and loans to finance fishing activity.",
    LAND_BANK: "Registers and inventories.",
    SUCCESSION_SERVICE: "Services that explain fisheries transfer procedures.",
    TRAINING: "Courses and schools for the qualifications many aid schemes require.",
    ADVICE: "Information and contacts for entering or taking over a fishing business.",
    NETWORK: "Networks and territorial agreements that connect the people involved in succession.",
    POLICY: "Public rules and strategies that frame generational renewal.",
    OFFICIAL_PORTAL: "Official portals that gather information and procedures.",
    OTHER: "Other resources related to fishing vessel succession.",
  },
  es: {
    FINANCIAL_SUPPORT: "Ayudas, primas y préstamos para financiar la actividad pesquera.",
    LAND_BANK: "Registros e inventarios.",
    SUCCESSION_SERVICE: "Servicios que explican los trámites de transmisión pesquera.",
    TRAINING: "Cursos y escuelas para obtener la capacitación que exigen muchas ayudas.",
    ADVICE: "Acompañamiento para planificar el traspaso, la instalación o la gestión.",
    NETWORK: "Redes y pactos territoriales que conectan a quienes intervienen en el relevo.",
    POLICY: "Normas y estrategias públicas que enmarcan el relevo generacional.",
    OFFICIAL_PORTAL: "Portales oficiales que reúnen información y trámites.",
    OTHER: "Otros recursos relacionados con el relevo pesquero.",
  },
  pt: {
    FINANCIAL_SUPPORT: "Apoios, prémios e empréstimos para financiar a atividade de pesca.",
    LAND_BANK: "Registos e inventários.",
    SUCCESSION_SERVICE: "Serviços que explicam os procedimentos de transmissão na pesca e na aquicultura.",
    TRAINING: "Cursos e escolas para obter as qualificações exigidas por muitos apoios.",
    ADVICE: "Informação e contactos para iniciar ou assumir uma atividade de pesca.",
    NETWORK: "Redes e acordos territoriais que ligam as pessoas envolvidas na sucessão.",
    POLICY: "Regras e estratégias públicas para a renovação geracional.",
    OFFICIAL_PORTAL: "Portais oficiais com informação e procedimentos.",
    OTHER: "Outros recursos sobre a sucessão na pesca.",
  },
  it: {
    FINANCIAL_SUPPORT: "Contributi, premi e prestiti per finanziare l’attività di pesca.",
    LAND_BANK: "Registri e inventari.",
    SUCCESSION_SERVICE: "Servizi che spiegano le procedure di subentro nel settore della pesca.",
    TRAINING: "Corsi e scuole per ottenere i titoli richiesti da molti programmi di sostegno.",
    ADVICE: "Informazioni e contatti per avviare o rilevare un’attività di pesca.",
    NETWORK: "Reti e accordi territoriali che mettono in contatto le persone coinvolte nel subentro.",
    POLICY: "Norme e strategie pubbliche per il ricambio generazionale.",
    OFFICIAL_PORTAL: "Portali ufficiali che raccolgono informazioni e procedure.",
    OTHER: "Altre risorse per il subentro nella pesca professionale.",
  },
  nl: {
    FINANCIAL_SUPPORT: "Subsidies, premies en leningen voor visserijactiviteiten.",
    LAND_BANK: "Registers en inventarissen.",
    SUCCESSION_SERVICE: "Diensten die uitleggen hoe overdracht in de visserij of aquacultuur werkt.",
    TRAINING: "Cursussen en scholen voor beroepskwalificaties die veel subsidieregelingen vragen.",
    ADVICE: "Informatie en contactpunten voor wie een visserijbedrijf wil starten of overnemen.",
    NETWORK: "Netwerken en afspraken die mensen bij een bedrijfsoverdracht met elkaar in contact brengen.",
    POLICY: "Regels en strategieën van de overheid voor bedrijfsopvolging.",
    OFFICIAL_PORTAL: "Officiële loketten met informatie en aanvraagprocedures.",
    OTHER: "Overige bronnen over bedrijfsovername in de visserij.",
  },
  de: {
    FINANCIAL_SUPPORT: "Zuschüsse, Prämien und Darlehen für Fischereibetriebe.",
    LAND_BANK: "Register und Verzeichnisse.",
    SUCCESSION_SERVICE: "Informationen und Dienste zur Übergabe von Fischereibetrieben.",
    TRAINING: "Kurse und Schulen für Berufsqualifikationen, die viele Förderprogramme voraussetzen.",
    ADVICE: "Informationen und Anlaufstellen für den Einstieg oder die Betriebsübernahme.",
    NETWORK: "Netzwerke und regionale Vereinbarungen, die Beteiligte an einer Betriebsübergabe zusammenbringen.",
    POLICY: "Öffentliche Vorschriften und Strategien zur Betriebsnachfolge.",
    OFFICIAL_PORTAL: "Amtliche Portale mit Informationen und Antragsverfahren.",
    OTHER: "Weitere Informationen zur Übernahme von Fischereifahrzeugen.",
  },
  fr: {
    FINANCIAL_SUPPORT: "Subventions, primes et prêts pour financer une activité de pêche.",
    LAND_BANK: "Registres et inventaires.",
    SUCCESSION_SERVICE: "Services qui expliquent les démarches de transmission dans la pêche.",
    TRAINING: "Cours et établissements pour obtenir les qualifications exigées par de nombreux dispositifs d’aide.",
    ADVICE: "Informations et contacts pour démarrer ou reprendre une activité de pêche.",
    NETWORK: "Réseaux et accords territoriaux qui mettent en relation les acteurs de la transmission.",
    POLICY: "Règles et stratégies publiques qui encadrent le renouvellement des générations.",
    OFFICIAL_PORTAL: "Portails officiels qui regroupent informations et démarches.",
    OTHER: "Autres ressources sur la reprise d’un navire de pêche.",
  },
  pl: {
    FINANCIAL_SUPPORT: "Dotacje, premie i pożyczki na działalność rybacką.",
    LAND_BANK: "Rejestry i wykazy.",
    SUCCESSION_SERVICE: "Informacje o procedurach przejęcia działalności rybackiej.",
    TRAINING: "Kursy i szkoły, w których można zdobyć wymagane kwalifikacje.",
    ADVICE: "Informacje i kontakty dla osób rozpoczynających lub przejmujących działalność rybacką.",
    NETWORK: "Sieci i porozumienia lokalne, które łączą osoby zaangażowane w przekazywanie działalności.",
    POLICY: "Przepisy i strategie publiczne dotyczące wymiany pokoleń.",
    OFFICIAL_PORTAL: "Urzędowe strony z informacjami i procedurami.",
    OTHER: "Pozostałe zasoby dotyczące przejmowania statków rybackich.",
  },
  fi: {
    FINANCIAL_SUPPORT: "Avustukset, palkkiot ja lainat kalastustoiminnan rahoittamiseen.",
    LAND_BANK: "Rekisterit ja luettelot.",
    SUCCESSION_SERVICE: "Palvelut, jotka selittävät kalastuksen siirtomenettelyjä.",
    TRAINING: "Kurssit ja oppilaitokset pätevyyksiin, joita monet tukijärjestelmät edellyttävät.",
    ADVICE: "Tietoa ja yhteystietoja kalastusyrityksen aloittamiseen tai jatkamiseen.",
    NETWORK: "Verkostot ja alueelliset sopimukset, jotka yhdistävät sukupolvenvaihdoksen osapuolet.",
    POLICY: "Julkiset säännöt ja strategiat, jotka muodostavat sukupolvenvaihdoksen kehyksen.",
    OFFICIAL_PORTAL: "Viralliset portaalit, jotka kokoavat tietoa ja asiointia.",
    OTHER: "Muut kalastusaluksen sukupolvenvaihdokseen liittyvät resurssit.",
  },
  el: {
    TRAINING: "Μαθήματα και σχολές για την απόκτηση προσόντων που απαιτούν ορισμένα προγράμματα ενίσχυσης.",
    NETWORK: "Δίκτυα και συνεργασίες που φέρνουν σε επαφή όσους ασχολούνται με την ανάληψη αγροτικών εκμεταλλεύσεων.",
    POLICY: "Κανόνες και δημόσιες στρατηγικές για την ανανέωση των γενεών στη γεωργία.",
    OFFICIAL_PORTAL: "Επίσημοι ιστότοποι με πληροφορίες και διαδικασίες.",
    FINANCIAL_SUPPORT: "Επιχορηγήσεις, πριμοδοτήσεις και δάνεια για τη χρηματοδότηση της αλιευτικής δραστηριότητας.",
    LAND_BANK: "Μητρώα και κατάλογοι.",
    SUCCESSION_SERVICE: "Υπηρεσίες που εξηγούν τις διαδικασίες μεταβίβασης στην αλιεία.",
    ADVICE: "Πληροφορίες και επαφές για την έναρξη ή την ανάληψη μιας αλιευτικής επιχείρησης.",
    OTHER: "Άλλες καταχωρίσεις για την ανάληψη αλιευτικών σκαφών.",
  },
});

export const kindLabel = vocabulary<Resource["kind"]>({
  en: {
    LAND_BANK: "Register or inventory",
    SUCCESSION_SERVICE: "Succession service",
    FINANCIAL_SUPPORT: "Financial support",
    TRAINING: "Training",
    ADVICE: "Advice",
    OFFICIAL_PORTAL: "Official portal",
    POLICY: "Policy framework",
    NETWORK: "Network",
    OTHER: "Other",
  },
  es: {
    LAND_BANK: "Registro o inventario",
    SUCCESSION_SERVICE: "Servicio de relevo",
    FINANCIAL_SUPPORT: "Ayuda o financiación",
    TRAINING: "Formación",
    ADVICE: "Asesoramiento",
    OFFICIAL_PORTAL: "Portal oficial",
    POLICY: "Normas y estrategias",
    NETWORK: "Red",
    OTHER: "Otro",
  },
  pt: {
    LAND_BANK: "Registo ou inventário",
    SUCCESSION_SERVICE: "Serviço de sucessão",
    FINANCIAL_SUPPORT: "Apoio financeiro",
    TRAINING: "Formação",
    ADVICE: "Aconselhamento",
    OFFICIAL_PORTAL: "Portal oficial",
    POLICY: "Regras e estratégias",
    NETWORK: "Rede",
    OTHER: "Outro",
  },
  it: {
    LAND_BANK: "Registro o inventario",
    SUCCESSION_SERVICE: "Servizio per il subentro",
    FINANCIAL_SUPPORT: "Sostegno finanziario",
    TRAINING: "Formazione",
    ADVICE: "Consulenza",
    OFFICIAL_PORTAL: "Portale ufficiale",
    POLICY: "Quadro normativo",
    NETWORK: "Rete",
    OTHER: "Altro",
  },
  nl: {
    LAND_BANK: "Register of inventaris",
    SUCCESSION_SERVICE: "Dienst voor bedrijfsoverdracht",
    FINANCIAL_SUPPORT: "Financiële steun",
    TRAINING: "Opleiding",
    ADVICE: "Advies",
    OFFICIAL_PORTAL: "Officieel loket",
    POLICY: "Regels en beleid",
    NETWORK: "Netwerk",
    OTHER: "Overig",
  },
  de: {
    LAND_BANK: "Register oder Verzeichnis",
    SUCCESSION_SERVICE: "Angebot zur Betriebsnachfolge",
    FINANCIAL_SUPPORT: "Förderung",
    TRAINING: "Ausbildung",
    ADVICE: "Beratung",
    OFFICIAL_PORTAL: "Amtliches Portal",
    POLICY: "Vorschriften und Strategien",
    NETWORK: "Netzwerk",
    OTHER: "Sonstiges",
  },
  fr: {
    LAND_BANK: "Registre ou inventaire",
    SUCCESSION_SERVICE: "Service d’accompagnement à la transmission",
    FINANCIAL_SUPPORT: "Aide financière",
    TRAINING: "Formation",
    ADVICE: "Conseil",
    OFFICIAL_PORTAL: "Portail officiel",
    POLICY: "Cadre réglementaire",
    NETWORK: "Réseau",
    OTHER: "Autre",
  },
  pl: {
    LAND_BANK: "Rejestr lub wykaz",
    SUCCESSION_SERVICE: "Procedura przejęcia",
    FINANCIAL_SUPPORT: "Wsparcie finansowe",
    TRAINING: "Szkolenia",
    ADVICE: "Doradztwo",
    OFFICIAL_PORTAL: "Portal urzędowy",
    POLICY: "Przepisy i strategie",
    NETWORK: "Sieć współpracy",
    OTHER: "Inne",
  },
  fi: {
    LAND_BANK: "Rekisteri tai luettelo",
    SUCCESSION_SERVICE: "Sukupolvenvaihdospalvelu",
    FINANCIAL_SUPPORT: "Taloudellinen tuki",
    TRAINING: "Koulutus",
    ADVICE: "Neuvonta",
    OFFICIAL_PORTAL: "Virallinen portaali",
    POLICY: "Toimintakehys",
    NETWORK: "Verkosto",
    OTHER: "Muu",
  },
  el: {
    SUCCESSION_SERVICE: "Υπηρεσία ανάληψης ή μεταβίβασης",
    FINANCIAL_SUPPORT: "Οικονομική στήριξη",
    TRAINING: "Κατάρτιση",
    ADVICE: "Συμβουλευτική",
    OFFICIAL_PORTAL: "Επίσημος ιστότοπος",
    POLICY: "Πολιτικές και κανονισμοί",
    NETWORK: "Δίκτυο",
    OTHER: "Άλλα",
    LAND_BANK: "Μητρώο ή κατάλογος",
  },
});

/**
 * Existence is not availability, and this is the table where that rule meets a reader: `ACTIVE` says the
 * page shows current operation, never that a call is open today.
 */
export const stateLabel = vocabulary<Resource["status"]>({
  en: {
    ACTIVE: "Active resource",
    ANNOUNCED_NOT_OPERATING: "Announced resource, not yet operating",
    HISTORICAL: "Historical resource",
    DISCONTINUED: "Discontinued resource",
    UNKNOWN: "Status not confirmed",
  },
  es: {
    ACTIVE: "Recurso activo",
    ANNOUNCED_NOT_OPERATING: "Recurso anunciado, todavía no operativo",
    HISTORICAL: "Recurso histórico",
    DISCONTINUED: "Recurso suprimido",
    UNKNOWN: "Estado no confirmado",
  },
  pt: {
    ACTIVE: "Recurso ativo",
    ANNOUNCED_NOT_OPERATING: "Recurso anunciado, ainda sem funcionar",
    HISTORICAL: "Recurso histórico",
    DISCONTINUED: "Recurso descontinuado",
    UNKNOWN: "Estado por confirmar",
  },
  it: {
    ACTIVE: "Risorsa attiva",
    ANNOUNCED_NOT_OPERATING: "Risorsa annunciata, in attesa di avvio",
    HISTORICAL: "Risorsa storica",
    DISCONTINUED: "Risorsa cessata",
    UNKNOWN: "Stato da confermare",
  },
  nl: {
    ACTIVE: "Actieve bron",
    ANNOUNCED_NOT_OPERATING: "Aangekondigd, nog niet beschikbaar",
    HISTORICAL: "Historische bron",
    DISCONTINUED: "Beëindigd",
    UNKNOWN: "Status niet bevestigd",
  },
  de: {
    ACTIVE: "Aktives Angebot",
    ANNOUNCED_NOT_OPERATING: "Angekündigt, noch nicht verfügbar",
    HISTORICAL: "Früheres Angebot",
    DISCONTINUED: "Eingestelltes Angebot",
    UNKNOWN: "Status nicht bestätigt",
  },
  fr: {
    ACTIVE: "Ressource active",
    ANNOUNCED_NOT_OPERATING: "Ressource annoncée, mise en service à venir",
    HISTORICAL: "Ressource historique",
    DISCONTINUED: "Ressource arrêtée",
    UNKNOWN: "Statut non confirmé",
  },
  pl: {
    ACTIVE: "Aktywny zasób",
    ANNOUNCED_NOT_OPERATING: "Zapowiedziany",
    HISTORICAL: "Archiwalny",
    DISCONTINUED: "Zakończony",
    UNKNOWN: "Status niepotwierdzony",
  },
  fi: {
    ACTIVE: "Toiminnassa oleva resurssi",
    ANNOUNCED_NOT_OPERATING: "Ilmoitettu resurssi, ei vielä toiminnassa",
    HISTORICAL: "Historiallinen resurssi",
    DISCONTINUED: "Lakkautettu resurssi",
    UNKNOWN: "Tilaa ei ole vahvistettu",
  },
  el: {
    ACTIVE: "Σε ισχύ",
    ANNOUNCED_NOT_OPERATING: "Έχει ανακοινωθεί, χωρίς να λειτουργεί ακόμη",
    HISTORICAL: "Ιστορική καταχώριση",
    DISCONTINUED: "Έχει διακοπεί",
    UNKNOWN: "Ανεπιβεβαίωτη κατάσταση",
  },
});

/** How far a resource reaches. Said as an extent a reader can place themselves in, not as a tier name. */
export const reachLabel = vocabulary<Scope["level"]>({
  en: {
    EU: "European Union",
    NATIONAL: "National",
    REGIONAL: "Regional",
    SUBREGIONAL: "Subregional",
    LOCAL: "Local",
  },
  es: {
    EU: "Unión Europea",
    NATIONAL: "Estatal",
    REGIONAL: "Regional",
    SUBREGIONAL: "Subregional",
    LOCAL: "Local",
  },
  pt: {
    EU: "União Europeia",
    NATIONAL: "Nacional",
    REGIONAL: "Regional",
    SUBREGIONAL: "Sub-regional",
    LOCAL: "Local",
  },
  it: {
    EU: "Unione europea",
    NATIONAL: "Nazionale",
    REGIONAL: "Regionale",
    SUBREGIONAL: "Subregionale",
    LOCAL: "Locale",
  },
  nl: {
    EU: "Europese Unie",
    NATIONAL: "Landelijk",
    REGIONAL: "Regionaal",
    SUBREGIONAL: "Bovenlokaal",
    LOCAL: "Lokaal",
  },
  de: {
    EU: "Europäische Union",
    NATIONAL: "Landesweit",
    REGIONAL: "Regional",
    SUBREGIONAL: "Teil einer Region",
    LOCAL: "Örtlich",
  },
  fr: {
    EU: "Union européenne",
    NATIONAL: "National",
    REGIONAL: "Régional",
    SUBREGIONAL: "Infrarégional",
    LOCAL: "Local",
  },
  pl: {
    EU: "Unia Europejska",
    NATIONAL: "Krajowy",
    REGIONAL: "Regionalny",
    SUBREGIONAL: "Subregionalny",
    LOCAL: "Lokalny",
  },
  fi: {
    EU: "Euroopan unioni",
    NATIONAL: "Kansallinen",
    REGIONAL: "Alueellinen",
    SUBREGIONAL: "Seutukunnallinen",
    LOCAL: "Paikallinen",
  },
  el: {
    EU: "Ευρωπαϊκή Ένωση",
    NATIONAL: "Εθνικό",
    REGIONAL: "Περιφερειακό",
    SUBREGIONAL: "Υποπεριφερειακό",
    LOCAL: "Τοπικό",
  },
});

/** How far the research of a territory went, which the note under it then qualifies. */
export const coverageLabel = vocabulary<EditionSnapshot["coverage"]["status"]>({
  en: {
    NOT_STARTED: "Not researched yet",
    PARTIAL: "Not every source checked yet",
    SEARCHED: "Documented search completed",
  },
  es: {
    NOT_STARTED: "Aún sin investigar",
    PARTIAL: "Aún quedan fuentes por revisar",
    SEARCHED: "Búsqueda documentada completada",
  },
  pt: {
    NOT_STARTED: "Ainda por investigar",
    PARTIAL: "Ainda há fontes por verificar",
    SEARCHED: "Pesquisa documentada concluída",
  },
  it: {
    NOT_STARTED: "Ricerca da avviare",
    PARTIAL: "Verifica delle fonti parziale",
    SEARCHED: "Ricerca documentata completata",
  },
  nl: {
    NOT_STARTED: "Nog niet onderzocht",
    PARTIAL: "Een deel van de bronnen is gecontroleerd",
    SEARCHED: "Gedocumenteerde zoekronde afgerond",
  },
  de: {
    NOT_STARTED: "Prüfung steht noch aus",
    PARTIAL: "Quellen teilweise geprüft",
    SEARCHED: "Dokumentierte Recherche abgeschlossen",
  },
  fr: {
    NOT_STARTED: "Recherche à lancer",
    PARTIAL: "Vérification partielle des sources",
    SEARCHED: "Recherche documentée terminée",
  },
  pl: {
    NOT_STARTED: "Przegląd źródeł przed nami",
    PARTIAL: "Sprawdzono część źródeł",
    SEARCHED: "Zakończono udokumentowany przegląd",
  },
  fi: {
    NOT_STARTED: "Ei vielä tutkittu",
    PARTIAL: "Kaikkia lähteitä ei ole vielä tarkistettu",
    SEARCHED: "Dokumentoitu haku tehty",
  },
  el: {
    NOT_STARTED: "Η έρευνα δεν έχει ξεκινήσει",
    PARTIAL: "Μερική έρευνα",
    SEARCHED: "Η έρευνα έχει γίνει",
  },
});

/** What kind of body runs it, which is how a reader weighs a public register against a private listing. */
export const operatorTypeLabel = vocabulary<Resource["operatorType"]>({
  en: {
    PUBLIC: "Public body",
    NONPROFIT: "Non-profit organisation",
    PRIVATE: "Private company",
    MIXED: "Public and private together",
    UNKNOWN: "The sources do not say",
  },
  es: {
    PUBLIC: "Organismo público",
    NONPROFIT: "Entidad sin ánimo de lucro",
    PRIVATE: "Empresa privada",
    MIXED: "Pública y privada a la vez",
    UNKNOWN: "Las fuentes no lo dicen",
  },
  pt: {
    PUBLIC: "Organismo público",
    NONPROFIT: "Entidade sem fins lucrativos",
    PRIVATE: "Empresa privada",
    MIXED: "Entidades públicas e privadas",
    UNKNOWN: "As fontes não indicam",
  },
  it: {
    PUBLIC: "Ente pubblico",
    NONPROFIT: "Organizzazione senza scopo di lucro",
    PRIVATE: "Impresa privata",
    MIXED: "Pubblico e privato",
    UNKNOWN: "Informazione assente nelle fonti",
  },
  nl: {
    PUBLIC: "Overheidsinstantie",
    NONPROFIT: "Organisatie zonder winstoogmerk",
    PRIVATE: "Particulier bedrijf",
    MIXED: "Publiek-private samenwerking",
    UNKNOWN: "Onbekend volgens de bronnen",
  },
  de: {
    PUBLIC: "Öffentliche Stelle",
    NONPROFIT: "Gemeinnützige Organisation",
    PRIVATE: "Privatunternehmen",
    MIXED: "Öffentliche und private Träger",
    UNKNOWN: "Keine Angabe in den Quellen",
  },
  fr: {
    PUBLIC: "Organisme public",
    NONPROFIT: "Organisme à but non lucratif",
    PRIVATE: "Entreprise privée",
    MIXED: "Organismes publics et privés",
    UNKNOWN: "Non précisé par les sources",
  },
  pl: {
    PUBLIC: "Instytucja publiczna",
    NONPROFIT: "Organizacja non-profit",
    PRIVATE: "Przedsiębiorstwo prywatne",
    MIXED: "Podmioty publiczne i prywatne",
    UNKNOWN: "Brak informacji w źródłach",
  },
  fi: {
    PUBLIC: "Julkinen toimija",
    NONPROFIT: "Voittoa tavoittelematon järjestö",
    PRIVATE: "Yksityinen yritys",
    MIXED: "Julkinen ja yksityinen yhdessä",
    UNKNOWN: "Lähteet eivät kerro",
  },
  el: {
    PUBLIC: "Δημόσιος φορέας",
    NONPROFIT: "Μη κερδοσκοπικός φορέας",
    PRIVATE: "Ιδιωτικός φορέας",
    MIXED: "Μικτός φορέας",
    UNKNOWN: "Άγνωστος",
  },
});

export const costLabel = vocabulary<NonNullable<Resource["accessCostType"]>>({
  en: {
    FREE: "Free",
    FEE_REQUIRED: "Fee required",
    NOT_APPLICABLE: "Not applicable",
    UNKNOWN: "Not documented",
  },
  es: {
    FREE: "Gratuito",
    FEE_REQUIRED: "De pago",
    NOT_APPLICABLE: "No procede",
    UNKNOWN: "No documentado",
  },
  pt: {
    FREE: "Gratuito",
    FEE_REQUIRED: "Sujeito a pagamento",
    NOT_APPLICABLE: "Não aplicável",
    UNKNOWN: "Por documentar",
  },
  it: {
    FREE: "Gratuito",
    FEE_REQUIRED: "A pagamento",
    NOT_APPLICABLE: "Non pertinente",
    UNKNOWN: "Non documentato",
  },
  nl: {
    FREE: "Gratis",
    FEE_REQUIRED: "Betaling vereist",
    NOT_APPLICABLE: "Niet van toepassing",
    UNKNOWN: "Niet gedocumenteerd",
  },
  de: {
    FREE: "Kostenlos",
    FEE_REQUIRED: "Kostenpflichtig",
    NOT_APPLICABLE: "Nicht zutreffend",
    UNKNOWN: "Nicht dokumentiert",
  },
  fr: {
    FREE: "Gratuit",
    FEE_REQUIRED: "Payant",
    NOT_APPLICABLE: "Sans objet",
    UNKNOWN: "Non documenté",
  },
  pl: {
    FREE: "Bezpłatne",
    FEE_REQUIRED: "Odpłatne",
    NOT_APPLICABLE: "Nie dotyczy",
    UNKNOWN: "Brak danych",
  },
  fi: {
    FREE: "Maksuton",
    FEE_REQUIRED: "Maksullinen",
    NOT_APPLICABLE: "Ei sovellu",
    UNKNOWN: "Ei dokumentoitu",
  },
  el: {
    FREE: "Δωρεάν",
    FEE_REQUIRED: "Με χρέωση",
    NOT_APPLICABLE: "Δεν ισχύει",
    UNKNOWN: "Δεν έχει τεκμηριωθεί",
  },
});

export const instrumentLabel = vocabulary<NonNullable<Resource["instrumentType"]>>({
  en: {
    GRANT: "Grant",
    LOAN: "Loan",
    GUARANTEE: "Guarantee",
    INTEREST_SUBSIDY: "Interest subsidy",
    OTHER: "Other",
  },
  es: {
    GRANT: "Subvención",
    LOAN: "Préstamo",
    GUARANTEE: "Aval",
    INTEREST_SUBSIDY: "Bonificación de intereses",
    OTHER: "Otro",
  },
  pt: {
    GRANT: "Subvenção",
    LOAN: "Empréstimo",
    GUARANTEE: "Garantia",
    INTEREST_SUBSIDY: "Bonificação de juros",
    OTHER: "Outro",
  },
  it: {
    GRANT: "Contributo",
    LOAN: "Prestito",
    GUARANTEE: "Garanzia",
    INTEREST_SUBSIDY: "Contributo sugli interessi",
    OTHER: "Altro",
  },
  nl: {
    GRANT: "Subsidie",
    LOAN: "Lening",
    GUARANTEE: "Garantie",
    INTEREST_SUBSIDY: "Rentesubsidie",
    OTHER: "Overig",
  },
  de: {
    GRANT: "Zuschuss",
    LOAN: "Darlehen",
    GUARANTEE: "Bürgschaft",
    INTEREST_SUBSIDY: "Zinszuschuss",
    OTHER: "Sonstiges",
  },
  fr: {
    GRANT: "Subvention",
    LOAN: "Prêt",
    GUARANTEE: "Garantie",
    INTEREST_SUBSIDY: "Bonification d’intérêts",
    OTHER: "Autre",
  },
  pl: {
    GRANT: "Dotacja",
    LOAN: "Pożyczka",
    GUARANTEE: "Gwarancja",
    INTEREST_SUBSIDY: "Dopłata do oprocentowania",
    OTHER: "Inne",
  },
  fi: {
    GRANT: "Avustus",
    LOAN: "Laina",
    GUARANTEE: "Takaus",
    INTEREST_SUBSIDY: "Korkotuki",
    OTHER: "Muu",
  },
  el: {
    GRANT: "Επιχορήγηση",
    LOAN: "Δάνειο",
    GUARANTEE: "Εγγύηση",
    INTEREST_SUBSIDY: "Επιδότηση επιτοκίου",
    OTHER: "Άλλη στήριξη",
  },
});

export const purposeLabel = vocabulary<NonNullable<Resource["purposes"]>[number]>({
  en: {
    FIRST_ESTABLISHMENT: "First establishment",
    INVESTMENT: "Investment",
    LAND_ACQUISITION: "Asset acquisition",
    TRANSFER: "Transfer",
    RETIREMENT_SUCCESSION: "Retirement and succession",
    OTHER: "Other",
  },
  es: {
    FIRST_ESTABLISHMENT: "Primera instalación",
    INVESTMENT: "Inversión",
    LAND_ACQUISITION: "Adquisición de activos",
    TRANSFER: "Traspaso",
    RETIREMENT_SUCCESSION: "Jubilación y relevo",
    OTHER: "Otro",
  },
  pt: {
    FIRST_ESTABLISHMENT: "Primeira instalação",
    INVESTMENT: "Investimento",
    LAND_ACQUISITION: "Aquisição de bens",
    TRANSFER: "Transmissão",
    RETIREMENT_SUCCESSION: "Reforma e sucessão",
    OTHER: "Outro",
  },
  it: {
    FIRST_ESTABLISHMENT: "Primo insediamento",
    INVESTMENT: "Investimento",
    LAND_ACQUISITION: "Acquisto di beni",
    TRANSFER: "Trasferimento",
    RETIREMENT_SUCCESSION: "Pensionamento e subentro",
    OTHER: "Altro",
  },
  nl: {
    FIRST_ESTABLISHMENT: "Eerste vestiging",
    INVESTMENT: "Investering",
    LAND_ACQUISITION: "Aankoop van bedrijfsmiddelen",
    TRANSFER: "Overdracht",
    RETIREMENT_SUCCESSION: "Pensioen en bedrijfsopvolging",
    OTHER: "Overig",
  },
  de: {
    FIRST_ESTABLISHMENT: "Erstgründung",
    INVESTMENT: "Investition",
    LAND_ACQUISITION: "Erwerb von Betriebsmitteln",
    TRANSFER: "Übertragung",
    RETIREMENT_SUCCESSION: "Ruhestand und Nachfolge",
    OTHER: "Sonstiges",
  },
  fr: {
    FIRST_ESTABLISHMENT: "Première installation",
    INVESTMENT: "Investissement",
    LAND_ACQUISITION: "Acquisition de biens",
    TRANSFER: "Transmission",
    RETIREMENT_SUCCESSION: "Départ à la retraite et transmission",
    OTHER: "Autre",
  },
  pl: {
    FIRST_ESTABLISHMENT: "Rozpoczęcie działalności",
    INVESTMENT: "Inwestycje",
    LAND_ACQUISITION: "Nabycie majątku",
    TRANSFER: "Przekazanie",
    RETIREMENT_SUCCESSION: "Przejście na emeryturę i przekazanie działalności",
    OTHER: "Inne",
  },
  fi: {
    FIRST_ESTABLISHMENT: "Toiminnan aloittaminen",
    INVESTMENT: "Investointi",
    LAND_ACQUISITION: "Omaisuuden hankinta",
    TRANSFER: "Siirto",
    RETIREMENT_SUCCESSION: "Eläköityminen ja jatkaminen",
    OTHER: "Muu",
  },
  el: {
    FIRST_ESTABLISHMENT: "Πρώτη εγκατάσταση",
    INVESTMENT: "Επενδύσεις",
    TRANSFER: "Ανάληψη ή μεταβίβαση εκμετάλλευσης",
    RETIREMENT_SUCCESSION: "Συνταξιοδότηση και διαδοχή",
    OTHER: "Άλλος σκοπός",
    LAND_ACQUISITION: "Απόκτηση περιουσιακών στοιχείων",
  },
});

export const assetLabel = vocabulary<NonNullable<Resource["assetTypes"]>[number]>({
  en: {
    PLOTS: "Plots",
    WHOLE_HOLDINGS: "Complete operations",
  },
  es: {
    PLOTS: "Parcelas",
    WHOLE_HOLDINGS: "Actividades completas",
  },
  pt: {
    PLOTS: "Parcelas",
    WHOLE_HOLDINGS: "Atividades completas",
  },
  it: {
    PLOTS: "Appezzamenti",
    WHOLE_HOLDINGS: "Intere attività",
  },
  nl: {
    PLOTS: "Percelen",
    WHOLE_HOLDINGS: "Volledige bedrijven",
  },
  de: {
    PLOTS: "Flächen",
    WHOLE_HOLDINGS: "Ganze Betriebe",
  },
  fr: {
    PLOTS: "Parcelles",
    WHOLE_HOLDINGS: "Exploitations complètes",
  },
  pl: {
    PLOTS: "Działki",
    WHOLE_HOLDINGS: "Całe przedsiębiorstwa",
  },
  fi: {
    PLOTS: "Palstat",
    WHOLE_HOLDINGS: "Kokonaiset yritykset",
  },
  el: {
    PLOTS: "Αγροτεμάχια",
    WHOLE_HOLDINGS: "Ολόκληρες επιχειρήσεις",
  },
});

export const sectorLabel = vocabulary<NonNullable<Resource["sectors"]>[number]>({
  en: {
    AGRICULTURE: "Agriculture",
    LIVESTOCK: "Livestock",
    FORESTRY: "Forestry",
  },
  es: {
    AGRICULTURE: "Agricultura",
    LIVESTOCK: "Ganadería",
    FORESTRY: "Forestal",
  },
  pt: {
    AGRICULTURE: "Agricultura",
    LIVESTOCK: "Pecuária",
    FORESTRY: "Atividade florestal",
  },
  it: {
    AGRICULTURE: "Agricoltura",
    LIVESTOCK: "Allevamento",
    FORESTRY: "Silvicoltura",
  },
  nl: {
    AGRICULTURE: "Landbouw",
    LIVESTOCK: "Veehouderij",
    FORESTRY: "Bosbouw",
  },
  de: {
    AGRICULTURE: "Landwirtschaft",
    LIVESTOCK: "Tierhaltung",
    FORESTRY: "Forstwirtschaft",
  },
  fr: {
    AGRICULTURE: "Agriculture",
    LIVESTOCK: "Élevage",
    FORESTRY: "Sylviculture",
  },
  pl: {
    AGRICULTURE: "Rolnictwo",
    LIVESTOCK: "Hodowla zwierząt",
    FORESTRY: "Leśnictwo",
  },
  fi: {
    AGRICULTURE: "Maatalous",
    LIVESTOCK: "Kotieläintalous",
    FORESTRY: "Metsätalous",
  },
  el: {
    AGRICULTURE: "Γεωργία",
    LIVESTOCK: "Κτηνοτροφία",
    FORESTRY: "Δασοπονία",
  },
});

export const formatLabel = vocabulary<NonNullable<Resource["trainingFormats"]>[number]>({
  en: {
    IN_PERSON: "In person",
    ONLINE: "Online",
    HYBRID: "Hybrid",
    OTHER: "Other",
  },
  es: {
    IN_PERSON: "Presencial",
    ONLINE: "En línea",
    HYBRID: "Mixta",
    OTHER: "Otro",
  },
  pt: {
    IN_PERSON: "Presencial",
    ONLINE: "Em linha",
    HYBRID: "Mista",
    OTHER: "Outro",
  },
  it: {
    IN_PERSON: "In presenza",
    ONLINE: "Online",
    HYBRID: "Mista",
    OTHER: "Altro",
  },
  nl: {
    IN_PERSON: "Op locatie",
    ONLINE: "Online",
    HYBRID: "Hybride",
    OTHER: "Overig",
  },
  de: {
    IN_PERSON: "Vor Ort",
    ONLINE: "Online",
    HYBRID: "Hybrid",
    OTHER: "Sonstiges",
  },
  fr: {
    IN_PERSON: "En présentiel",
    ONLINE: "En ligne",
    HYBRID: "Hybride",
    OTHER: "Autre",
  },
  pl: {
    IN_PERSON: "Stacjonarnie",
    ONLINE: "Online",
    HYBRID: "Hybrydowo",
    OTHER: "Inna forma",
  },
  fi: {
    IN_PERSON: "Lähiopetus",
    ONLINE: "Verkossa",
    HYBRID: "Monimuoto",
    OTHER: "Muu",
  },
  el: {
    IN_PERSON: "Διά ζώσης",
    ONLINE: "Διαδικτυακή",
    HYBRID: "Μικτή",
    OTHER: "Άλλη μορφή",
  },
});

/** Who it is for, in the words somebody would use about themselves rather than about a beneficiary class. */
/**
 * A label that stands on its own — an option in a list of filters, a value in a table — starting with a
 * capital, as every language here writes the first word of a line. The words themselves stay as they
 * are: several of them are written to be read inside a sentence ("dirigido a jóvenes profesionales"),
 * where a capital in the middle would be the mistake instead.
 */
export const standing = (text: string, language: string): string => text.charAt(0).toLocaleUpperCase(language) + text.slice(1);

export const profileLabel = vocabulary<NonNullable<Resource["targetProfiles"]>[number]>({
  en: {
    YOUNG_FARMER: "Young professional",
    NEW_ENTRANT: "New or prospective professional",
    SUCCESSOR: "Successor",
    TRANSFEROR: "Transferor",
    LANDOWNER: "Owner",
    LAND_SEEKER: "Looking for assets",
    GENERAL: "Anyone",
  },
  es: {
    YOUNG_FARMER: "Joven profesional",
    NEW_ENTRANT: "Profesional nuevo o futuro",
    SUCCESSOR: "Persona sucesora",
    TRANSFEROR: "Persona cedente",
    LANDOWNER: "Titular",
    LAND_SEEKER: "Busca activos",
    GENERAL: "Cualquier persona",
  },
  pt: {
    YOUNG_FARMER: "Jovem profissional",
    NEW_ENTRANT: "Novo ou futuro profissional",
    SUCCESSOR: "Sucessor",
    TRANSFEROR: "Cedente",
    LANDOWNER: "Titular",
    LAND_SEEKER: "Quem procura bens",
    GENERAL: "Qualquer pessoa",
  },
  it: {
    YOUNG_FARMER: "Giovane professionista",
    NEW_ENTRANT: "Nuovo o futuro professionista",
    SUCCESSOR: "Chi subentra",
    TRANSFEROR: "Chi cede",
    LANDOWNER: "Proprietario",
    LAND_SEEKER: "Chi cerca beni",
    GENERAL: "Chiunque",
  },
  nl: {
    YOUNG_FARMER: "jonge beroepskracht",
    NEW_ENTRANT: "startende of aankomende beroepskracht",
    SUCCESSOR: "overnemer",
    TRANSFEROR: "overdrager",
    LANDOWNER: "eigenaar",
    LAND_SEEKER: "zoeker van bedrijfsmiddelen",
    GENERAL: "iedereen",
  },
  de: {
    YOUNG_FARMER: "junge Berufstätige",
    NEW_ENTRANT: "Berufseinsteigerinnen und Berufseinsteiger",
    SUCCESSOR: "Nachfolgerinnen und Nachfolger",
    TRANSFEROR: "Betriebsinhaberinnen und Betriebsinhaber, die ihren Betrieb übergeben",
    LANDOWNER: "Eigentümerinnen und Eigentümer",
    LAND_SEEKER: "Interessierte am Erwerb von Betriebsmitteln",
    GENERAL: "alle Interessierten",
  },
  fr: {
    YOUNG_FARMER: "jeunes professionnels",
    NEW_ENTRANT: "nouveaux ou futurs professionnels",
    SUCCESSOR: "repreneurs",
    TRANSFEROR: "cédants",
    LANDOWNER: "propriétaires",
    LAND_SEEKER: "personnes à la recherche de biens",
    GENERAL: "tout public",
  },
  pl: {
    YOUNG_FARMER: "Młody rybak lub hodowca",
    NEW_ENTRANT: "Osoba rozpoczynająca lub planująca działalność",
    SUCCESSOR: "Następca",
    TRANSFEROR: "Osoba przekazująca działalność",
    LANDOWNER: "Właściciel",
    LAND_SEEKER: "Osoba szukająca majątku do przejęcia",
    GENERAL: "Każdy",
  },
  fi: {
    YOUNG_FARMER: "Nuori ammattilainen",
    NEW_ENTRANT: "Uusi tai tuleva ammattilainen",
    SUCCESSOR: "Jatkaja",
    TRANSFEROR: "Luovuttaja",
    LANDOWNER: "Omistaja",
    LAND_SEEKER: "Omaisuutta etsivä",
    GENERAL: "Kuka tahansa",
  },
  el: {
    SUCCESSOR: "άτομο που αναλαμβάνει αγροτική εκμετάλλευση",
    TRANSFEROR: "άτομο που μεταβιβάζει αγροτική εκμετάλλευση",
    GENERAL: "οποιοσδήποτε",
    YOUNG_FARMER: "Νέος επαγγελματίας",
    NEW_ENTRANT: "Νέος ή μελλοντικός επαγγελματίας",
    LANDOWNER: "Ιδιοκτήτης",
    LAND_SEEKER: "Αναζητά περιουσιακά στοιχεία",
  },
});

/** What "anyone" becomes once the source has also named somebody: an addition, not the whole answer. */
const anyoneElse = vocabulary<"else">({
  en: { else: "anyone else" },
  es: { else: "cualquier otra persona" },
  pt: {
    else: "qualquer outra pessoa",
  },
  it: {
    else: "altre persone",
  },
  nl: {
    else: "alle anderen",
  },
  de: {
    else: "alle anderen Interessierten",
  },
  fr: {
    else: "toute autre personne",
  },
  pl: {
    else: "każda inna osoba",
  },
  fi: {
    else: "kuka tahansa muu",
  },
  el: {
    else: "οποιοσδήποτε άλλος",
  },
});

/**
 * Who a record is for, read out as one answer.
 *
 * A source can perfectly well open something to anyone and still say who it has in mind — courses open to
 * everybody over 18, with a note about who needs the certificate — and the data records both. Printed as a
 * flat list that ends in "anyone", that reads as a contradiction; printed as the named profiles and then
 * "anyone else", it reads as what the page actually said. Never narrower than the source is the rule the
 * data follows, and this is the sentence that keeps it true out loud.
 */
export function audience(profiles: readonly NonNullable<Resource["targetProfiles"]>[number][], language: string): string {
  const named = profiles.filter((profile) => profile !== "GENERAL").map((profile) => profileLabel(profile, language));
  if (named.length === 0) return profileLabel("GENERAL", language);
  return listIn(profiles.includes("GENERAL") ? [...named, anyoneElse("else", language)] : named, language);
}

/**
 * The state of an application period, which the data judges against the date its source was read and never
 * against today. The words say so: "was open", not "is open". A yearly edition cannot promise a reader
 * anything about this afternoon, and pretending otherwise is the one failure this project exists to avoid.
 */
export const callStateLabel = vocabulary<Call["state"]>({
  en: {
    UPCOMING: "Upcoming",
    OPEN: "Open",
    CLOSED: "Closed",
    NOT_PUBLISHED: "Not published",
  },
  es: {
    UPCOMING: "Próxima",
    OPEN: "Abierta",
    CLOSED: "Cerrada",
    NOT_PUBLISHED: "No publicada",
  },
  pt: {
    UPCOMING: "A abrir",
    OPEN: "Aberta",
    CLOSED: "Encerrada",
    NOT_PUBLISHED: "Por publicar",
  },
  it: {
    UPCOMING: "In arrivo",
    OPEN: "Aperto",
    CLOSED: "Chiuso",
    NOT_PUBLISHED: "Non pubblicato",
  },
  nl: {
    UPCOMING: "Binnenkort open",
    OPEN: "Open",
    CLOSED: "Gesloten",
    NOT_PUBLISHED: "Niet gepubliceerd",
  },
  de: {
    UPCOMING: "Bevorstehend",
    OPEN: "Offen",
    CLOSED: "Geschlossen",
    NOT_PUBLISHED: "Nicht veröffentlicht",
  },
  fr: {
    UPCOMING: "À venir",
    OPEN: "Ouvert",
    CLOSED: "Clos",
    NOT_PUBLISHED: "Non publié",
  },
  pl: {
    UPCOMING: "Nadchodzący",
    OPEN: "Otwarty",
    CLOSED: "Zamknięty",
    NOT_PUBLISHED: "Nieopublikowany",
  },
  fi: {
    UPCOMING: "Tulossa",
    OPEN: "Avoinna",
    CLOSED: "Päättynyt",
    NOT_PUBLISHED: "Ei julkaistu",
  },
  el: {
    UPCOMING: "Θα ανοίξει σύντομα",
    OPEN: "Ανοιχτή",
    CLOSED: "Κλειστή",
    NOT_PUBLISHED: "Δεν έχει δημοσιευτεί",
  },
});

export const channelLabel = vocabulary<ContactPoint["channel"]>({
  en: { EMAIL: "Email", PHONE: "Phone", FORM: "Form", OFFICE: "Office" },
  es: { EMAIL: "Correo", PHONE: "Teléfono", FORM: "Formulario", OFFICE: "Oficina" },
  pt: {
    EMAIL: "Email",
    PHONE: "Telefone",
    FORM: "Formulário",
    OFFICE: "Balcão",
  },
  it: {
    EMAIL: "Email",
    PHONE: "Telefono",
    FORM: "Modulo",
    OFFICE: "Ufficio",
  },
  nl: {
    EMAIL: "E-mail",
    PHONE: "Telefoon",
    FORM: "Formulier",
    OFFICE: "Kantoor",
  },
  de: {
    EMAIL: "E-Mail",
    PHONE: "Telefon",
    FORM: "Formular",
    OFFICE: "Geschäftsstelle",
  },
  fr: {
    EMAIL: "Courriel",
    PHONE: "Téléphone",
    FORM: "Formulaire",
    OFFICE: "Bureau",
  },
  pl: {
    EMAIL: "E-mail",
    PHONE: "Telefon",
    FORM: "Formularz",
    OFFICE: "Biuro",
  },
  fi: {
    EMAIL: "Sähköposti",
    PHONE: "Puhelin",
    FORM: "Lomake",
    OFFICE: "Toimipiste",
  },
  el: {
    EMAIL: "Email",
    PHONE: "Τηλέφωνο",
    FORM: "Φόρμα",
    OFFICE: "Γραφείο",
  },
});

/** What happened, as a thing that happened rather than as an event class. */
export const newsTypeLabel = vocabulary<NewsItem["type"]>({
  en: {
    ANNOUNCEMENT: "Announced",
    LAUNCH: "Started operating",
    CALL_OPENED: "A period opened",
    CALL_CLOSED: "A period closed",
    LAW_OR_REGULATION: "Rule published",
    CHANGE: "Changed",
    DISCONTINUATION: "Ended",
    FIGURE: "Figure published",
    OTHER: "Happened",
  },
  es: {
    ANNOUNCEMENT: "Anunciado",
    LAUNCH: "Empezó a funcionar",
    CALL_OPENED: "Se abrió un plazo",
    CALL_CLOSED: "Se cerró un plazo",
    LAW_OR_REGULATION: "Norma publicada",
    CHANGE: "Cambió",
    DISCONTINUATION: "Terminó",
    FIGURE: "Cifra publicada",
    OTHER: "Ocurrió",
  },
  pt: {
    ANNOUNCEMENT: "Anunciado",
    LAUNCH: "Entrou em funcionamento",
    CALL_OPENED: "Abriu um prazo",
    CALL_CLOSED: "Encerrou um prazo",
    LAW_OR_REGULATION: "Regra publicada",
    CHANGE: "Alterado",
    DISCONTINUATION: "Terminou",
    FIGURE: "Valor publicado",
    OTHER: "Ocorreu",
  },
  it: {
    ANNOUNCEMENT: "Annuncio",
    LAUNCH: "Avvio",
    CALL_OPENED: "Apertura del bando",
    CALL_CLOSED: "Chiusura del bando",
    LAW_OR_REGULATION: "Pubblicazione di una norma",
    CHANGE: "Modifica",
    DISCONTINUATION: "Cessazione",
    FIGURE: "Pubblicazione di un dato",
    OTHER: "Altro aggiornamento",
  },
  nl: {
    ANNOUNCEMENT: "Aangekondigd",
    LAUNCH: "Van start gegaan",
    CALL_OPENED: "Aanvraagperiode geopend",
    CALL_CLOSED: "Aanvraagperiode gesloten",
    LAW_OR_REGULATION: "Regel gepubliceerd",
    CHANGE: "Gewijzigd",
    DISCONTINUATION: "Beëindigd",
    FIGURE: "Cijfer gepubliceerd",
    OTHER: "Gebeurtenis",
  },
  de: {
    ANNOUNCEMENT: "Angekündigt",
    LAUNCH: "Gestartet",
    CALL_OPENED: "Antragsfrist begonnen",
    CALL_CLOSED: "Antragsfrist abgelaufen",
    LAW_OR_REGULATION: "Vorschrift veröffentlicht",
    CHANGE: "Geändert",
    DISCONTINUATION: "Beendet",
    FIGURE: "Kennzahl veröffentlicht",
    OTHER: "Ereignis",
  },
  fr: {
    ANNOUNCEMENT: "Annonce",
    LAUNCH: "Mise en service",
    CALL_OPENED: "Ouverture des candidatures",
    CALL_CLOSED: "Clôture des candidatures",
    LAW_OR_REGULATION: "Publication d’un texte",
    CHANGE: "Modification",
    DISCONTINUATION: "Arrêt",
    FIGURE: "Publication d’un chiffre",
    OTHER: "Autre événement",
  },
  pl: {
    ANNOUNCEMENT: "Ogłoszono",
    LAUNCH: "Uruchomiono",
    CALL_OPENED: "Otwarto nabór",
    CALL_CLOSED: "Zamknięto nabór",
    LAW_OR_REGULATION: "Opublikowano przepisy",
    CHANGE: "Wprowadzono zmianę",
    DISCONTINUATION: "Zakończono",
    FIGURE: "Opublikowano dane liczbowe",
    OTHER: "Wydarzenie",
  },
  fi: {
    ANNOUNCEMENT: "Ilmoitettu",
    LAUNCH: "Toiminta alkoi",
    CALL_OPENED: "Hakuaika alkoi",
    CALL_CLOSED: "Hakuaika päättyi",
    LAW_OR_REGULATION: "Sääntö julkaistu",
    CHANGE: "Muuttunut",
    DISCONTINUATION: "Päättynyt",
    FIGURE: "Luku julkaistu",
    OTHER: "Tapahtui",
  },
  el: {
    ANNOUNCEMENT: "Ανακοίνωση",
    LAUNCH: "Έναρξη λειτουργίας",
    CALL_OPENED: "Άνοιξε η περίοδος αιτήσεων",
    CALL_CLOSED: "Έληξε η περίοδος αιτήσεων",
    LAW_OR_REGULATION: "Δημοσίευση νομικής πράξης",
    CHANGE: "Αλλαγή",
    DISCONTINUATION: "Διακοπή",
    FIGURE: "Δημοσίευση αριθμητικού στοιχείου",
    OTHER: "Άλλο γεγονός",
  },
});

const UNITS = countedVocabulary<Metric["unit"]>({
  en: {
    EUR: ["euro", "euros"],
    HECTARES: ["hectare", "hectares"],
    PARCELS: ["plot", "plots"],
    OFFERS: ["offer", "offers"],
    PROPERTIES: ["property", "properties"],
    HOLDINGS: ["holding", "holdings"],
    PEOPLE: ["person", "people"],
    HOURS: ["hour", "hours"],
  },
  es: {
    EUR: ["euro", "euros"],
    HECTARES: ["hectárea", "hectáreas"],
    PARCELS: ["parcela", "parcelas"],
    OFFERS: ["oferta", "ofertas"],
    PROPERTIES: ["propiedad", "propiedades"],
    HOLDINGS: ["explotación", "explotaciones"],
    PEOPLE: ["persona", "personas"],
    HOURS: ["hora", "horas"],
  },
  pt: {
    EUR: ["euro", "euros"],
    HECTARES: ["hectare", "hectares"],
    PARCELS: ["parcela", "parcelas"],
    OFFERS: ["oferta", "ofertas"],
    PROPERTIES: ["propriedade", "propriedades"],
    HOLDINGS: ["exploração", "explorações"],
    PEOPLE: ["pessoa", "pessoas"],
    HOURS: ["hora", "horas"],
  },
  it: {
    EUR: ["euro", "euro"],
    HECTARES: ["ettaro", "ettari"],
    PARCELS: ["appezzamento", "appezzamenti"],
    OFFERS: ["offerta", "offerte"],
    PROPERTIES: ["immobile", "immobili"],
    HOLDINGS: ["attività", "attività"],
    PEOPLE: ["persona", "persone"],
    HOURS: ["ora", "ore"],
  },
  nl: {
    EUR: ["euro", "euro"],
    HECTARES: ["hectare", "hectare"],
    PARCELS: ["perceel", "percelen"],
    OFFERS: ["aanbod", "aanbiedingen"],
    PROPERTIES: ["eigendom", "eigendommen"],
    HOLDINGS: ["bedrijf", "bedrijven"],
    PEOPLE: ["persoon", "personen"],
    HOURS: ["uur", "uur"],
  },
  de: {
    EUR: ["Euro", "Euro"],
    HECTARES: ["Hektar", "Hektar"],
    PARCELS: ["Fläche", "Flächen"],
    OFFERS: ["Angebot", "Angebote"],
    PROPERTIES: ["Grundstück", "Grundstücke"],
    HOLDINGS: ["Betrieb", "Betriebe"],
    PEOPLE: ["Person", "Personen"],
    HOURS: ["Stunde", "Stunden"],
  },
  fr: {
    EUR: ["euro", "euros"],
    HECTARES: ["hectare", "hectares"],
    PARCELS: ["parcelle", "parcelles"],
    OFFERS: ["offre", "offres"],
    PROPERTIES: ["propriété", "propriétés"],
    HOLDINGS: ["exploitation", "exploitations"],
    PEOPLE: ["personne", "personnes"],
    HOURS: ["heure", "heures"],
  },
  pl: {
    EUR: ["euro", "euro", "euro"],
    HECTARES: ["hektar", "hektary", "hektarów"],
    PARCELS: ["działka", "działki", "działek"],
    OFFERS: ["oferta", "oferty", "ofert"],
    PROPERTIES: ["nieruchomość", "nieruchomości", "nieruchomości"],
    HOLDINGS: ["przedsiębiorstwo", "przedsiębiorstwa", "przedsiębiorstw"],
    PEOPLE: ["osoba", "osoby", "osób"],
    HOURS: ["godzina", "godziny", "godzin"],
  },
  fi: {
    EUR: ["euro", "euroa"],
    HECTARES: ["hehtaari", "hehtaaria"],
    PARCELS: ["palsta", "palstaa"],
    OFFERS: ["tarjous", "tarjousta"],
    PROPERTIES: ["kiinteistö", "kiinteistöä"],
    HOLDINGS: ["yritys", "yritystä"],
    PEOPLE: ["henkilö", "henkilöä"],
    HOURS: ["tunti", "tuntia"],
  },
  el: {
    EUR: ["ευρώ", "ευρώ"],
    HECTARES: ["εκτάριο", "εκτάρια"],
    PARCELS: ["αγροτεμάχιο", "αγροτεμάχια"],
    OFFERS: ["προσφορά", "προσφορές"],
    PROPERTIES: ["ακίνητο", "ακίνητα"],
    HOLDINGS: ["εκμετάλλευση", "εκμεταλλεύσεις"],
    PEOPLE: ["άτομο", "άτομα"],
    HOURS: ["ώρα", "ώρες"],
  },
});

/** A published figure with its unit, written the way the language writes both. */
export const quantity = (value: number, unit: Metric["unit"], language: string): string =>
  unit === "EUR" ? moneyIn(value, language) : UNITS(unit, value, language);

/**
 * The languages a resource is available in, named rather than coded. ISO 639-1 is an open list and this
 * table is not: it holds the languages of the territories this corpus covers, and throws for anything else
 * so that adding a country is a deliberate act rather than a page that prints "br" at somebody.
 */
const LANGUAGE_NAMES = {
  en: {
    ro: "Romanian",
    hu: "Hungarian",
    ca: "Catalan",
    de: "German",
    en: "English",
    es: "Spanish",
    eu: "Basque",
    fr: "French",
    gl: "Galician",
    it: "Italian",
    nl: "Dutch",
    pt: "Portuguese",
    el: "Greek",
    pl: "Polish",
    hr: "Croatian",
    ga: "Irish",
    fi: "Finnish",
    sv: "Swedish",
  },
  es: {
    ro: "rumano",
    hu: "húngaro",
    ca: "catalán",
    de: "alemán",
    en: "inglés",
    es: "español",
    eu: "euskera",
    fr: "francés",
    gl: "gallego",
    it: "italiano",
    nl: "neerlandés",
    pt: "portugués",
    el: "griego",
    pl: "polaco",
    hr: "croata",
    ga: "irlandés",
    fi: "finés",
    sv: "sueco",
  },
  pt: {
    ro: "romeno",
    hu: "húngaro",
    ca: "catalão",
    de: "alemão",
    en: "inglês",
    es: "espanhol",
    eu: "basco",
    fr: "francês",
    gl: "galego",
    it: "italiano",
    nl: "neerlandês",
    pt: "português",
    el: "grego",
    pl: "polaco",
    hr: "croata",
    ga: "irlandês",
    fi: "finlandês",
    sv: "sueco",
  },
  it: {
    ro: "Rumeno",
    hu: "Ungherese",
    ca: "Catalano",
    de: "Tedesco",
    en: "Inglese",
    es: "Spagnolo",
    eu: "Basco",
    fr: "Francese",
    gl: "Galiziano",
    it: "Italiano",
    nl: "Neerlandese",
    pt: "Portoghese",
    el: "Greco",
    pl: "Polacco",
    hr: "Croato",
    ga: "Irlandese",
    fi: "Finlandese",
    sv: "Svedese",
  },
  nl: {
    ro: "Roemeens",
    hu: "Hongaars",
    ca: "Catalaans",
    de: "Duits",
    en: "Engels",
    es: "Spaans",
    eu: "Baskisch",
    fr: "Frans",
    gl: "Galicisch",
    it: "Italiaans",
    nl: "Nederlands",
    pt: "Portugees",
    el: "Grieks",
    pl: "Pools",
    ga: "Iers",
    fi: "Fins",
    sv: "Zweeds",
  },
  de: {
    ro: "Rumänisch",
    hu: "Ungarisch",
    ca: "Katalanisch",
    de: "Deutsch",
    en: "Englisch",
    es: "Spanisch",
    eu: "Baskisch",
    fr: "Französisch",
    gl: "Galicisch",
    it: "Italienisch",
    nl: "Niederländisch",
    pt: "Portugiesisch",
    el: "Griechisch",
    pl: "Polnisch",
    hr: "Kroatisch",
    ga: "Irisch",
    fi: "Finnisch",
    sv: "Schwedisch",
  },
  fr: {
    ro: "roumain",
    hu: "hongrois",
    ca: "catalan",
    de: "allemand",
    en: "anglais",
    es: "espagnol",
    eu: "basque",
    fr: "français",
    gl: "galicien",
    it: "italien",
    nl: "néerlandais",
    pt: "portugais",
    el: "grec",
    pl: "polonais",
    hr: "croate",
    ga: "irlandais",
    fi: "finnois",
    sv: "suédois",
  },
  pl: {
    ro: "rumuński",
    hu: "węgierski",
    ca: "kataloński",
    de: "niemiecki",
    en: "angielski",
    es: "hiszpański",
    eu: "baskijski",
    fr: "francuski",
    gl: "galicyjski",
    it: "włoski",
    nl: "niderlandzki",
    pt: "portugalski",
    el: "grecki",
    pl: "polski",
    hr: "chorwacki",
    ga: "irlandzki",
    fi: "fiński",
    sv: "szwedzki",
  },
  fi: {
    ro: "romania",
    hu: "unkari",
    ca: "katalaani",
    de: "saksa",
    en: "englanti",
    es: "espanja",
    eu: "baski",
    fr: "ranska",
    gl: "galicia",
    it: "italia",
    nl: "hollanti",
    pt: "portugali",
    el: "kreikka",
    pl: "puola",
    hr: "kroatia",
    ga: "iiri",
    fi: "suomi",
    sv: "ruotsi",
  },
  el: {
    ro: "ρουμανικά",
    hu: "ουγγρικά",
    ca: "καταλανικά",
    de: "γερμανικά",
    en: "αγγλικά",
    es: "ισπανικά",
    eu: "βασκικά",
    fr: "γαλλικά",
    gl: "γαλικιανά",
    it: "ιταλικά",
    nl: "ολλανδικά",
    pt: "πορτογαλικά",
    el: "ελληνικά",
    pl: "πολωνικά",
    hr: "κροατικά",
    ga: "ιρλανδικά",
    fi: "φινλανδικά",
    sv: "σουηδικά",
  },
} as const satisfies Record<Language, Record<string, string>>;

export function languageName(code: string, language: string): string {
  const names: Record<string, string> = LANGUAGE_NAMES[asLanguage(language)];
  const name = names[code];
  if (name === undefined) {
    throw new Error(
      `no name for the language "${code}" in ${language}: add it to vocabulary.ts before publishing a resource offered in it`,
    );
  }
  return name;
}
