# Changelog

What changed, written for somebody deciding whether to trust the data rather than for somebody reading
the diff. `master` receives releases only; work in progress is listed under Unreleased on `develop`.

## 1.26.1 — 2027-01-02

- Say in search results when no open call is known.

## 1.26.0 — 2027-01-01

- The site publishes `/llms.txt`, which tells an assistant to answer from the open data files and how to read them.

## 1.25.0 — 2027-01-01

- Add the Flemish aquaculture adviser, the Croatian public fisheries adviser and the Danish fisheries fund portal, and link the French shellfish installation aid and the Slovenian fisheries portal to the European fund.
- Add grant limits and conditions published for aquaculture and first-vessel aid in Austria, Germany, Italy, Portugal and Spain, and mark the Sotavento do Algarve call as closed.
- Each country page lists the deadlines its sources published that had not passed, with the day each page was read and the amount where the document of the call gives it.

## 1.24.1 — 2026-12-31

- Keep country names and figures whole in the EU comparison table on phones, with the country column in view when it scrolls.
- Break a page title only when a word is too long for a phone, at a syllable, keep percentages on one line, and give two-line labels and buttons room inside their border.
- Link to open calls only on days when a documented one is open, so the link always leads to results.
- Say that a call recorded without dates was open when its source was checked, and on which day, instead of only "Open".
- Stop calling the resources "verified" on the home page.
- Count in Luxembourg's card only the EU resources that apply there: it said 5 and listed 3.
- Do not link from a country's search to a list of regions when that country has none.
- Correct coverage notes that contradicted the records beside them, in Belgium, Croatia, Estonia, France, Greece, Latvia, Portugal, Romania and the Italian guide.
- Check on every change that links to a part of a page reach it, that each country's card counts what its search lists, and that the link to open calls shows only on days when that search has results.

## 1.24.0 — 2026-12-31

- Show open and upcoming calls, not only closed ones, beside each first-establishment grant on country pages, with a padlock or clock and its date.
- Link country and region pages to their open calls when a dated one is documented.
- Shorten country pages: a card is as tall as its own content instead of the tallest card in the list, and on small screens its preview takes two lines. The whole text stays in the page.
- Say on the home page that each country's count includes the EU-wide resources.
- State calls in territory summaries as dated windows, and correct those that still described a finished period as open.
- Add what trainees are paid in the Eastern Finland master and apprentice programme, and the reimbursed costs, managing office and selection order of the Spanish maritime courses.
- Add the maritime training of the Instituto Social de la Marina in Spain and the master and apprentice programme of Eastern Finland.

## 1.23.0 — 2026-12-31

- Report a source as unchecked, not failed, when its PDF partly extracts as unreadable characters.
- Show the source reading date beside each call in practical guides.
- Recognise English terms for the documented family fishing-licence transfer in Malta.
- Show available practical needs before needs with no documented resources.
- A fish-farm purchase search also finds the documented aquaculture procedures, without discarding more specific qualifiers.
- Keep recreational-only fishing searches out of the professional directory and recognise the everyday name of the vessel licence.
- Find the documented temporary quota transfer and permanent vessel withdrawal under everyday search terms.
- Link complementary records where an existing practical guide groups them for the same purpose and territory.
- Add the documented French eligibility-transfer form to the vessel guide.
- Recognise French everyday terms for acquiring and operating a fishing vessel.
- Show documented application periods and their reading dates on resource cards.
- Put practical needs before territory selection and sector figures on country and region pages.
- Show a documented opening date in static call summaries so a future call does not remain labelled upcoming after that date.
- Show verified direct official actions alongside their cited source and reading date, with link-only permissions checked separately.
- Link to the electronic start of the Spanish vessel operator-change procedure.
- Link to the existing Cuxhaven fishing school admission form.
- Keep withheld search expectations visible as misses, backed by the research trail.
- Keep joined Search Console reports in the ignored private directory instead of printing private rows.
- Add an offline report of built-page links, metadata, sitemap coverage and territorial records, and a repeatable multilingual search sample.

