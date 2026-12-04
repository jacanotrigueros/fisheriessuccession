# FisheriesSuccession: scope, inheritance and European data

Updated: 2026-11-29. This is a product scope and research plan, **not** an assertion that all the activities or countries already have published records.

## Scope

The directory supports generational succession and entry into three professional activities:

1. **Marine capture fisheries:** fishing vessels, transfer of businesses and vessel interests, vessel licences and fishing rights, professional qualifications, public grants and training.
2. **Inland capture fisheries:** professional extraction of wild fish in rivers, lakes and other inland waters. These permits and rights must never be inferred from rules for sea-going vessels.
3. **Aquaculture:** freshwater and marine cultivation of fish, molluscs, crustaceans, algae and other farmed aquatic organisms; fish farms, shellfish sites and other licensed facilities. Focus on establishment, succession, transfer of holdings, sites, business activity, authorisations, finance and training.

Recreational and sporting fishing are excluded. Wild capture is not aquaculture; ownership of a facility does not automatically transfer its authorisation. Legal requirements must be established from a named national or regional source.

## What is inherited from FarmSuccession

Reuse the static Astro site, accessibility standards, translations, evidence-led record cards, source dates and quotes, status vs application-period distinction, Pagefind search, EU/country/region layering, edition validation and public-corpus tests. These components work for fish farms as well as agricultural holdings.

**Do not** inherit agricultural facts, agricultural programme eligibility, farm-survey figures, land banks or land-area figures as if they described aquaculture. Likewise, a country shell with no independently documented aquatic resource must never be counted as researched coverage.

The old `sectors` vocabulary in `schema/edition.schema.json` still describes agriculture/livestock/forestry. It is not adequate for aquatic activities. Before adding sector-specific aquatic records, replace or version it with validated activity codes such as `MARINE_CAPTURE`, `INLAND_CAPTURE`, `MARINE_AQUACULTURE` and `FRESHWATER_AQUACULTURE`. Cross-cutting sources can cover several codes. Carry these through the generator, types, search facets, translations, frontend, research briefs and tests together, in a separate atomic change. **Do not attach an invented sector code to existing vessel records.**

## Europe: published observations, not unverified opportunities

The fisheries counterpart to FarmSuccession's EU country age/holding comparison uses separate indicators. The values are recorded with year and source in [european-aquatic-2024.json](../data/insights/european-aquatic-2024.json).

- **Eurostat**, 2024: total EU aquaculture output about 1 million tonnes, worth about €4.6 billion; Spain 246,137 t, France 181,434 t, Greece 127,493 t, Italy 98,051 t, Poland 43,554 t. Source: https://ec.europa.eu/eurostat/en/web/products-eurostat-news/w/ddn-20260423-3
- **FAO/EIFAAC**, 2024: freshwater aquaculture and freshwater capture production by country, in tonnes; these are different statistical measures. The capture table does not count professional licences or succession opportunities. Source: https://www.fao.org/eifaac/data/en
- **Eurostat**, 2024: 68,863 EU catching vessels, a fleet measure, not a count of owners. Source: https://ec.europa.eu/eurostat/en/web/products-eurostat-news/w/ddn-20260216-2
- **STECF**, 2026 plenary review: about 13,000 aquaculture enterprises estimated for 2024, not necessarily 13,000 sites. Source: https://stecf.jrc.ec.europa.eu/documents/d/stecf/stecf_plen_26-03
- **European Commission**, June 2026 social report: among fisheries workers, share under 40 declined from 31% in 2017 to 26% in 2023. That is **not** the age distribution of the owners of aquaculture holdings. Source: https://oceans-and-fisheries.ec.europa.eu/news/commission-publishes-first-annual-social-report-fisheries-aquaculture-and-fish-processing-2026-06-22_en

These indicators must never be combined into a single succession index or compared as identical units. The absence of a harmonised age series for operators of fish farms is a documented gap.

## Territorial research priority

The first national edition is Spain. **Initial discovery now covers all twelve countries already published by FarmSuccession: AT, HR, FR, DE, GR, HU, IT, NL, PL, PT, RO and ES.** This reuse cohort is documented in [EU research priorities](research-priorities-eu-2026.md) and the [territorial hub/region mapping](farm-territory-reuse-for-fisheries.md). It does **not** claim these fisheries territories or resources are validated or live. The original country lists below remain **sector-production research leads**, not the agreed country-release order:

- **Marine capture and vessel transfers:** Spain, France, Portugal, Italy, Greece, Denmark, then Croatia and Ireland. Research the legal transfer mechanics and actual authorising body before proposing records.
- **Aquaculture (marine and freshwater):** Spain, France, Greece, Italy and Poland lead the EU by 2024 aquaculture production volume. Expand to Denmark, Ireland and the Netherlands by sub-sector and source availability.
- **Inland capture:** Finland, Germany, Poland, Sweden and Hungary are the leading EU-country volumes in the cited FAO/EIFAAC 2024 freshwater capture series. Production numbers do not prove that a relevant professional succession programme exists.
- **Freshwater fish farms:** France, Poland, Italy, Hungary and Czechia are leading EU-country volumes in the 2024 FAO/EIFAAC freshwater aquaculture series.

For every EU country the Commission's [Aquaculture Assistance Mechanism country portal](https://aquaculture.ec.europa.eu/country-information) lists authorities, legal context, national plans, procedures and public contacts. It is a _lead for verification_, not permission to copy text nor proof that a transferable aquaculture business or aid scheme exists. Regional layers follow the competent authorities; a coastline or lake location alone never determines jurisdiction.

Next document **specific** resources on permits, transfers, young entrants, access to licensed aquaculture sites, training, aid and independent guidance, with links, consultation dates and reuse permissions. Distinguish marine / inland and capture / cultivation at source level.
