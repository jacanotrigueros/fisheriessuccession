/**
 * `llms.txt`, written from the corpus at build time, so that the countries, languages and kinds of resource
 * it names are the ones the site really publishes. It states facts a reader can also find on the pages; it
 * gives no instructions to whoever reads it.
 */
import { writeFileSync } from "node:fs";
import path from "node:path";
import { siteUrl as SITE } from "../site.config.mjs";

const DIST = path.join(import.meta.dirname, "..", "dist");

// The corpus module expects the constant Vite replaces on the site; see scripts/sitemap.ts.
Object.assign(globalThis, { __REPOSITORY_ROOT__: path.join(import.meta.dirname, "..", "..") });
const { countryTerritories, currentEdition, href, languageOf, records } = await import("../src/lib/corpus.ts");
const { countryNameIn } = await import("../src/lib/language.ts");
const { kindBlurb, kindLabel } = await import("../src/lib/vocabulary.ts");

const PRODUCT = {
  name: "FisheriesSuccession",
  summary:
    "An independent, free directory of public resources for taking over or handing over professional fishing and aquaculture businesses in the European Union. Every record links to its source and says when it was read.",
  history: [],
  isNot: [
    "- It is not a marketplace, an advisory service or an application portal. It does not handle applications,",
    "  transfer licences or decide whether anyone meets a condition.",
    "- Check every resource with the responsible authority. A call's status is what its source said on the date shown.",
    "- Recreational fishing is excluded.",
  ],
  pages: [
    ["Search the directory", "/search/"],
    ["Spain, in Spanish: handing over or inheriting a fishing boat, shellfish licence, raft or fish farm, with sources", "/es/"],
    ["Spain, in Spanish: handing over or inheriting a fishing boat", "/es/traspasar-un-barco-de-pesca/"],
    ["Spain, in Spanish: whether a shellfish gathering licence can be transferred", "/es/traspasar-permiso-de-marisqueo/"],
    ["Spain, in Spanish: handing over or inheriting a mussel raft or marine farm", "/es/traspasar-una-batea/"],
    ["Spain, in Spanish: handing over or inheriting a fish farm", "/es/traspasar-una-piscifactoria/"],
    ["Spain, in Spanish: retiring from the sea and withdrawing a fishing boat", "/es/jubilarse-y-retirar-un-barco/"],
    ["Spain, in Spanish: a boat's fishing quota, how to look it up, lend it and transfer it, with sources", "/es/cuotas-de-pesca/"],
    ["Netherlands, in Dutch: buying, selling or taking over a fishing vessel, with sources", "/nl/vissersschip-overnemen/"],
    ["Netherlands, in Dutch: taking over professional inland fishing, its permits and fishing rights", "/nl/binnenvisserij-overnemen/"],
    ["Netherlands, in Dutch: taking over a fish or shellfish farm", "/nl/aquacultuurbedrijf-overnemen/"],
    ["Italy, in Italian: buying, selling or inheriting a fishing vessel, with sources", "/it/comprare-o-ereditare-un-peschereccio/"],
    ["Italy, in Italian: taking over a maritime state concession used for aquaculture", "/it/subingresso-concessione-acquacoltura/"],
  ],
};

const languageName = new Intl.DisplayNames(["en"], { type: "language" });
const kinds = [...new Set(records().map(({ resource }) => resource.kind))];
const countries = countryTerritories()
  .map((territory) => ({
    name: countryNameIn(territory.layer.level === "EU" ? "" : territory.layer.country, "en"),
    language: languageName.of(languageOf(territory)) ?? languageOf(territory),
    url: SITE + href(territory.layer),
  }))
  .toSorted((a, b) => a.name.localeCompare(b.name, "en"));
const languages = [...new Set(["English", ...countries.map(({ language }) => language)])].toSorted();
const host = new URL(SITE).host;

const text = [
  `# ${PRODUCT.name}`,
  "",
  `> ${PRODUCT.summary}`,
  "",
  "## Who is behind it",
  "",
  "- Maintained by José Antonio Cano Trigueros, a software developer, as a personal project.",
  "- It is not an official service, not a European Union project, and does not represent the administrations or",
  "  organisations it links to.",
  ...PRODUCT.history,
  "",
  "## What the site contains",
  "",
  `A record for each public resource: what it is, who runs it, who it is for, how to reach it, the status and dates`,
  `published by its source, and links to the sources read, with the date of each reading. Edition ${currentEdition}.`,
  "",
  "Kinds of resource:",
  "",
  ...kinds.map((kind) => `- ${kindLabel(kind, "en")}: ${kindBlurb(kind, "en")}`),
  "",
  "## Countries covered",
  "",
  `${countries.length} countries of the European Union, and the resources of the European Union itself.`,
  "",
  ...countries.map(({ name, language, url }) => `- [${name}](${url}): in ${language}`),
  `- [European Union](${SITE}/eu/): in English`,
  "",
  "## Languages",
  "",
  `The European pages are in English. Each country's section is in that country's language: ${languages.join(", ")}.`,
  "A country section is not a translation of another country's.",
  "",
  "## Cost",
  "",
  "- The directory is free and will stay free. Reading it needs no account or payment.",
  "- An organisation that gives permission to publish its material will never be charged for it.",
  "",
  "## What it is not",
  "",
  ...PRODUCT.isNot,
  "",
  "## Open data",
  "",
  `- [Records as JSON, one file per country](${SITE}/data/): the same records the pages hold, with the address of each, its sources and the dates they were read. Quotations are on the pages, not in the files.`,
  `- [List of the files](${SITE}/data/manifest.json): every file, its territory and the number of records in it.`,
  "",
  "## Reuse, corrections and removal",
  "",
  "- The directory's own descriptions, selection and organisation are under CC BY 4.0. Quotations and linked",
  "  material keep their own rights.",
  `- Ask for a correction or for an organisation's removal: ${SITE}/report/`,
  "- A request to remove material or to withdraw a permission is checked first: it must come from someone",
  "  responsible for that organisation. Once confirmed, the material is removed within 7 days.",
  `- Contact: contact@${host}`,
  "",
  "## Pages",
  "",
  `- [About the project, method, licence and privacy](${SITE}/about/)`,
  ...PRODUCT.pages.map(([label, page]) => `- [${label}](${SITE}${page})`),
  `- [All pages](${SITE}/sitemap.xml)`,
  "",
].join("\n");

writeFileSync(path.join(DIST, "llms.txt"), text, "utf8");
console.log(`llms.txt: ${countries.length} countries, ${kinds.length} kinds of resource.`);
