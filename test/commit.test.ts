import assert from "node:assert/strict";
import { test } from "node:test";

import { commitProblems, FOUNDER } from "../src/lib/commit.ts";

const ident = `${FOUNDER} 1794350000 +0100`;

test("a Conventional subject by the founder passes", () => {
  assert.deepEqual(commitProblems("feat(site): add the comparison page\n", ident, ident), []);
});

test("a subject without a type is refused, because releases read the prefixes", () => {
  assert.equal(commitProblems("Add the comparison page\n", ident, ident).length, 1);
});

test("a subject ending in a full stop or starting in capitals is refused", () => {
  assert.equal(commitProblems("feat: add the page.\n", ident, ident).length, 1);
  assert.equal(commitProblems("feat: Add the page\n", ident, ident).length, 1);
});

test("an assistant credit is refused: the history carries only the founder's identity", () => {
  const message = "docs: write the readme\n\nCo-Authored-By: Someone <someone@example.org>\n";
  assert.ok(commitProblems(message, ident, ident).some((problem) => problem.includes("credits an assistant")));
});

test("another author or committer is refused", () => {
  const other = "José <somebody@example.org> 1794350000 +0100";
  assert.equal(commitProblems("fix: correct a date\n", other, ident).length, 1);
  assert.equal(commitProblems("fix: correct a date\n", ident, other).length, 1);
});
