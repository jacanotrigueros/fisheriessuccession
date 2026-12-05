import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";

const DIR = "data/editions/2026/countries";

test("every country page shows fishing in figures", () => {
  const missing = readdirSync(DIR)
    .filter((file) => file.endsWith(".json"))
    .filter((file) => !JSON.parse(readFileSync(`${DIR}/${file}`, "utf8")).countryContext);
  assert.deepEqual(
    missing,
    [],
    "these countries have no countryContext, so their page loses the age, fleet and aquaculture figures every other country shows: " +
      "add them from the STECF social data file and Eurostat (fish_fleet_alt, fish_aq2a)",
  );
});
