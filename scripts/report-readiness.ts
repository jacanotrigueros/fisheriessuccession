/**
 * How far a new edition has got over the one before it: `npm run report:readiness -- <year> [<earlier year>]`.
 *
 * An edition is a new reading of every record, written territory by territory (`docs/edition-2027.md`).
 * This report says, from the files alone, where each territory stands and what is left, so the order of
 * the passes can be chosen and progress can be told without opening 200 files:
 *
 *   - how many records the earlier edition holds in each territory, and how many of them carry something
 *     that goes out of date (a call, a figure, or news about them): those need a full pass, and the rest
 *     are the candidates for a quick re-read;
 *   - how many calls were open or upcoming when they were read, which is what to read first;
 *   - how many reader questions those records leave open, because from 2027 a record goes out only when it
 *     answers each one or says its source is silent;
 *   - for the new edition, whether the territory has its file, how many records it holds and how many
 *     questions they still leave open.
 *
 * It reads no page and decides nothing. Whether a page still says what a record says is what the weekly
 * monitor reads (`docs/source-watch.md`), and whether a record is still true is the pass's to say.
 */
import { existsSync, readdirSync } from "node:fs";
import path from "node:path";

import { EDITIONS_DIR, insideEdition, loadSnapshots, type LoadedSnapshot } from "../src/editions.ts";
import { isEntryPoint, runMain } from "../src/paths.ts";
import { questionsOf } from "../src/reader-questions.ts";
import type { Resource } from "../src/types/edition.ts";

export type TerritoryReadiness = {
  /** The file's place inside an edition: `countries/es.json`. */
  file: string;
  /** Records of the earlier edition. */
  records: number;
  /** Records with a call, a figure or news about them: they say something that changes with time. */
  timeBound: number;
  /** Calls of the earlier edition that were OPEN or UPCOMING on the day they were read. */
  liveCalls: number;
  /** Records of the earlier edition that leave a reader's question open. */
  leavingOpen: number;
  /** The new edition has a file for this territory. */
  written: boolean;
  /** Records in the new file, and how many of them leave a question open. */
  newRecords: number;
  newLeavingOpen: number;
};

export type Readiness = {
  edition: string;
  earlier: string;
  territories: TerritoryReadiness[];
  /** Every file of the new edition that has no counterpart with records in the earlier one. */
  newOnly: TerritoryReadiness[];
};

/** Whether the record has a reader question open: the same count the validator makes from 2027. */
const leavesOpen = (resource: Resource): boolean => questionsOf(resource).open.length > 0;

/** The records an edition's news item names, wherever in the edition that news was written. */
function namedInNews(snapshots: readonly LoadedSnapshot[]): Set<string> {
  return new Set(snapshots.flatMap(({ data }) => data.news.flatMap((item) => item.resourceIds ?? [])));
}

export function readiness(
  earlier: readonly LoadedSnapshot[],
  edition: string,
  current: readonly LoadedSnapshot[],
  from: string,
): Readiness {
  const news = namedInNews(earlier);
  const written = new Map(current.map((snapshot) => [insideEdition(snapshot.file), snapshot]));
  const territories: TerritoryReadiness[] = [];
  const seen = new Set<string>();

  for (const { file, data } of earlier) {
    if (data.resources.length === 0) continue;
    const place = insideEdition(file);
    seen.add(place);
    const now = written.get(place);
    territories.push({
      file: place,
      records: data.resources.length,
      timeBound: data.resources.filter(
        (resource) => (resource.calls ?? []).length > 0 || (resource.metrics ?? []).length > 0 || news.has(resource.id),
      ).length,
      liveCalls: data.resources.reduce(
        (total, resource) => total + (resource.calls ?? []).filter(({ state }) => state === "OPEN" || state === "UPCOMING").length,
        0,
      ),
      leavingOpen: data.resources.filter(leavesOpen).length,
      written: now !== undefined,
      newRecords: now?.data.resources.length ?? 0,
      newLeavingOpen: now?.data.resources.filter(leavesOpen).length ?? 0,
    });
  }

  const newOnly = current
    .filter(({ file, data }) => !seen.has(insideEdition(file)) && data.resources.length > 0)
    .map(({ file, data }) => ({
      file: insideEdition(file),
      records: 0,
      timeBound: 0,
      liveCalls: 0,
      leavingOpen: 0,
      written: true,
      newRecords: data.resources.length,
      newLeavingOpen: data.resources.filter(leavesOpen).length,
    }));

  // Calls to read first, then the territories with most that goes out of date, then by name so the order is stable.
  territories.sort((a, b) => b.liveCalls - a.liveCalls || b.timeBound - a.timeBound || a.file.localeCompare(b.file));
  return { edition, earlier: from, territories, newOnly };
}

