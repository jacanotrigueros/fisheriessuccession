# FisheriesSuccession

A directory of official resources for taking over professional fishing and aquaculture businesses in Europe, at sea and in inland waters. Recreational fishing is excluded. Every fact links to a public source and the date it was read. The site is [fisheriessuccession.eu](https://fisheriessuccession.eu).

The 2026 edition covers the EU framework and national editions of all 27 EU member states. Coverage differs from one territory to another. It is a directory, not a replacement for the official services. [What the research found](research/findings-2026.md) gives the figures and gaps, [Aquatic scope](docs/aquatic-scope.md) the activities and European statistics, and [decisions](decisions/) why each rule is the way it is.

## Start here

- [Every country](https://fisheriessuccession.eu/)
- [Search across Europe](https://fisheriessuccession.eu/search/)
- [Open data, one JSON file per country](https://fisheriessuccession.eu/data/)
- [Spain](https://fisheriessuccession.eu/es/)
- [France](https://fisheriessuccession.eu/fr/)
- [Italy](https://fisheriessuccession.eu/it/)
- [Portugal](https://fisheriessuccession.eu/pt/)
- [Netherlands](https://fisheriessuccession.eu/nl/)
- [Ireland](https://fisheriessuccession.eu/ie/)

Each country page is written in the language of the country.

## Develop

Use Node.js 24.

```sh
npm ci
npm ci --prefix frontend
npm run check
npm run validate
npm run check --prefix frontend
npm run dev --prefix frontend
```

Edition files are in `data/editions/`. Their evidence and unresolved leads are in `research/`. Source reuse terms are in `config/source-terms.json`. Use `npm run prompt -- 2026 es/galicia` to generate a research brief with the current schemas and context. Use `npm run report` to regenerate the research findings after editing the edition. The edition the site shows is declared in `src/editions.ts`; a newer folder is an edition in preparation, and `npm run report:readiness -- 2027` says how far it has got. [Planning the 2027 edition](docs/edition-2027.md) says how it is prepared and published.

The Astro build writes into `frontend/dist/`. The site is published by hand from `master`, following [deployment](docs/deployment.md). The public address is contact@fisheriessuccession.eu, and [PRIVACY.md](PRIVACY.md) says what the site measures.

[`AGENTS.md`](AGENTS.md) is the working contract and [CONTRIBUTING.md](CONTRIBUTING.md) the guide for contributors.

The directory is based on [FarmSuccession](https://github.com/jacanotrigueros/farmsuccession)'s code at `04ec4879d222515c1395a45626ddbc3d5c13d522`, by José Antonio Cano Trigueros, adapted for fisheries.

## Licence

[CC BY 4.0](LICENSE) covers the maintainer's own descriptions, documentation, code and selection of the directory. Third-party quotations, documents, databases and dependencies keep their own rights.

## Commits

The `pre-commit` formats staged files with `lint-staged`. The `pre-push` runs the root `npm run check`. Run `npm run check --prefix frontend` separately. The `commit-msg` hook checks the commit subject and identity.
