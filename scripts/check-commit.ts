/**
 * The commit-msg hook: refuses a commit whose message or identity breaks AGENTS.md's commit rules.
 *
 *   node scripts/check-commit.ts <path to the message file>
 */
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";

import { commitProblems } from "../src/lib/commit.ts";

const file = process.argv[2];
if (!file) throw new Error("usage: node scripts/check-commit.ts <message file>");
const ident = (name: string): string => execFileSync("git", ["var", name], { encoding: "utf8" }).trim();

const problems = commitProblems(readFileSync(file, "utf8"), ident("GIT_AUTHOR_IDENT"), ident("GIT_COMMITTER_IDENT"));
for (const problem of problems) console.error(`✗ ${problem}`);
if (problems.length > 0) process.exit(1);