## 1.22.0 — 2026-12-28

- Add 108 records across the European layer and member states: aid, training, rules, official portals, advice and succession services.
- Name the European fisheries fund on the national and regional aid whose source names it.
- Answer the expected instruments of hundreds of regions, including where nothing was found.
- Block two sites while permission to reuse their pages is pending.
- Read official registers for new calls.
- Read the PDF that a viewer page embeds, as legislation.mt does.
- Run the territory check from the source watch, on changed territories each Monday and by hand, split by country into parallel jobs.
- List unanswered instruments as pending in the weekly territory check, and require them in pull requests.
- Never let another copy of a text clear a dead link, and retry once on 502, 503 and 504.
- Record how to read the pages the check cannot.
- Give the source and territory checks the same second reading as the weekly watch.

## 1.21.0 — 2026-12-26

- Quote the whole limit on the emilia-romagna aid.
- Complete the breton and emilia-romagna calls from their official documents.
- Record the breton aid for a young fisher's first vessel.
- Record the emilia-romagna call for young fishers.
- State the conditions and the public operator of the danish vessel grant.
- Record the danish grant for a first fishing vessel.

## 1.20.0 — 2026-12-26

- Limit the belgian sea day figure and record the dgrm page as a portal.
- Add portal, advice, training and policy records for at, be, de, it and pt.

## 1.19.0 — 2026-12-26

- Name the current holders of the slovenian portal and advisory service.
- Add fisheries programme portals and a slovenian advisory service.

## 1.18.0 — 2026-12-26

- Complete the conditions of the LV, MT, PL and SI training records.
- Add fishing training records for LV, MT, PL and SI.

## 1.17.0 — 2026-12-26

- Limit the croatian course to sea fishing and state the degrees that exempt.
- Add croatian training for commercial fishing.

## 1.16.0 — 2026-12-26

- State both alternative routes into the danish fisher course.
- Add the danish basic fisher training order.

## 1.15.0 — 2026-12-26

- State every condition of the young fisher statute.
- Add the german fisheries transformation centre and close four leads.
- Add the portuguese young fisher statute and log six searches.
- Sample record pages and recheck a page that gains a figure.
- Check browsers weekly and split the pages to read by hand.

## 1.14.0 — 2026-12-26

- `npm run check:figure-years` says which cited Eurostat figures have a newer year.

- A ledger of published figures makes the tests fail if a reading disappears from the data, hand edits included.
- Add short questions, each answered by a record, for taking over in fishing and aquaculture in the 24 countries that had none.

- Figures of a country and of a record keep their earlier readings in `history`; a newer one no longer overwrites them.

- Keep one set of data, corrected over time, instead of yearly editions: files are at `data/`, and the open data at
  `/data/<code>.json` (schema version 2). The `/data/2026/` addresses are no longer built.
- A resource keeps its calls as a history. Each call has a stable `id` and the day it was read (`consultedOn`), and can
  carry its own amounts and conditions; a recorded call is never dropped.
- A source can say where in the page a fact was found, and a resource where its next call is announced. That page is
  watched.

## 1.13.2 — 2026-12-24

- Say that the 2026 Basque first vessel call is closed, give both closing dates and the 40 % rate.
- Record the source hosts that have no permission on file.

## 1.13.1 — 2026-12-23

- Say that the Croatian small coastal fishing permit ends when its holder dies.
- Present Ireland by everything its page now holds, not only by oyster dredge licences.
- Date the end of the 2026 Basque first vessel call as its own page does, 2 November.
- Give one answer about each period: the state read on the day no longer stays as "Open" under a deadline that has passed.
- Say "active, no known open call" when every documented period of a resource has ended.

## 1.13.0 — 2026-12-23

- Add four Irish records: boat licensing, the duty to tell a buyer about licence points, aquaculture licensing
  and the Young Fisher Scheme as launched in 2024.
