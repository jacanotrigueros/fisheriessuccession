import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

const root = new URL("../../", import.meta.url);
const read = (file: string): string => readFileSync(new URL(file, root), "utf8");

type CountryMeasure = { country: string; tonnes: number };
const insights = JSON.parse(read("data/insights/european-aquatic-2024.json")) as {
  year: number;
  consultedOn: string;
  sources: Record<string, { url: string; year: number }>;
  aquacultureTotalTop: CountryMeasure[];
  freshwaterAquacultureTop: CountryMeasure[];
  freshwaterCaptureTop: CountryMeasure[];
};

test("aquatic EU comparisons keep independent source-backed 2024 measures", () => {
  assert.equal(insights.year, 2024);
  assert.equal(insights.consultedOn, "2026-11-29");
  for (const [key, source] of Object.entries(insights.sources)) {
    assert.match(source.url, /^https:\/\//u, `${key} has no official HTTPS source`);
    assert.ok([2023, 2024].includes(source.year), `${key} has an unsupported year`);
  }

  for (const group of [insights.aquacultureTotalTop, insights.freshwaterAquacultureTop, insights.freshwaterCaptureTop]) {
    assert.equal(group.length, 5);
    assert.equal(new Set(group.map(({ country }) => country)).size, group.length);
    assert.ok(group.every(({ tonnes }) => Number.isInteger(tonnes) && tonnes > 0));
    assert.deepEqual(
      group.map(({ tonnes }) => tonnes),
      group.map(({ tonnes }) => tonnes).toSorted((a, b) => b - a),
      "a published country comparison must be ranked by its declared measure",
    );
  }
  assert.notDeepEqual(
    insights.freshwaterAquacultureTop,
    insights.freshwaterCaptureTop,
    "farmed production and wild catch must not be conflated",
  );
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
