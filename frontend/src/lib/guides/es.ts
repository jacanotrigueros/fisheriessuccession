/** Spain's pages for leaving fishing or taking it over: the questions, and the words around them. */
import { reader, type Group, type Guide, type Overview, type Page } from "../handover.ts";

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
  ask("¿Se puede cambiar de puerto base tras cambiar de dueño?", "es-cambio-puerto-base", ["howToAccess", "Esta posibilidad se pide"]),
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
const ownerRecord = ask("Cambio de propietario", "es-cambio-propietario-buque");
const registryRecord = ask("Inscripción de la propiedad", "es-inscripcion-propiedad-buque");
const operatorRecord = ask("Cambio de armador", "es-cambio-armador-buque");
const licenceRecord = ask("Licencia de pesca", "es-licencia-comunitaria-pesca");
const quotaRecord = ask("Cuota y herencia", "es-cuota-unida-al-barco");
const portRecord = ask("Cambio de puerto base", "es-cambio-puerto-base");
const censusRecord = ask("Censos de la flota", "es-censos-de-flota");
const fleetRecord = ask("Registro de la Flota", "es-registro-flota-pesquera");
const galiciaRecord = ask("Permiso de Galicia", "galicia-permiso-explotacion-cambio-barco");

const vesselOverview: Overview = {
  title: "De un vistazo: qué hace falta y ante quién",
  columns: ["Qué", "Qué hace falta", "Ante quién, plazo y papeles"],
  rows: [
    {
      what: "Propiedad del barco",
      needs: "Comunicar e inscribir",
      detail:
        "Tras una venta o donación hay tres meses para comunicarlo a Marina Mercante: a la Dirección General si el barco mide seis metros o más entre perpendiculares, a la capitanía marítima si mide menos. Para que valga frente a terceros se inscribe en el Registro de Bienes Muebles. Las normas leídas no dicen cómo se hace en una herencia.",
      records: [ownerRecord, registryRecord],
    },
    {
      what: "Armador (quien explota el barco)",
      needs: "Actualizar el armador",
      detail:
        "Lista 3ª: se solicita al Ministerio de Agricultura, Pesca y Alimentación; según su sede, resuelve en tres meses y el silencio produce caducidad. Lista 4ª: a la comunidad autónoma del puerto base.",
      records: [operatorRecord],
    },
    {
      what: "Licencia de pesca",
      needs: "Vinculada al barco",
      detail:
        "No se transmite por separado. Si cambia el armador, el nuevo lo comunica al Ministerio. Comprar el barco no acredita por sí solo que se pueda faenar.",
      records: [licenceRecord],
    },
    {
      what: "Registro de Flota y censo",
      needs: "Estar en los dos",
      detail:
        "Para pescar, el barco necesita además estar de alta en el Registro General de la Flota Pesquera y en un censo por caladero y modalidad.",
      records: [fleetRecord, censusRecord],
    },
    {
      what: "Cuota",
      needs: "Depende de la asignación",
      detail:
        "La asignada a un barco pasa a otro con autorización del Ministerio. La de grupos de barcos no se transmite para siempre. La ley no describe un trámite propio para la herencia.",
      records: [quotaRecord],
    },
    {
      what: "Puerto base, si se quiere otro",
      needs: "Pedir autorización",
      detail:
        "Salvo excepciones, la mayoría de los desembarques del último año tienen que haber sido allí. Tras cambiar de dueño o armador hay seis meses para pedirlo sin ese requisito, en la comunidad de su domicilio social o fiscal y sin cambiar de caladero. Decide la comunidad autónoma; entre comunidades distintas, o en Ceuta y Melilla, la Dirección General de Ordenación Pesquera y Acuicultura.",
      records: [portRecord],
    },
    {
      what: "Galicia",
      needs: "Conformidad y autorización previas",
      detail:
        "El permiso de explotación solo pasa junto con el barco y con conformidad previa de la consejería de pesca; no se exige a los barcos que solo faenan en aguas exteriores. Si el barco mantiene puerto base en Galicia, cambiar de dueño necesita además su autorización previa.",
      records: [galiciaRecord],
    },
  ],
  afterTable: "De las demás comunidades no se ha revisado si exigen un permiso propio.",
  order: {
    title: "Qué va antes",
    steps: [
      {
        text: "En Galicia, la conformidad para que pase el permiso y la autorización para cambiar de dueño son previas.",
        record: galiciaRecord,
      },
      {
        text: "Marina Mercante anota la propiedad como definitiva cuando se acredita su inscripción registral (Real Decreto 1027/1989 y Ley 14/2014).",
        record: ownerRecord,
      },
      {
        text: "Si hay una cesión de uso, tiene que estar anotada en la hoja de asiento para pedir el cambio de armador.",
        record: operatorRecord,
      },
      { text: "El plazo de seis meses del puerto base cuenta desde el cambio en el Registro de Flota.", record: portRecord },
    ],
    rest: "No se ha encontrado un orden general para todos los trámites.",
  },
};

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
    overview: vesselOverview,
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