const sum = (rows: readonly TerritoryReadiness[], pick: (row: TerritoryReadiness) => number): number =>
  rows.reduce((total, row) => total + pick(row), 0);

export function renderReadiness(report: Readiness): string {
  const { edition, earlier, territories, newOnly } = report;
  const all = [...territories, ...newOnly];
  const total = sum(territories, (row) => row.records);
  const timeBound = sum(territories, (row) => row.timeBound);
  const done = territories.filter((row) => row.written);
  const lines = [
    `# Edition ${edition}: readiness over ${earlier}`,
    "",
    `The ${earlier} edition holds ${total} record(s) in ${territories.length} territory file(s) with records.`,
    "",
    "## Where it stands",
    "",
    `- Territories with their ${edition} file: ${done.length} of ${territories.length}.`,
    `- Records written in ${edition}: ${sum(all, (row) => row.newRecords)}, of which ${sum(all, (row) => row.newLeavingOpen)} still leave a reader question open.`,
    `- Records of ${earlier} with a call, a figure or news (a full pass): ${timeBound}. The other ${total - timeBound} are candidates for a quick re-read.`,
    `- Calls of ${earlier} open or upcoming when they were read: ${sum(territories, (row) => row.liveCalls)}.`,
    `- Records of ${earlier} that leave a reader question open, and would be refused from ${edition}: ${sum(territories, (row) => row.leavingOpen)} of ${total}.`,
    "",
    "## Order of the passes",
    "",
    "Territories with calls first, then the ones with most time-bound records.",
    "",
    `| Territory file | Records ${earlier} | Time-bound | Live calls | Open questions | File ${edition} | Records ${edition} | Open now |`,
    "| --- | ---: | ---: | ---: | ---: | --- | ---: | ---: |",
    ...territories.map(
      (row) =>
        `| ${row.file} | ${row.records} | ${row.timeBound} | ${row.liveCalls} | ${row.leavingOpen} | ${row.written ? "written" : "not yet"} | ${row.newRecords} | ${row.newLeavingOpen} |`,
    ),
  ];
  if (newOnly.length > 0) {
    lines.push(
      "",
      `## New in ${edition}, with no records in ${earlier}`,
      "",
      ...newOnly.map((row) => `- ${row.file}: ${row.newRecords} record(s)`),
    );
  }
  return `${lines.join("\n")}\n`;
}

/** The newest edition on disk older than `edition`, which is what a new one is read against. */
export function earlierEdition(editionsDir: string, edition: string): string | undefined {
  return readdirSync(editionsDir)
    .filter((name) => /^[0-9]{4}$/u.test(name) && name < edition)
    .toSorted()
    .at(-1);
}

if (isEntryPoint(import.meta.url)) {
  runMain(() => {
    const [edition, given, ...extra] = process.argv.slice(2);
    if (!edition || !/^[0-9]{4}$/u.test(edition) || extra.length > 0 || (given !== undefined && !/^[0-9]{4}$/u.test(given))) {
      console.error("usage: npm run --silent report:readiness -- <year> [<earlier year>]");
      return 2;
    }
    const from = given ?? earlierEdition(EDITIONS_DIR, edition);
    if (from === undefined) {
      console.error(`no edition older than ${edition} to read it against`);
      return 2;
    }
    const before = loadSnapshots({ edition: from });
    // An edition nobody has started has no folder yet, which is a starting point and not a failure.
    const now = existsSync(path.join(EDITIONS_DIR, edition)) ? loadSnapshots({ edition }) : { snapshots: [], problems: [] };
    const problems = [...before.problems, ...now.problems];
    // A file that cannot be read would make the report understate what is left.
    for (const problem of problems) console.error(`cannot report on ${problem.file}: ${problem.message}`);
    process.stdout.write(renderReadiness(readiness(before.snapshots, edition, now.snapshots, from)));
    return problems.length > 0 ? 1 : 0;
  });
}
