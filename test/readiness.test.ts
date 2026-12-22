import assert from "node:assert/strict";
import { test } from "node:test";

import type { LoadedSnapshot } from "../src/editions.ts";
import type { EditionSnapshot } from "../src/types/edition.ts";
import { earlierEdition, readiness, renderReadiness } from "../scripts/report-readiness.ts";
import { fakeCountryEdition, fakeEdition, fakeResource, fakeSource } from "./fixtures.ts";

const at = (file: string, data: EditionSnapshot): LoadedSnapshot => ({ file, data });

const answered = { kind: "OFFICIAL_PORTAL", howToAccess: "Search the portal for the land bank." } as const;

/** North Isle holds one plain record and one with an open call; the country holds one that leaves questions open. */
const earlier = (): LoadedSnapshot[] => [
  at(
    "2026/regions/xa/north-isle.json",
    fakeEdition({
      resources: [
        fakeResource({ ...answered }),
        fakeResource({
          id: "north-isle-aid",
          calls: [{ name: "2026 call", state: "OPEN", sourceUrl: "https://example.test/land-bank" }],
        }),
      ],
    }),
  ),
  at("2026/countries/xa.json", fakeCountryEdition()),
  at("2026/regions/xa/south-isle.json", fakeEdition({ region: "south-isle", resources: [] })),
];

test("each territory says what its earlier records carry that goes out of date, and what they leave open", () => {
  const report = readiness(earlier(), "2027", [], "2026");
  const north = report.territories.find(({ file }) => file === "regions/xa/north-isle.json");
  assert.deepEqual(north, {
    file: "regions/xa/north-isle.json",
    records: 2,
    timeBound: 1,
    liveCalls: 1,
    leavingOpen: 1,
    written: false,
    newRecords: 0,
    newLeavingOpen: 0,
  });
});

test("a file with no records is not a territory to pass over, and the ones with live calls come first", () => {
  const report = readiness(earlier(), "2027", [], "2026");
  assert.deepEqual(
    report.territories.map(({ file }) => file),
    ["regions/xa/north-isle.json", "countries/xa.json"],
  );
});

test("a territory is written when the new edition has its file, and its open questions are counted there", () => {
  const written = [
    at(
      "2027/regions/xa/north-isle.json",
      fakeEdition({
        edition: "2027",
        published: "2027-02-01",
        resources: [fakeResource({ sources: [fakeSource({ consultedOn: "2027-01-12" })] })],
      }),
    ),
  ];
  const report = readiness(earlier(), "2027", written, "2026");
  const north = report.territories.find(({ file }) => file === "regions/xa/north-isle.json");
  assert.equal(north?.written, true);
  assert.equal(north?.newRecords, 1);
  assert.equal(north?.newLeavingOpen, 1, "a LAND_BANK record with no answer to who, how, what and contact is still open");
  assert.equal(report.territories.find(({ file }) => file === "countries/xa.json")?.written, false);
});

test("a territory that only the new edition records is listed on its own", () => {
  const written = [
    at("2027/countries/xa.json", fakeCountryEdition({ edition: "2027", published: "2027-02-01" })),
    at("2027/regions/xa/north-isle.json", fakeEdition({ edition: "2027", resources: [fakeResource({ ...answered })] })),
  ];
  const none: LoadedSnapshot[] = [at("2026/countries/xa.json", fakeCountryEdition({ resources: [] }))];
  const report = readiness(none, "2027", written, "2026");
  assert.deepEqual(
    report.newOnly.map(({ file }) => file),
    ["countries/xa.json", "regions/xa/north-isle.json"],
  );
});

test("the report says where things stand in the numbers a person would ask for", () => {
  const text = renderReadiness(readiness(earlier(), "2027", [], "2026"));
  assert.match(text, /^# Edition 2027: readiness over 2026$/mu);
  assert.match(text, /The 2026 edition holds 3 record\(s\) in 2 territory file\(s\) with records\./u);
  assert.match(text, /Territories with their 2027 file: 0 of 2\./u);
  assert.match(
    text,
    /Records of 2026 with a call, a figure or news \(a full pass\): 1\. The other 2 are candidates for a quick re-read\./u,
  );
  assert.match(text, /Calls of 2026 open or upcoming when they were read: 1\./u);
  assert.match(text, /\| regions\/xa\/north-isle\.json \| 2 \| 1 \| 1 \| 1 \| not yet \| 0 \| 0 \|/u);
});

test("news about a record makes it a full pass even with no call or figure", () => {
  const north = fakeEdition({
    resources: [fakeResource()],
    news: [
      {
        id: "land-bank-opened",
        date: "2026-05-04",
        type: "LAUNCH",
        headline: "The land bank starts taking offers",
        summary: "The government opened the land bank to offers of land.",
        resourceIds: ["north-isle-land-bank"],
        sources: [fakeSource()],
      },
    ],
  });
  const report = readiness([at("2026/regions/xa/north-isle.json", north)], "2027", [], "2026");
  assert.equal(report.territories[0]?.timeBound, 1);
});

test("a new edition is read against the newest older one on disk", () => {
  assert.equal(earlierEdition(new URL("../data/editions", import.meta.url).pathname, "2027"), "2026");
  assert.equal(
    earlierEdition(new URL("../data/editions", import.meta.url).pathname, "2026"),
    undefined,
    "nothing came before the first edition",
  );
});
