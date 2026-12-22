/** Spain's pages for leaving fishing or taking it over: the questions, and the words around them. */
import { reader, type Group, type Guide, type Page } from "../handover.ts";

const { territory, regions, ask, unreviewed } = reader("ES");

/** The regions on the sea: a page about the sea names only these as having nothing on it. */
const COASTAL = new Set([
  "andalucia",
  "asturias",
  "canarias",
  "cantabria",
  "cataluna",
  "ceuta",
  "comunitat-valenciana",
  "galicia",
  "illes-balears",
  "melilla",
  "pais-vasco",
  "region-de-murcia",
]);
const coastal = regions.filter(({ data }) => data.schemaId === "regional-snapshot" && COASTAL.has(data.region));

const inherited = ask("¿Qué pasa con la cuota si muere el dueño?", "es-cuota-unida-al-barco", ["notes", "La ley no describe"]);
const boatInherited = [
  ask("¿Qué trámites hay al heredar un barco de pesca?", "es-inscripcion-propiedad-buque", ["notes", "Las normas leídas"]),
  inherited,
];
const boatOwnership = [
  ask("¿Cómo se cambia la titularidad de un barco de pesca al comprarlo?", "es-cambio-propietario-buque", [
    "whoCanUseIt",
    "Las fuentes leídas",
  ]),
  ask("¿Cómo se cambia el armador de un barco?", "es-cambio-armador-buque", ["whoCanUseIt", "Para los de la lista"]),
  ask("¿La licencia de pesca pasa con el barco?", "es-licencia-comunitaria-pesca"),
];
const inactive = ["howToAccess", "Para recuperarlo"] as const;
const boatState = [
  ask("¿Qué pasa si el barco deja de faenar?", "es-baja-flota-inactividad", [...inactive]),
  ask("¿Se puede cambiar de puerto base tras cambiar de dueño?", "es-cambio-puerto-base", ["howToAccess", "Se solicita en los seis"]),
  ask("¿Se puede cambiar un barco de censo o de modalidad?", "es-cambio-de-censo", ["whoCanUseIt", "No se autoriza"]),
];
const boatByRegion = [
  ask("En Galicia, ¿el permiso de explotación pasa con el barco?", "galicia-permiso-explotacion-cambio-barco", [
    "notes",
    "Comprar el barco",
  ]),
];
const shellfish = [
  ask("¿Se puede traspasar el permiso de marisqueo a pie en Galicia?", "galicia-permiso-marisqueo-pie"),
  ask(
    "¿Cómo se consigue un permiso propio de marisqueo a pie en Galicia?",
    "galicia-permiso-marisqueo-pie",
    ["whoCanUseIt", "Personas físicas"],
    "howToAccess",
  ),
  ask("¿Se puede pasar a otra persona la licencia de marisqueo en Asturias?", "asturias-licencia-marisqueo-pie"),
  ask("¿Se traspasa la licencia de marisqueo a pie en Cantabria?", "cantabria-licencia-marisqueo-pie"),
  ask("¿Se transmite la licencia de marisqueo sin barco en Cataluña?", "cataluna-licencia-marisqueo-continental"),
  ask("¿Es transferible la licencia de marisqueo en las Illes Balears?", "illes-balears-licencia-marisqueo"),
];
const sea = [
  ask("¿Se puede heredar o vender una batea en Galicia?", "galicia-transmision-bateas", ["howToAccess", "En una herencia"]),
  ask("¿Cómo se traspasa un cultivo marino en Andalucía?", "andalucia-traspaso-cultivos-marinos", ["notes", "El traspaso solo vale"]),
  ask("¿Se puede heredar un cultivo marino en la Región de Murcia?", "region-de-murcia-traspaso-cultivos-marinos", [
    "howToAccess",
    "En una herencia",
  ]),
  ask("¿Cómo cambia de titular un cultivo marino en Cantabria?", "cantabria-cambio-titular-acuicultura", ["howToAccess", "Si en un mes"]),
  ask("¿Se puede heredar un cultivo marino en Cataluña?", "cataluna-herencia-acuicultura", ["howToAccess", "Los herederos"]),
];
const water = [
  ask("¿Qué plazo hay para cambiar la concesión de agua de una piscifactoría?", "es-transferencia-concesion-aguas", [
    "howToAccess",
    "El plazo es de un año",
  ]),
  ask("¿Hay que comunicar el cambio de titular al registro de explotaciones?", "es-registro-explotacion-acuicola", [
    "notes",
    "Comunicar el cambio",
  ]),
];
const farm = [
  ask("¿Cómo se traspasa un cultivo marino en Andalucía?", "andalucia-traspaso-cultivos-marinos", ["notes", "El traspaso solo vale"]),
  ask("¿Se puede heredar un cultivo marino en la Región de Murcia?", "region-de-murcia-traspaso-cultivos-marinos", [
    "howToAccess",
    "En una herencia",
  ]),
  ask("¿Cómo cambia de titular un establecimiento de acuicultura en Cantabria?", "cantabria-cambio-titular-acuicultura", [
    "howToAccess",
    "Si en un mes",
  ]),
  ask("¿Se puede heredar una piscifactoría en Cataluña?", "cataluna-herencia-acuicultura", ["howToAccess", "Los herederos"]),
  ask("¿Cómo se tramita el cambio de titular en Cataluña?", "cataluna-cambio-titular-cultivos-acuicolas"),
  ask("¿Cómo se cambia el titular en el registro de la Comunidad de Madrid?", "comunidad-de-madrid-cambio-titular-acuicultura", [
    "notes",
    "El cambio en el registro",
  ]),
  ask("¿Puede perderse una autorización de acuicultura en Extremadura?", "extremadura-autorizacion-acuicultura"),
];
const retiring = [
  ask("¿Puede jubilarse antes un pescador o un mariscador?", "es-jubilacion-regimen-mar", ["whoCanUseIt", "No se aplica"]),
  ask("¿Hay ayuda por retirar un barco de pesca?", "es-paralizacion-definitiva-ayuda", ["whoCanUseIt", "El barco debe"]),
  ask("¿Qué pasa si dejo de usar mi barco de pesca?", "es-baja-flota-inactividad", [...inactive]),
];

