/**
 * What an edition written ahead of its publication may and may not do (decisions/101).
 *
 * 2027 will exist on `develop` for weeks as a few files among a full 2026, and the gate has to behave for
 * that half-written state as it will for the finished one: say nothing about territories nobody has
 * reached, say everything about the ones that were, and never let the site pick the new year up early.
 */
import assert from "node:assert/strict";
import { existsSync, mkdirSync, mkdtempSync, readdirSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { test } from "node:test";

import { CURRENT_EDITION, EDITIONS_DIR, isInPreparation, loadSnapshots } from "../src/editions.ts";
import type { EditionSnapshot } from "../src/types/edition.ts";
import { validateEditions } from "../src/validate.ts";
import {
  FAKE_COUNTRY_FILE,
  FAKE_EDITION_FILE,
  fakeCountryEdition,
  fakeEdition,
  fakeResource,
  fakeSource,
  fakeTerritories,
} from "./fixtures.ts";

const TODAY = "2027-02-01";

/** A repository of its own for one test, so it never judges what the project holds that day. */
function repository(files: Array<[string, EditionSnapshot]>): { editionsDir: string; researchDir: string; territoriesFile: string } {
  const root = mkdtempSync(path.join(tmpdir(), "fisheriessuccession-preparation-"));
  const territoriesFile = path.join(root, "territories.json");
  writeFileSync(territoriesFile, JSON.stringify(fakeTerritories()));
  const editionsDir = path.join(root, "editions");
  const researchDir = path.join(root, "research");
  mkdirSync(researchDir, { recursive: true });
  for (const [file, data] of files) {
    const target = path.join(editionsDir, file);
    mkdirSync(path.dirname(target), { recursive: true });
    writeFileSync(target, JSON.stringify(data));
  }
  return { editionsDir, researchDir, territoriesFile };
}

const messages = (findings: Array<{ file: string; message: string }>): string => findings.map((finding) => finding.message).join(" | ");

/** North Isle in 2027, read on a day of that year, answering every question its record has to answer. */
const northIsle2027 = (overrides: Partial<Parameters<typeof fakeEdition>[0]> = {}): EditionSnapshot =>
  fakeEdition({
    edition: "2027",
    published: TODAY,
    resources: [
      fakeResource({
        kind: "OFFICIAL_PORTAL",
        howToAccess: "Search the portal for the land bank of North Isle.",
        sources: [fakeSource({ consultedOn: "2027-01-12" })],
      }),
    ],
    ...overrides,
  });

const FILE_2027 = FAKE_EDITION_FILE.replace("2026/", "2027/");

test("the edition the site publishes is declared, and its files are there", () => {
  assert.match(CURRENT_EDITION, /^[0-9]{4}$/u, "an edition is a year");
  assert.ok(
    existsSync(path.join(EDITIONS_DIR, CURRENT_EDITION, "eu.json")),
    `${CURRENT_EDITION}/eu.json: the declared edition has no European layer`,
  );
  const loaded = loadSnapshots({ edition: CURRENT_EDITION });
  assert.deepEqual(loaded.problems, [], "the declared edition has to load whole before the site can show it");
  assert.ok(loaded.snapshots.length > 0);
});

test("a folder newer than the declared edition is one in preparation, and no older one is", () => {
  assert.equal(isInPreparation("2027", "2026"), true);
  assert.equal(isInPreparation("2026", "2026"), false);
  assert.equal(isInPreparation("2025", "2026"), false);
  const folders = readdirSync(EDITIONS_DIR).filter((name) => /^[0-9]{4}$/u.test(name));
  assert.ok(folders.includes(CURRENT_EDITION), "the declared edition has no folder");
  // Nothing may be newer than the declaration AND unrecognised: every folder is an edition the loader reads.
  for (const folder of folders) assert.deepEqual(loadSnapshots({ edition: folder }).problems, [], `${folder} does not load`);
});

test("a half-written edition says nothing about the territories nobody has reached", () => {
  // Only North Isle has its 2027 file: the country above it, and every other territory, is still to be read.
  const { editionsDir, researchDir, territoriesFile } = repository([
    [FAKE_COUNTRY_FILE, fakeCountryEdition()],
    [FAKE_EDITION_FILE, fakeEdition()],
    [FILE_2027, northIsle2027()],
  ]);
  const result = validateEditions({ editionsDir, researchDir, territoriesFile, today: TODAY });
  assert.deepEqual(result.errors, [], messages(result.errors));
  assert.deepEqual(
    result.warnings,
    [],
    "The country has no 2027 file yet, so its record has not vanished: nobody has read it again. " + messages(result.warnings),
  );
});

test("a territory that was written does answer for the records it dropped", () => {
  const { editionsDir, researchDir, territoriesFile } = repository([
    [FAKE_COUNTRY_FILE, fakeCountryEdition()],
    [FAKE_EDITION_FILE, fakeEdition()],
    [FILE_2027, northIsle2027({ resources: [], coverage: { status: "NOT_STARTED", note: "Not read yet.", methods: [] }, limitations: [] })],
  ]);
  const result = validateEditions({ editionsDir, researchDir, territoriesFile, today: TODAY });
  assert.deepEqual(result.errors, [], messages(result.errors));
  assert.match(
    messages(result.warnings),
    /resource "north-isle-land-bank" is in edition 2026 and not in 2027: keep its id, with status DISCONTINUED or HISTORICAL/u,
    "a file that exists and lost the record is the continuity break the warning is for",
  );
});

test("a record written for 2027 that keeps its id and answers its questions is clean", () => {
  const { editionsDir, researchDir, territoriesFile } = repository([
    [FAKE_COUNTRY_FILE, fakeCountryEdition()],
    [FAKE_EDITION_FILE, fakeEdition()],
    [FILE_2027, northIsle2027()],
  ]);
  const result = validateEditions({ editionsDir, researchDir, territoriesFile, today: TODAY });
  assert.deepEqual(result.errors, [], messages(result.errors));
  assert.deepEqual(result.warnings, [], messages(result.warnings));
});

test("from 2027 a record that leaves a reader question open is refused, while 2026 is not", () => {
  const open = fakeEdition({
    edition: "2027",
    published: TODAY,
    resources: [fakeResource({ sources: [fakeSource({ consultedOn: "2027-01-12" })] })],
  });
  const { editionsDir, researchDir, territoriesFile } = repository([
    [FAKE_COUNTRY_FILE, fakeCountryEdition()],
    [FAKE_EDITION_FILE, fakeEdition()],
    [FILE_2027, open],
  ]);
  const result = validateEditions({ editionsDir, researchDir, territoriesFile, today: TODAY });
  assert.match(
    messages(result.errors),
    /leaves WHO_CAN_USE, HOW_TO_ACCESS, LAND_HANDLED, CONTACT_CHANNEL open; answer each from a source/u,
  );
  assert.ok(
    result.errors.every(({ file }) => file.startsWith("2027/")),
    "the 2026 edition predates the rule and must keep passing while 2027 is written beside it",
  );
});

test("a page read in 2026 cannot be carried into the 2027 edition", () => {
  const carried = fakeEdition({
    edition: "2027",
    published: TODAY,
    resources: [fakeResource({ sources: [fakeSource({ consultedOn: "2026-09-20" })] })],
  });
  const { editionsDir, researchDir, territoriesFile } = repository([
    [FAKE_COUNTRY_FILE, fakeCountryEdition()],
    [FILE_2027, carried],
  ]);
  const result = validateEditions({ editionsDir, researchDir, territoriesFile, today: TODAY });
  assert.match(messages(result.errors), /source consultedOn 2026-09-20 is before edition 2027/u);
});

test("an edition cannot be published before it exists: today decides what is in the future", () => {
  const early = northIsle2027({ published: "2027-03-01" });
  const { editionsDir, researchDir, territoriesFile } = repository([
    [FAKE_COUNTRY_FILE, fakeCountryEdition()],
    [FILE_2027, early],
  ]);
  const result = validateEditions({ editionsDir, researchDir, territoriesFile, today: "2026-12-22" });
  assert.match(messages(result.errors), /published 2027-03-01 is in the future/u, "a 2027 reading cannot be written in 2026");
});
