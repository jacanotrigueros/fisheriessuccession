import assert from "node:assert/strict";
import { test } from "node:test";

import { liveSummary, replaceSummary, START, END } from "../scripts/live-checks-summary.ts";
import { type LedgerRun } from "../src/sources/ledger.ts";

const run = (day: string): LedgerRun => ({
  checkedAt: `${day}T12:00:00Z`,
  edition: "2026",
  scope: "eu",
  totals: { pass: 1, fail: 0, unchecked: 1 },
  results: [
    { url: "https://example.org/retired", status: "PASS", httpStatus: 200 },
    { url: "https://example.org/current", status: "UNCHECKED", httpStatus: null, territories: ["eu"] },
  ],
});

test("a summary separates all observed URLs, current citations and unchecked outcomes", () => {
  const summary = liveSummary(
    [run("2026-01-01"), run("2026-01-02")],
    [
      { territory: "eu", urls: ["https://example.org/current"] },
      { territory: "es", urls: [] },
    ],
  );
  assert.match(summary, /2 runs on 2 UTC days/u, "runs and calendar days count different things");
  assert.match(
    summary,
    /observing 2 distinct URLs: 1 HEALTHY, 0 FLAKY, 1 UNREACHABLE/u,
    "history must retain retired URLs without pretending they are current work",
  );
  assert.match(summary, /1 are still cited/u, "the current corpus must be distinguished from the ledger's history");
  assert.match(summary, /1 no longer cited URLs/u, "retired evidence must not disappear from the account of the series");
  assert.match(summary, /Checked includes UNCHECKED outcomes/u, "a network failure is a check, not proof a page was read");
  assert.throws(() => liveSummary([], []), /no ledger runs/u, "an empty history must not masquerade as freshness");
});

test("regeneration replaces only one marked paragraph", () => {
  const document = `Before\n${START}\nold\n${END}\nAfter`;
  assert.equal(
    replaceSummary(document, "new"),
    `Before\n${START}\n\nnew\n\n${END}\nAfter`,
    "regeneration must preserve the historical readings around the current summary",
  );
  assert.throws(
    () => replaceSummary("unmarked", "new"),
    /exactly one ordered/u,
    "missing boundaries must fail instead of overwriting history",
  );
});