- Add the Nouvelle-Aquitaine aid for starting or taking over a shellfish farm.
- Close the 2027 oyster dredge licence call and update the Brandenburg fish farming apprenticeship.
- Link the Italian navigation code to each article; the previous addresses opened its first page.
- Say from when the deadline to transfer a Spanish water concession runs.
- Stop naming a resource twice in Hungarian and Slovak headings and complete a Czech sentence on fishing permits.
- Say in the README that the edition covers the 27 member states and link its main pages.
- Pin every workflow action to a commit and let only the deploy job publish the site.
- Escape structured data in breadcrumbs so that a name can never close its script.
- Publish `/.well-known/security.txt` with the private channel for reporting a vulnerability.

## 1.12.3 — 2026-12-23

- Use the css-select release that carries the patched domutils.
- Update the record and country counts in the project story.

## 1.12.2 — 2026-12-23

- Keep Luxembourg search free of the vessel rule and stop calling a fish-farm grant a vessel grant.

## 1.12.1 — 2026-12-23

- Leave Luxembourg out of the fund's vessel rule, which gives it no allocation.
- Word empty need tiles precisely and name the report context group.

## 1.12.0 — 2026-12-23

- Add Belgium, Czechia, Hungary and Slovakia, completing the 27 Member States: records on the Flemish
  fishing licence and first-vessel support, on fishing rights and pond farming, and on aquaculture
  funding, read on 23 December 2026.
- Add Latvia's support for the first acquisition of a fishing vessel, linked to the European measure it applies.

## 1.11.0 — 2026-12-23

- Search result excerpts no longer show the country's name in other languages; the site still finds records
  by those words.
- A search result on a phone is as tall as what it says, not as the longest result of the list.
- Search result excerpts no longer open with the country's name in other languages; the site still finds
  records by those words.
- Add Cyprus, with Greek and the four district units of the fisheries department: three national records
  on the transfer of coastal fishing and aquaculture licences and on onshore fish farms, read on
  22 December 2026.
- Add Luxembourg, with French and its twelve cantons: three national records on aid for recirculation
  aquaculture, the classification of fish farms and the water permit, read on 22 December 2026.
- Add Malta, with Maltese and its sixty-eight localities: three national records on transferring an aquaculture
  permit, passing a fishing licence to a parent or child and registering a local fishing vessel, read on
  22 December 2026.
- Add Lithuania, with Lithuanian and its sixty municipalities: four national records on fishing capacity when a
  vessel changes owner, transferring sea fishing rights, transferring an inland quota and the ownership of farmed
  fish, read on 22 December 2026.
- Add Latvia, with Latvian, its seven state cities and thirty-five municipalities: three national records on leased
  fishing rights, re-registering a commercial fishing licence and the municipal permit to farm fish, read on
  22 December 2026.
- Add Romania, with Romanian, its forty-one counties and Bucharest: four national records on the commercial fishing
  licence when a vessel changes owner, the fishing vessel file, the commercial fishing permit and the aquaculture
  licence when its holder changes, read on 22 December 2026.
- Add Bulgaria, with Bulgarian and its twenty-eight provinces: four national records on registering a fishing
  vessel, the right to use a fish resource, aquaculture registration and the commercial fishing certificate, read
  on 22 December 2026.
- Add Estonia, with Estonian and its fifteen counties: four national records on transferring historical fishing
  rights, the fishing vessel register, commercial fishing permits and the aquaculture activity licence, read on
  22 December 2026.

## 1.10.0 — 2026-12-22

- Spain: the single page for leaving fishing gives way to one page per activity (taking over a fishing vessel, a
  shellfish gathering permit, a mussel raft or a fish farm, and retiring with a vessel) and one on fishing quotas.
  `/es/dejar-la-pesca/` is removed.
- The Netherlands, in Dutch, and Italy, in Italian, have pages on taking over a vessel, a business or a concession.
- Add 22 Spanish, three Dutch and three Italian records, read on 22 December 2026, and correct the wording of
  others against their sources.
