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
  fr: {
    ACTIVE: "Ressource active",
    ANNOUNCED_NOT_OPERATING: "Ressource annoncée, mise en service à venir",
    HISTORICAL: "Ressource historique",
    DISCONTINUED: "Ressource arrêtée",
    UNKNOWN: "Statut non confirmé",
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
  fr: {
    EU: "Union européenne",
    NATIONAL: "National",
    REGIONAL: "Régional",
    SUBREGIONAL: "Infrarégional",
    LOCAL: "Local",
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
  fr: {
    NOT_STARTED: "Recherche à lancer",
    PARTIAL: "Vérification partielle des sources",
    SEARCHED: "Recherche documentée terminée",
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
  fr: {
    PUBLIC: "Organisme public",
    NONPROFIT: "Organisme à but non lucratif",
    PRIVATE: "Entreprise privée",
    MIXED: "Organismes publics et privés",
    UNKNOWN: "Non précisé par les sources",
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
  fr: {
    FREE: "Gratuit",
    FEE_REQUIRED: "Payant",
    NOT_APPLICABLE: "Sans objet",
    UNKNOWN: "Non documenté",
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
  fr: {
    GRANT: "Subvention",
    LOAN: "Prêt",
    GUARANTEE: "Garantie",
    INTEREST_SUBSIDY: "Bonification d’intérêts",
    OTHER: "Autre",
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
  fr: {
    FIRST_ESTABLISHMENT: "Première installation",
    INVESTMENT: "Investissement",
    LAND_ACQUISITION: "Acquisition de biens",
    TRANSFER: "Transmission",
    RETIREMENT_SUCCESSION: "Départ à la retraite et transmission",
    OTHER: "Autre",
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
  fr: {
    PLOTS: "Parcelles",
    WHOLE_HOLDINGS: "Exploitations complètes",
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
  fr: {
    AGRICULTURE: "Agriculture",
    LIVESTOCK: "Élevage",
    FORESTRY: "Sylviculture",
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
  fr: {
    IN_PERSON: "En présentiel",
    ONLINE: "En ligne",
    HYBRID: "Hybride",
    OTHER: "Autre",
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
  fr: {
    YOUNG_FARMER: "jeunes professionnels",
    NEW_ENTRANT: "nouveaux ou futurs professionnels",
    SUCCESSOR: "repreneurs",
    TRANSFEROR: "cédants",
    LANDOWNER: "propriétaires",
    LAND_SEEKER: "personnes à la recherche de biens",
    GENERAL: "tout public",
  },
});

/** What "anyone" becomes once the source has also named somebody: an addition, not the whole answer. */
const anyoneElse = vocabulary<"else">({
  en: { else: "anyone else" },
  es: { else: "cualquier otra persona" },
  pt: {
    else: "qualquer outra pessoa",
  },
  fr: {
    else: "toute autre personne",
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
  fr: {
    UPCOMING: "À venir",
    OPEN: "Ouvert",
    CLOSED: "Clos",
    NOT_PUBLISHED: "Non publié",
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
  fr: {
    EMAIL: "Courriel",
    PHONE: "Téléphone",
    FORM: "Formulaire",
    OFFICE: "Bureau",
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
