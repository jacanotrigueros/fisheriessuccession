# Planning the 2027 edition

**Proposal of 2026-12-15; its preparation was built on 2026-12-22 (`decisions/101`).** It records what the
repository already decides about a second edition, what would have gone wrong if one were started on 15 December,
and what a workflow can and cannot do for it. No 2027 data exists yet, and none can before 1 January: a source
cannot be read before the edition begins, and a file cannot be published in the future.

## What the preparation builds

| Risk                                        | What now covers it                                                                                                                                                   |
| ------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1. One 2027 file would replace the site     | `CURRENT_EDITION` in `src/editions.ts` is the edition the site shows; a folder newer than it is in preparation and is never built (`decisions/101`)                  |
| 2. The prompt starts blind                  | `npm run prompt -- 2027 <territory>` inlines the previous edition's file as something to re-read and not to copy; prompt 1.2.0 says what a pass does with it         |
| 3. The watch asks for corrections to frozen | Unchanged: it skips archived editions and watches the current one together with the one in preparation                                                               |
| A half-written edition floods `validate`    | The continuity warning compares only the territories whose 2027 file exists, so unwritten territories are not reported as lost                                       |
| Moving on would lose 2026                   | A test refuses a current edition whose predecessor is not in `frontend/archives.json`                                                                                |
| Nobody can tell how far the pass is         | `npm run report:readiness -- 2027` counts, per territory file, the records, the time-bound ones, the live calls, the open reader questions and what 2027 has written |

Still to do by people, in this order: the readiness run in the first days of January, the passes by territory (calls
first), and publication day (below). On 2026-12-22 the report counted 89 records in 35 territory files, 17 of them
with a call, a figure or news, 5 calls open or upcoming when they were read, and 44 records that leave a reader
question open and would be refused from 2027.

## What is already decided

- **An edition is a dated snapshot** (`decisions/016`). A file records what somebody could see on one day. 2027 is a
  new pass over every record, not 2026 with the year changed.
- **The validator makes 2027 a re-reading.** A source's `consultedOn` cannot be before 1 January of the edition,
  news dates fall in the edition year, and from 2027 a record must answer every question a reader of its kind
  brings or say the source is silent (`FIRST_EDITION_WITH_ANSWERS` in `src/validate-edition.ts`).
- **Ids are kept.** A record that stopped operating stays as `DISCONTINUED` or `HISTORICAL`; `npm run validate`
  warns on a vanished id or a page that came back under another one, and `npm run diff -- 2026 2027` reports what
  a reader would notice (`decisions/013`).
- **A retired edition stays readable** at `/<edition>/`, rebuilt from the release tag that last published it
  (`decisions/038`, `frontend/archives.json`).
- **Ingestion never merges** (`decisions/012`): a pass returns the whole file.
- **Dates for 2027 found in 2026** belong in the 2026 file, as what the page said that day. 2027 picks them up when
  it re-reads.

## What would go wrong if somebody started on 15 December

1. **One 2027 file would replace the whole site.** `currentEdition` in `frontend/src/lib/corpus.ts` is the newest
   folder under `data/editions/`. The next release after the first 2027 file lands on `develop` would publish a
   site made of that one file. A declared current edition (one line in the repository, checked by a test) would
   make preparation safe.
2. **The research prompt does not carry last year's file.** For a territory with no file yet `npm run prompt`
   says "No file yet for 2027. Write it." A pass that starts blind invents new ids, which is exactly the break
   `validate` warns about. It should inline the previous edition's file, marked as something to re-read and
   never to copy dates or amounts from.
3. **The weekly watch must not ask for corrections to a frozen edition.** It already skips editions listed in
   `frontend/archives.json`. While 2027 is prepared on `develop`, both are watched.

## The size of the job

Counted on the 2026 files on 2026-12-15.

|                                                                             |                                                              |
| --------------------------------------------------------------------------- | -----------------------------------------------------------: |
| Edition files                                                               | 212, of which 33 hold records and 179 are prepared and empty |
| Records                                                                     |                                                           75 |
| With at least one call                                                      |                                                           15 |
| With figures and no call                                                    |                                                            1 |
| With neither (candidates for a quick re-read)                               |                                                           59 |
| News items                                                                  |                                                            0 |
| Distinct pages cited                                                        |                                                           88 |
| Records that already leave a reader question open, and would fail from 2027 |                                                    42 (56 %) |

Most of the work here is the 179 territories that have no record yet, and the questions 2027 will ask of the
records that exist, mostly the cost of access and a contact channel.

## What a workflow can do

A workflow has no model, no third-party service and read-only access to the repository, so it cannot research
anything. What it can do is the part that costs hours of attention:

- **Read every page the 2026 records cite, on the first days of January,** with the same monitor that runs weekly
  (`docs/source-watch.md`). A reading by the monitor counts as a reading (`AGENTS.md`).
- **Sort each record into three piles:** every quote still found and nothing time-bound (a candidate to re-read
  quickly); has a call, a figure, news, a missing quote or an unread page (needs a full pass); unreadable by any
  route (needs a person, in a browser).
- **Report progress** on one issue, "Edition 2027": per territory, how many records are done, in which pile the
  rest are, and how many questions each still leaves open, counted from `data/editions/2027`.
- **Put the territories in order:** first those with calls open or about to open, then the rest.

It cannot write 2027 data. Passes stay what `AGENTS.md` and `prompts/research-territory.md` say they are, each
territory in its own commit.

### Possible later: carrying over records that did not change

The first pile could be written into the 2027 files by a workflow, as a pull request: only records with no call,
no figure and no news, whose quotes were all found by the monitor in 2027 and that already answer every reader
question. That is the scoped refresh `decisions/016` and `decisions/012` name as the thing that would overturn
them, so it needs a decision of its own, a way for a record to say "checked and unchanged on this day", and
permission for the workflow to write (`contents` and `pull-requests`), which is the founder's to grant. It also
risks what the quotes cannot see: a page whose quotes are intact and which now carries a new call. **Measure
first:** run the readiness report once, see how many records fall in the first pile, and decide then.

## Order of work

1. **Before the year ends (done):** the declared current edition, the prompt that carries last year's file, the
   tests that say what a half-prepared edition may and may not do, and the readiness report.
2. **First days of January:** run the readiness workflow; decide whether the first pile is worth a carry-over.
3. **January to the publication date:** passes by territory, in the order the report gives, each in its own commit.
4. **Until 2027 is published,** corrections go into 2026 in place, as they do now.
5. **Publication day** (the checklist is in `docs/deployment.md`): move `CURRENT_EDITION` to 2027 and list 2026 in
   `frontend/archives.json` with the last release tag that published it, in one pull request; release;
   `npm run checksums:edition -- 2027` into `data/manifests/2027.sha256`; the copyright years and the suggested
   citation in `LICENSE`; `npm run report` for `research/findings-2027.md`; `npm run diff -- 2026 2027` read before
   the changelog is written.

## Decisions for the founder

- **When is 2027 published:** when every territory has had its pass, or country by country? The declared edition
  moves the whole site in one pull request; showing one country in 2027 while the rest stay in 2026 would need a
  decision of its own.
- **Does the readiness workflow run by hand or on a schedule?** Suggested: by hand in January, then weekly until
  publication.
- **Is a carry-over worth a decision of its own,** after the numbers are in?