const quotaGroups: Group[] = [
  {
    id: "consultar",
    title: "Saber cuánta cuota tiene",
    items: [
      ask("¿En qué censo está un barco?", "es-censos-de-flota"),
      ask("¿Dónde se ven los datos de un barco?", "es-registro-flota-pesquera"),
      ask("¿Dónde puedo consultar las cuotas asignadas a un barco de pesca?", "es-cuota-asignada-por-barco"),
      ask("¿Cómo se consulta la cuota disponible de un barco en Gestcuotas?", "es-gestcuotas", ["notes", "La página del Ministerio"]),
    ],
  },
  {
    id: "herencia",
    title: "Heredar o comprar un barco con cuotas",
    items: [inherited, ask("¿Se pierde la cuota si el barco no pesca?", "es-posibilidades-no-utilizadas", ["notes", "La ley prevé"])],
  },
  {
    id: "cierres",
    title: "Saber si la pesquería está cerrada",
    items: [ask("¿Cómo sé si una pesquería está cerrada?", "es-cierre-pesquerias", ["notes", "El cierre preventivo"])],
  },
  {
    id: "ceder",
    title: "Cederla por un tiempo",
    items: [ask("¿Se puede ceder la cuota por un tiempo?", "es-transmision-temporal-posibilidades", ["notes", "Un barco en baja"])],
  },
  {
    id: "traspasar",
    title: "Traspasarla para siempre",
    items: [
      ask("¿Se puede traspasar la cuota para siempre?", "es-traspaso-posibilidades-pesca", ["notes", "Cada pesquería puede"]),
      ask("¿Existe una reserva de cuotas para barcos sin actividad suficiente?", "es-entrada-pesqueria-reserva"),
    ],
  },
];

