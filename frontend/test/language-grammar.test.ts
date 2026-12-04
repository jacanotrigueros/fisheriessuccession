import assert from "node:assert/strict";
import { test } from "node:test";

import { dateIn, moneyIn, numberIn } from "../src/lib/language.ts";
import { counted, words } from "../src/lib/words.ts";

const forms = {
  en: ["0 resources", "1 resource", "2 resources"],
  es: ["0 recursos", "1 recurso", "2 recursos"],
};
for (const [language, expected] of Object.entries(forms)) {
  test(`${language}: zero, one and two use that language's noun forms`, () => {
    assert.deepEqual(
      [0, 1, 2].map((count) => counted(count, words(language).record, language)),
      expected,
      `${language}: French zero takes the singular, while European Portuguese zero takes the plural; testing only one and two lets an English rule pass`,
    );
  });
}

test("Portugal's money and numbers use European Portuguese, not the default Brazilian locale", () => {
  assert.equal(
    moneyIn(1000, "pt"),
    "1000\u00a0€",
    "the Portugal tree places the euro after the amount; plain pt resolves to Brazilian formatting",
  );
  assert.equal(numberIn(1234.5, "pt"), "1234,5", "Portugal does not write this four-digit figure as Brazilian 1.234,5");
  assert.equal(dateIn("2026-09-28", "pt"), "28 de setembro de 2026", "locale selection must not change the day the source was read");
});

test("Dutch writes money, figures and dates the Dutch way", () => {
  assert.equal(moneyIn(1000, "nl"), "€ 1.000", "Dutch puts the euro sign before the amount and groups thousands with a dot");
  assert.equal(numberIn(1234.5, "nl"), "1.234,5", "a Dutch decimal comma, not an English point");
  assert.equal(dateIn("2026-09-28", "nl"), "28 september 2026", "Dutch month names are written in lower case");
});
