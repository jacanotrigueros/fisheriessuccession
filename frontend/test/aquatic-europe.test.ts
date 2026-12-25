import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync, readdirSync } from "node:fs";
import { test } from "node:test";

const root = new URL("../../", import.meta.url);
const read = (file: string): string => readFileSync(new URL(file, root), "utf8");

type Workforce = { employed: number; under40Percent: number; atLeast65Percent: number | null };
type MemberState = {
  country: string;
  workforce: Workforce | null;
  vessels: number | null;
  aquacultureTonnes: number | null;
  aquacultureFlag: string | null;
};
const insights = JSON.parse(read("data/insights/european-aquatic.json")) as {
  year: number;
  consultedOn: string;
  sources: Record<string, { url: string; year: number }>;
  memberStates: {
    europe: { workforce: Workforce; vesselsSumOfMemberStates: number; aquacultureTonnes: number };
    countries: MemberState[];
  };
};
const LANDLOCKED = ["AT", "CZ", "HU", "LU", "SK"];

test("aquatic EU comparisons keep independent source-backed measures", () => {
  assert.equal(insights.year, 2024);
  assert.equal(insights.consultedOn, "2026-12-06");
  for (const [key, source] of Object.entries(insights.sources)) {
    assert.match(source.url, /^https:\/\//u, `${key} has no official HTTPS source`);
    assert.ok([2023, 2024, 2025].includes(source.year), `${key} has an unsupported year`);
  }
});

test("the EU comparison lists every member state, not a top five", () => {
  const { countries, europe } = insights.memberStates;
  assert.equal(countries.length, 27, "a reader comparing countries expects all 27 member states");
  assert.equal(new Set(countries.map(({ country }) => country)).size, 27);
  for (const row of countries) {
    const landlocked = LANDLOCKED.includes(row.country);
    assert.equal(row.workforce === null, landlocked, `${row.country}: only a country without a sea fleet may lack fleet ages`);
    assert.equal(row.vessels === null, landlocked, `${row.country}: only a country without a sea fleet may lack vessels`);
    if (row.workforce) {
      assert.ok(row.workforce.under40Percent > 0 && row.workforce.under40Percent < 100, row.country);
      const old = row.workforce.atLeast65Percent;
      assert.ok(old === null || (old >= 0 && old + row.workforce.under40Percent <= 100), row.country);
    }
  }
  assert.equal(
    europe.vesselsSumOfMemberStates,
    countries.reduce((sum, { vessels }) => sum + (vessels ?? 0), 0),
    "the EU vessel cell is declared as the sum of the national figures",
  );
});

test("a country banner and the EU table show the same share of fishers", () => {
  const dir = new URL(`data/countries/`, root);
  let compared = 0;
  for (const file of readdirSync(dir).filter((name) => name.endsWith(".json"))) {
    const data = JSON.parse(readFileSync(new URL(file, dir), "utf8")) as {
      country?: string;
      countryContext?: { workforce?: { employed: number; upTo14: number; from15To24: number; from25To39: number } };
    };
    const banner = data.countryContext?.workforce;
    if (!banner) continue;
    const code = file.replace(/\.json$/u, "").toUpperCase();
    const row = insights.memberStates.countries.find(({ country }) => country === code);
    assert.ok(row?.workforce, `${code} has a banner but no row in the EU table`);
    const share = (100 * (banner.upTo14 + banner.from15To24 + banner.from25To39)) / banner.employed;
    assert.ok(Math.abs(share - row.workforce.under40Percent) < 0.1, `${code}: banner and EU table disagree on fishers under 40`);
    compared += 1;
  }
  assert.ok(compared >= 10, "the country banners must be compared, not skipped");
});

test("the approved fisheries mark is referenced as both browser favicon formats", () => {
  const logo = read("frontend/public/logo-mark.svg");
  const favicon = read("frontend/public/favicon.svg");
  const layout = read("frontend/src/layouts/SiteLayout.astro");
  for (const part of ["sol", "pez", "ola-alta", "ola-baja"]) {
    assert.ok(logo.includes(`id="${part}"`));
    assert.ok(favicon.includes(`id="${part}"`));
  }
  assert.match(layout, /href="\/favicon.svg"/u);
  assert.match(layout, /href="\/favicon.ico"/u);
  assert.match(layout, /#f2f7f9/u);
});

test("the scrolling EU table keeps its screen-reader text inside the scroll box", () => {
  const source = read("frontend/src/components/AquaticEuropeFigures.astro");
  const box = source.match(/class="([^"]*overflow-x-auto[^"]*)"/u)?.[1];
  assert.match(box ?? "", /(^|\s)relative(\s|$)/u, "without relative, sr-only text in the cells widens the whole page at 320 px");
});

/** Every reading published so far, by the day it was read: a new one is added here, none is ever removed. */
const READINGS = { "2026-12-06": "0b7386da60aefa537b72c70c7906c338c28a4e84f72c29916a1a2d5d37cf94c9" };

test("a European reading is never overwritten: it moves to the history", () => {
  type Reading = { consultedOn: string; headline: unknown; memberStates: unknown };
  const file = JSON.parse(read("data/insights/european-aquatic.json")) as Reading & { history?: Reading[] };
  const held = new Map(
    [...(file.history ?? []), file].map(({ consultedOn, headline, memberStates }) => [
      consultedOn,
      createHash("sha256")
        .update(JSON.stringify([headline, memberStates]))
        .digest("hex"),
    ]),
  );
  for (const [day, digest] of Object.entries(READINGS)) {
    assert.equal(held.get(day), digest, `the figures read on ${day} are no longer in the file or its history`);
  }
});