const pages: Page[] = [
  {
    slug: "traspasar-un-barco-de-pesca",
    hint: "Propiedad, armador y licencia",
    linkText: "Comprar, vender o heredar un barco de pesca",
    metaTitle: "Comprar, vender o heredar un barco de pesca en España",
    title: "Comprar, vender o heredar un barco de pesca",
    description:
      "Qué cambia al comprar o heredar un barco de pesca en España: propiedad, armador, licencia, cuotas y trámites administrativos.",
    lead: "La propiedad del barco, el armador, la licencia de pesca y las cuotas son cosas distintas. Comprar o heredar el barco no acredita por sí solo que se pueda faenar.",
    groups: [
      { id: "heredar", title: "Heredar un barco", items: boatInherited },
      { id: "propiedad", title: "Propiedad y licencia", items: boatOwnership },
      { id: "situacion", title: "Situación del barco", items: boatState },
      { id: "autonomico", title: "Según tu comunidad", items: boatByRegion, byRegion: true },
    ],
    related: ["cuotas-de-pesca", "jubilarse-y-retirar-un-barco"],
    pending: unreviewed(coastal, boatByRegion),
  },
  {
    slug: "traspasar-permiso-de-marisqueo",
    hint: "Traspaso y cómo conseguirlo",
    linkText: "Permiso de marisqueo a pie",
    metaTitle: "Traspaso del permiso de marisqueo a pie: Galicia y más",
    title: "¿Se puede traspasar el permiso de marisqueo a pie?",
    description:
      "Si el permiso o la licencia de marisqueo a pie se puede traspasar en Galicia, Asturias, Cantabria, Cataluña y las Illes Balears.",
    lead: "En Galicia, Cantabria, Cataluña y las Illes Balears no se traspasa: quien quiera continuar necesita el suyo.",
    groups: [{ id: "comunidades", items: shellfish, byRegion: true }],
    related: ["jubilarse-y-retirar-un-barco"],
    pending: unreviewed(coastal, shellfish),
  },
  {
    slug: "traspasar-una-batea",
    hint: "Concesiones y cultivos marinos",
    linkText: "Traspasar o heredar una batea",
    metaTitle: "Traspasar o heredar una batea en Galicia o un cultivo marino",
    title: "Traspasar o heredar una batea o un cultivo marino",
    description:
      "Traspaso y herencia de bateas y cultivos marinos en Galicia, Andalucía, Cantabria, Cataluña y la Región de Murcia, con fuentes.",
    lead: "En una herencia hay plazos: en Galicia y en la Región de Murcia, tres meses para comunicarlo.",
    groups: [{ id: "comunidades", items: sea, byRegion: true }],
    related: ["traspasar-una-piscifactoria"],
    pending: unreviewed(coastal, sea),
  },
  {
    slug: "traspasar-una-piscifactoria",
    hint: "Agua, registro y autorizaciones",
    linkText: "Traspasar o heredar una piscifactoría",
    metaTitle: "Traspasar o heredar una piscifactoría en España",
    title: "Traspasar o heredar una piscifactoría",
    description: "Concesión de agua, registro de explotaciones y autorización de acuicultura al cambiar el titular de una piscifactoría.",
    lead: "Al comprar o heredar una piscifactoría pueden intervenir tres procedimientos distintos: la concesión de agua, la autorización de acuicultura y el registro de explotaciones. La autorización depende de la comunidad.",
    groups: [
      { id: "estatal", title: "En toda España", items: water },
      { id: "autonomico", title: "Según tu comunidad", items: farm, byRegion: true },
    ],
    related: ["traspasar-una-batea"],
    pending: unreviewed(regions, farm),
    missing: "No se han revisado las obligaciones sanitarias.",
  },
  {
    slug: "jubilarse-y-retirar-un-barco",
    hint: "Edad de jubilación y ayudas",
    linkText: "Jubilación y retirada de un barco",
    metaTitle: "Jubilación de pescadores y ayudas por retirar un barco",
    title: "Jubilarse en el mar y retirar un barco de pesca",
    description: "Jubilación anticipada en el Régimen del Mar, baja de un barco y ayuda por paralización definitiva, con sus condiciones.",
    lead: "Jubilarse, dar de baja un barco y cobrar una ayuda son tres cosas distintas.",
    groups: [{ id: "preguntas", items: retiring }],
    related: ["traspasar-un-barco-de-pesca", "cuotas-de-pesca"],
    pending: [],
    missing: "La cuantía de la pensión no se ha revisado. Esta página no dice si hay alguna convocatoria de ayuda abierta.",
  },
  {
    slug: "cuotas-de-pesca",
    linkText: "Cuotas de pesca de un barco",
    hint: "Consulta, cesión y transmisión",
    metaTitle: "Cómo consultar y traspasar cuotas de pesca de un barco",
    title: "Cuotas de pesca de un barco en España",
    description:
      "Dónde consultar las cuotas asignadas a un barco de pesca, conocer su consumo, cederlas, traspasarlas y cuándo pueden perderse.",
    lead: "Cuánta tiene, cómo se cede o se traspasa y cuándo se pierde.",
    groups: quotaGroups,
    related: ["traspasar-un-barco-de-pesca"],
    pending: [],
    uncovered: "Las toneladas nacionales, las reglas propias de cada pesquería, las repartidas por días de pesca y las cuotas autonómicas.",
  },
];

const help = ask("¿Dónde preguntar?", "es-secretariado-relevo-pesca");

export const spainGuide: Guide = {
  country: "ES",
  language: "es",
  officialName: territory.data.officialName,
  pages,
  help: help.resource.name,
  words: {
    sectionTitle: "Traspasar o heredar en la pesca y la acuicultura",
    navLabel: "Traspasar o heredar",
    regionsNav: "Por comunidad",
    nationalNav: "Ámbito estatal",
    askBefore: "Para preguntar está el",
    askAfter: ", que figura en los",
    askLink: "recursos de ámbito estatal",
    notCovered:
      "No cubrimos precios, impuestos ni compradores, ni los límites de tamaño, potencia y capturas de cada barco. De la pesca profesional en ríos y embalses solo se recoge la licencia de Cataluña. Las reglas autonómicas son parciales: que falte una comunidad no significa que no tenga norma.",
    openLine: "Abre cada pregunta para consultar su ficha y las fuentes originales.",
    pendingSummary: "Comunidades sin información en esta página",
    pendingNote: "Que falten aquí no significa que no tengan normas o trámites.",
    uncoveredTitle: "Lo que no cubrimos",
    related: "Relacionado",
    everything: "Todas las actividades y dónde preguntar",
    recordQuestions: "Preguntas relacionadas",
    source: "Fuente",
    readOn: "Leída el",
  },
};