- Country pages no longer have a header button to choose a territory.
- Search no longer returns records for a word that only shares its first letters with what they say.
- Search: a country's name, in any of the site's languages, now finds that country's records ("Sweden", "Spanien").
- Prepare the 2027 edition without changing what the site shows: the edition it publishes is now declared, not the
  newest folder, so 2027 can be written on `develop` beside a complete 2026 (`decisions/101`). No record changes.
- Research prompt 1.2.0: a pass for a new year starts from the previous edition's file, marked as something to
  re-read and not to copy, keeps the ids, and is told the reader questions every 2027 record must answer or say its
  source is silent on. `npm run prompt` carries that file into the prompt.
- `npm run validate` no longer reports a territory's records as lost while the newer edition has not yet written that
  territory; a territory that is written and drops a record is still reported.
- Add `npm run report:readiness -- 2027`, which counts per territory file what the earlier edition holds, what
  carries a call, a figure or news, which calls were live, which records leave a reader question open and what the
  new edition has written.
- Search: a few everyday words ("piscifactoría", "mejillonera") now find the records they describe.
- Search results word a record's state instead of showing its code, and excerpts leave out source boilerplate.
- The about pages count the countries from the data instead of a written figure.

## 1.9.0 — 2026-12-22

- Let readers leave an optional contact email on the shared report form so that the maintainer can reply or ask for clarification.
- Add Denmark, with Danish: five national records on the fishing licence at a change of owner, quota transfer,
  the ship register, loan quotas for first-time established fishers and aquaculture approval, read on 22 December 2026.
- Slovenian: the interface phrases that named a place with "na območju »…«" now read naturally for the country
  and for a region.
- Fix the European page on narrow phones: the member states table no longer lets the whole page scroll sideways.
- Spain has a page for somebody leaving fishing or aquaculture (`/es/dejar-la-pesca/`): what changes hands, the
  boat, its operator, the licence, the fishing opportunities and the regional permits, each as the record that
  says who decides it, and what the page does not cover.

## 1.8.0 — 2026-12-22

- The edition now holds 89 records, up from 75.
- Galicia: three records for somebody taking over, on the vessel's exploitation permit when the owner
  changes, handing over a mussel raft concession and the on-foot shellfishing permit.
- Spain: two national records for somebody taking over a fishing vessel, on reporting the change of owner
  within three months and the change of operator. The coverage note now counts eight regions, not seven.
- Fix wording found in a site review: no call is called open on the Slovenian page, the Croatian and Spanish
  licence cards name the step with the authority, the European
  first-vessel card reads in each country's language and the country menu's second names are 16 px.
- Record on the Swedish and Slovenian pages what was found about first-vessel support.
- Add Sweden, with Swedish and its twenty-one counties: seven national records on the fishing licence, vessel
  ownership, fishing opportunities, fishing leases and aquaculture start-up aid, read on 15 December 2026.
- Add Slovenia, with Slovenian and its twelve statistical regions: the water permit transfer and an aquaculture
  investment call, read on 15 December 2026.
- Re-read every cited page once a week in GitHub Actions and report on an issue what changed, what is new and
  what has to be read by hand (`docs/source-watch.md`). A page nothing could read is never counted as verified.
- Ireland: the oyster dredge licence record now states the 2027 round, open until 12 noon on 18 December
  2026, and that only applicants with boats on the sea fishing boat register are accepted.

## 1.7.0 — 2026-12-14

- Add the Mar 2030 aid for a young fisher's first vessel in mainland Portugal, quoted from the
  programme's own call and the consolidated regulation on 14 December 2026. The edition now holds 75 records.
- Keep the sitemap date of the published "about" pages, which the analytics notice had removed.

## 1.6.0 — 2026-12-14

- Say on every page who maintains the site and that it is free, and describe in `llms.txt` what the directory
  holds and what it is not.
