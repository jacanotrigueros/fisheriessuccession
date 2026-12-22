# 101 · The edition the site shows is declared, not the newest folder · 2026-12-22

**Status:** accepted for the pull request that prepares the 2027 edition; the founder merges it.

## Context

`decisions/016` makes an edition a dated snapshot, and a new year a new pass over every record, written territory
by territory. The site used to show the newest folder under `data/editions/`. That works while there is one
edition. The first file written for 2027 would have turned the next release into a site made of that one file,
and the 2026 pages a reader was using would have gone with it.

The 2027 edition will sit on `develop` for weeks, beside a complete 2026, validated like everything else.

## Decision

1. **`CURRENT_EDITION` in `src/editions.ts` is the one place that says which edition the site publishes.** The
   site, the tests that read "the edition" and the measurement scripts take it from there. Nothing infers it from
   a folder name.
2. **A folder newer than it is an edition in preparation.** It is loaded and validated with the rest, and the
   build never reads it as the site.
3. **Moving to the next edition is one pull request** that changes that line, lists the retired edition in
   `frontend/archives.json` with the last release tag that published it (`decisions/038`), and carries the release
   notes. A test refuses the change if the retired edition is not archived.
4. **A half-written edition is judged territory by territory.** The continuity warning of `decisions/013` (an id
   that vanished, a page that came back under another id) compares only the territories whose file exists in the
   newer edition. A territory nobody has reached has not lost anything: nobody has read it again.
5. **Everything else the validator says about a 2027 file is unchanged and applies at once:** a source cannot be
   read before 1 January of the edition, a file cannot be published in the future, and from 2027 a record answers
   every reader question of its kind or says its source is silent. A 2026 reading cannot be carried into 2027.

## Consequences

- Preparing 2027 needs no coordination with the release: the declared edition stays 2026 until the day it moves.
- The weekly watch reads every cited page of every edition that is not archived, so 2026 and the 2027 files are
  watched together while 2027 is prepared (`docs/source-watch.md`).
- `npm run prompt -- 2027 <territory>` carries the previous edition's file, marked as something to re-read and not
  to copy, and prompt 1.2.0 says what a pass does with it.
- `npm run report:readiness -- 2027` counts where each territory stands, from the files alone. It reads no page.
- A territory that exists in 2026 and is dropped from 2027 is a warning, not an error: only a person can say
  whether the instrument ended.
