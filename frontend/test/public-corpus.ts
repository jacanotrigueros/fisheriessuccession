import { CURRENT_EDITION, loadSnapshots } from "../../src/editions.ts";
import { loadTerritories } from "../../src/territories.ts";
import { publicSnapshots } from "../src/lib/publication.ts";

const loaded = loadSnapshots({});
/** The edition the site publishes, which the repository declares and no folder name decides. */
export const current = CURRENT_EDITION;
export const published = publicSnapshots(loaded.snapshots.filter(({ data }) => data.edition === current));
export const publicCountryCodes = published.flatMap(({ data }) => (data.schemaId === "country-snapshot" ? [data.country] : []));
export const publicJurisdictions = Object.entries(loadTerritories().jurisdictions).filter(
  ([country]) => country === "EU" || publicCountryCodes.includes(country),
);
