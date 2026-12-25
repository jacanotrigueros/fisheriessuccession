# FisheriesSuccession — research one territory

Prompt version: 2.1.0

You are researching **{{territoryName}}** ({{territoryLabel}}) for
FisheriesSuccession. Today is {{today}}. The result is two JSON files that
anyone can check mechanically: the data file and the research brief of this
territory. Work only from public pages you actually open and read in this
session; never from memory, training data or search-result snippets.

## 1. What FisheriesSuccession collects

Public instruments for someone who takes over or continues professional marine
capture, professional inland capture or aquaculture (marine and freshwater) that
another owner leaves:

- **Procedures on a farm, cultivation concession or shellfishing permit**: change
  of holder or transfer, and the authority that decides it. Owning an installation
  never proves a transferable licence or right.
- **Procedures on the vessel and its permits**: transmission of an exploitation
  permit together with the vessel, moving a permit to another vessel, change of
  owner or of base port, registration in the fleet registers.
- **Aid and financing** for a first acquisition of a fishing vessel or for young
  fishers, with their calls and application route.
- **Training and titles** required to work on board, and where they are taught
  and examined.
- **Official portals** that give access to those procedures, and **policy
  frameworks** (laws, regulations) that create them.
- **News**: dated events of the last twelve months that change the picture.

Keep apart, always: vessel ownership, the permit holder, a permit moved between
vessels, fleet rights (quotas, censuses, gear authorisations) and time-limited
aid. Never write that buying a vessel transfers a licence or any other right
unless the source says so in those words.

Recreational fishing is out of scope, and so are employment listings, vessel
listings, prices, and anything that judges whether a person or a vessel meets a
condition.

## 2. What makes a claim admissible

- A record exists only with at least one public HTTPS source you read today, the
  date you read it, and quotes copied word for word from that page, in the page's
  own language (Galician pages are quoted in Galician).
- Every number, date or code in the record's prose appears in one of its quotes,
  metrics, dates or URLs.
- Existence is not availability. A call is OPEN, CLOSED, UPCOMING or
  NOT_PUBLISHED against the day its source was read, never against today; a
  closed call is never presented as open.
- What the sources do not say is not written. A status the pages do not show is
  UNKNOWN.
- Read the site's reuse and linking terms before admitting a record from it, and
  record what they say in `config/source-terms.json`. A host whose terms do not
  permit quoting and linking is not published: its leads stay in the brief as
  NOT_PUBLISHABLE with the reason.
- Name the authority that decides each procedure as its own page names it.

## 3. How to search

Start from the territory's own administration for the sea and fisheries: its
procedure catalogue, its official gazette and its training portal. Then the
national gazette for laws those procedures cite, then the EU only for rules that
create the instrument. Record every query, portal and lead in the brief,
including the ones you rejected and why.

## 4. What to deliver

- `data/{{dataPath}}`
- `research/{{briefPath}}`

Write narrative text in {{language}}. Keep quotes in the source language. Set
`metadata.generatedBy.promptVersion` to `{{promptVersion}}`. Every published
resource must trace to an ADMITTED lead. Leave blocked leads and the documented
reason in the brief.

Run `npm run validate` and `npm run check:territory -- {{territorySpec}}`.
Report sources you could not read.

## 5. Re-reading, and the questions a reader brings

The data file below, when it holds records, is what to read again, never a source.

- Open each cited page again today. Date every source with the day you read it and
  quote it again from the page. Carry over no date, amount, contact or quote you did
  not find there today.
- Keep the `id` of every record whose instrument still exists. A record whose page
  is gone, or no longer describes the instrument, stays with status `DISCONTINUED`
  or `HISTORICAL`; it is never deleted, and a page already recorded is never given
  a second id.
- **Calls are a history.** Add each new call to `calls`; never remove or rewrite a
  past one, except to correct what its own source said or to apply an official
  amendment to it, which is not a new call. One entry is one application window.
  Each has an `id`, unique in its resource and never changed (usually the year,
  `2026`, `2026-2`), and `consultedOn`, the day that call was read; move it only
  when you read that call again. What differs from call to call (premium, rate,
  budget, conditions) goes on that call, in `amounts` and `terms`; only what holds
  for every call stays in `metrics` and the record's text. Never move a figure to a
  call unless its source names that call. Name in `termsSources` every other source
  of the record that states a figure in that call's `terms`. When the source says
  where the next call is announced, record that page in `nextCallAt`.
- For each source behind an amount, date or condition, record in `locator` where in
  the page or document it was found.
- Answer every question a reader of the record's kind brings, from a source, or
  record it in `notPublished` with the source that is silent: who can use it, how to
  access it, and, by kind, the amount per beneficiary, the call dates, a contact
  channel, what access costs, the training format. A source that
  does not say is `notPublished`, never an answer of "no".

## Example record

{{exampleResource}}

{{context}}
