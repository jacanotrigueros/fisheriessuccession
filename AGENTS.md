# Instructions for agents

This file governs any agent working on this repository. A mechanical rule lives in a test whose failure
message carries the reason; this file holds only what no test can catch.

## Where things go

| Path                           | Purpose                                                        |
| ------------------------------ | -------------------------------------------------------------- |
| `schema/`, `src/types/`        | The data contracts, and the types generated from them          |
| `data/`                        | The territory catalogue and one file per territory             |
| `research/`                    | One brief per territory, tracing each record to what was found |
| `config/`                      | Source reuse terms and pinned TLS intermediates                |
| `src/`, `scripts/`, `prompts/` | Validation, development tooling and the research process       |
| `frontend/`                    | The static site, built from `data/`                            |
| `decisions/`                   | Why a rule is the way it is                                    |

A country enters the catalogue, `research/` and `data/` together, when it has a verified record.

## Product rules

- **Scope:** professional marine capture, professional inland capture and aquaculture (marine and freshwater); recreational fishing is excluded. Existing vessel documentation is the only verified sector so far. New activity-specific resources require an updated, validated schema and source checks; never apply agricultural eligibility, farm statistics or vessel permit rules to aquaculture.
- **An installation is not an authorisation.** Buying or inheriting a fish farm, cultivation concession, fishing vessel or inland fishing business does not by itself prove a transferable operating licence or fishing right. The responsible authority and actual rules belong in every new record.
- **Every fact has a source read on a date.** A source enters only with a reading made in a real
  browser on the day or by the monitor. A web-search excerpt is a lead, not a reading. A source that
  cannot be read stays out and is recorded as a gap.
- **Unknown is never no.** A missing statement in a source is `UNKNOWN` with a reason, never `NO`.
- **Never imply** that buying a vessel transfers a licence, that an aid is open now, or that anyone
  meets a condition. Name the authority that decides each step, or say the sources do not.
- **Keep apart:** vessel ownership, the permit holder, a permit moved between vessels (PE401C), fleet
  rights and time-limited aid.
- Quotes stay in their source's language (Galician for Xunta pages) and stay short; facts are written
  in the directory's own words.
- A call is history: it is added, never removed, and keeps its own figures and reading date (`decisions/102`).
- No prices, eligibility verdicts, advice, case handling, matching, vessel or job listings, and no
  personal data in published records. The report form may accept a voluntary reply email, only for
  replying to or clarifying the report; never publish it or send it to analytics.

## Site rules

- Static output. No client JavaScript is needed to read anything; no cookies, storage or
  embedded media. The only third-party request allowed is the optional GoatCounter page view (`frontend/ANALYTICS.md`),
  which is off unless the publishing build configures it. A reader may also send the report form to Formspree;
  nothing contacts it before they press send.
- Accessibility is correctness: functional text at least 16 px, targets at least 44 × 44 px, full
  keyboard use, states never shown by colour alone, reflow at 320 px and 200 % zoom.
- Preserve the site's route structure, page order and design system. Coordinate changes to these
  conventions with the sibling project when needed.

## Figures

A newer figure moves the old one to `history`; then `npm run figures:record` adds it to the ledger. `npm run check:figure-years`
says which cited Eurostat figures have a newer year.

## Tooling

Strict TypeScript on Node 24 type stripping (erasable syntax only), `node:test`, oxlint (type-aware,
`--deny-warnings`), Prettier, Astro, Tailwind. A lint exception is a line comment naming the rule and
the reason. `npm run check` passes before every commit; never claim a check you did not run, and never
use `--no-verify`.

## Branches and commits

- `develop` is where work lands, through pull requests from `feature/*`, `fix/*` or `docs/*`. `master`
  receives releases only (a pull request from `develop` that raises `package.json` and `CHANGELOG.md`).
- Conventional Commits, Angular flavour: `type(scope): subject`, imperative, lower case, no full stop.
- The founder is the sole author and committer of every commit
  (`jacanotrigueros <6655364+jacanotrigueros@users.noreply.github.com>`). No `Co-Authored-By`, no
  assistant credit in commits, pull requests or releases. The `commit-msg` hook enforces it.
- Never commit a personal email address, password or token.
- Publishing, repository settings, domains and any message to an authority are the founder's acts.
