# 102 — One set of data, corrected over time, with each resource keeping its calls

Status: accepted. Supersedes `101` and the archive of `038`.

## Decision

- Data lives in `data/`, one file per territory. There are no yearly editions; Git keeps the history.
- A resource keeps its calls as a history. Each call has a stable `id`, the day it was read (`consultedOn`) and,
  only when its source gives them for that call, `amounts` and `terms`. A call is never removed; it changes to
  correct what its source said or to apply an official amendment. `ingest` refuses an answer that drops one.
- A call's `terms` are checked against the pages it names (`sourceUrl`, its amounts' sources and `termsSources`)
  and the figures that hold for every call, and nothing else.
- `source.locator` says where in a page a fact was found. `resource.nextCallAt` is watched and is not evidence.
- Open data is at `/data/<code>.json`, schema version 2.

## Why

A yearly edition could not say that an aid read in 2026 closes in 2027, and reading a whole copy of the data each
year spent effort on copying instead of on finding new requirements.

## What it costs

The `/2026/`-style addresses are no longer built. A closing hour, amounts that depend on who applies, percentages
and other currencies are not modelled: they are written in `terms` or `notes`.

## What would reopen it

A consumer that needs a frozen yearly snapshot, which a release tag may already answer.
