# Research prompt versions

### 2.0.0 — One set of data and calls as history

Yearly editions are gone: a pass updates the data file in place. Calls are kept as a history, each with its own id,
reading date, amounts and terms; the reader questions no longer depend on a year.

### 1.2.0 — Re-reading an earlier edition

Adds what a pass does with the previous edition's file (re-read every page, keep the ids, copy no date, amount or
quote) and the reader questions that the 2027 edition requires every record to answer or say the source is silent on.

### 1.1.0 — Current edition paths and evidence checks

Adds the schemas, inherited scope, validation command, and output paths supplied by the research tool.

### 1.0.0 — First fisheries edition

Records the public research and sourcing requirements used for the first edition.

### 2.1.0 — figures keep their earlier readings

A new figure used to replace the old one, so the change between two readings was lost. Metrics and
`countryContext` now keep the earlier ones in `history`, and `ingest` refuses an answer that drops one.
