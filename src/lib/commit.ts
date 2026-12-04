/**
 * The commit rules of AGENTS.md, as a function the commit-msg hook and the tests share.
 */
export const FOUNDER = "jacanotrigueros <6655364+jacanotrigueros@users.noreply.github.com>";
const TYPES = ["feat", "fix", "docs", "refactor", "test", "build", "ci", "chore", "perf"];
const SUBJECT = new RegExp(`^(${TYPES.join("|")})(\\([a-z0-9-]+\\))?!?: [a-z0-9].*[^.]$`, "u");
const ASSISTANT_CREDIT = /co-authored-by|generated with|claude|anthropic|chatgpt|openai|copilot/iu;

/** `ident` is what `git var GIT_AUTHOR_IDENT` prints: "name <email> timestamp zone". */
const person = (ident: string): string => ident.replace(/\s+\d+\s+[+-]\d{4}$/u, "").trim();

export function commitProblems(message: string, authorIdent: string, committerIdent: string): string[] {
  const problems: string[] = [];
  const lines = message.split("\n").filter((line) => !line.startsWith("#"));
  const subject = lines[0]?.trim() ?? "";
  if (!/^(Merge|Revert) /u.test(subject) && !SUBJECT.test(subject)) {
    problems.push(
      `subject "${subject}" is not a Conventional Commit (type(scope): lower-case imperative subject, no full stop); releases read these prefixes`,
    );
  }
  if (ASSISTANT_CREDIT.test(lines.join("\n")))
    problems.push("the message credits an assistant: the history carries only the founder's identity");
  if (person(authorIdent) !== FOUNDER) problems.push(`author is "${person(authorIdent)}", not ${FOUNDER}`);
  if (person(committerIdent) !== FOUNDER) problems.push(`committer is "${person(committerIdent)}", not ${FOUNDER}`);
  return problems;
}