- State that a removal request is checked and honoured within seven days.
- Give every address in the sitemap a date that somebody stated.
- Word the interface as FarmSuccession does in the languages both write, with its grammar checks.

## 1.5.0 — 2026-12-14

- Add twelve records, each quoted from its source on 14 December 2026: help for starting out in Finland
  and the aid for a first vessel there, the Corsican and Basque aid for young fishers, how to hand over a
  fishing vessel in Crete and Thessaly, the closed 2025 calls for young fishers and fish farmers in Veneto,
  fish-farming apprenticeship in Brandenburg and how to set up a fish farm in Portugal. The edition now holds
  74 records.

## 1.4.0 — 2026-12-14

- A source whose legal notice neither grants nor reserves quoting can now be cited, with short attributed
  quotes and a link; a notice that reserves those uses, a refusal or a request to be taken out still keeps
  it out. No record changes in this version.

## 1.3.0 — 2026-12-13

- The project page says why succession in fishing matters, how the directory started, with a link to
  FarmSuccession, and what keeping it costs.

## 1.2.1 — 2026-12-06

- Add Schleswig-Holstein’s aid for a first fishing vessel, up to 40% of the cost, quoted from the federal
  Förderdatenbank on 6 December 2026. The edition now holds 62 records.

## 1.2.0 — 2026-12-06

- Add Croatia: the aid for a young fisher’s first vessel, handing on a sea fishing licence and the
  freshwater commercial licence, quoted from Narodne novine on 6 December 2026. The edition now holds
  61 records across twelve countries and the EU framework.
- Publish the site in Croatian.
- Add Lower Saxony’s aid for a young fisher’s first vessel, and confirm the status of the EU rule
  and the Mecklenburg-Vorpommern and Lower Saxony aids against their sources.
- Compare all 27 member states on the EU page — age of the fleet workforce, vessels and aquaculture —
  in a table that folds away and sorts by any column.
- Fold the territories that have no records of their own on country pages, so the ones that do come
  first.

## 1.1.1 — 2026-12-06

- Cite the current consolidated text of the Polish sea fisheries act (Dz.U. 2025 poz. 590) in the
  fishing-licence record; the 2024 text it cited expired on 5 May 2025. The quoted rule is unchanged.

## 1.1.0 — 2026-12-05

- Add Ireland, Austria, Finland and Greece: 13 verified records, which brings the edition to 57 across
  eleven countries and the EU framework, each quoted from its official source on 5 December 2026.
- Publish the site in Finnish and Greek.
- Show fishing in figures on every country page: the age of the people working in the fishing fleet
  (STECF), the vessels in the fleet register and aquaculture production (Eurostat), with the EU
  reference and the year of each figure.
- Say who is behind the project and why access is free.
- Link the regional first-vessel aids to the EU measure they apply.
- Lighten the logo, square the favicon, let the mark fill the app icons and round the flags.

## 1.0.2 — 2026-12-05

- Add Portugal, Italy, the Netherlands, Germany, France and Poland: 44 verified records across seven
  countries and the EU framework, each quoted from its official source on 5 December 2026.
- Publish the site in Portuguese, Italian, Dutch, German, French and Polish.
- Serve the site at fisheriessuccession.eu, without www, as its canonical address.
- Cite a host only after its reuse terms have been read and recorded; statutes that copyright law
  leaves free are recorded with the law that frees them, never on the strength of silence.

## 1.0.1 — 2026-12-05

- Use the configured www domain as canonical and in the sitemap and IndexNow submissions.
- Point the report form at the FisheriesSuccession Formspree endpoint.
- Use GitHub Actions compatible with Node.js 24.

## 1.0.0 — 2026-12-04

- Publish fifteen verified records: the EU framework, Spain and seven of its communities.
- Let readers search, browse by territory and report a change.

### Changed

- Lithuania, France and Italy: regional questions answered.
- Quotes corrected in País Vasco, Galicia, Veneto, West Pomerania and Wallonia after the live check.
