# FisheriesSuccession

A directory of official resources for taking over professional fishing and aquaculture businesses in Europe, at sea and in inland waters. Recreational fishing is excluded. Every fact links to a public source and the date it was read.

The 2026 edition holds 62 resources covering the EU framework and twelve countries: Austria, Croatia, Finland, France, Germany, Greece, Ireland, Italy, the Netherlands, Poland, Portugal and Spain. Coverage differs from one territory to another. [Aquatic scope](docs/aquatic-scope.md) explains the activities and the European statistics, and [territorial coverage](docs/territorial-coverage.md) how readers navigate Spain. The site is published by hand, following [deployment](docs/deployment.md).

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

Edition files are in `data/editions/`. Their evidence and unresolved leads are in `research/`. Source reuse terms are in `config/source-terms.json`. Use `npm run prompt -- 2026 es/galicia` to generate a research brief with the current schemas and context. Use `npm run report` to regenerate the research findings after editing the edition.

The Astro build writes into `frontend/dist/`. The canonical address is in `frontend/site.config.mjs` and the report form's Formspree endpoint in `frontend/reporting.config.mjs`. The public address is contact@fisheriessuccession.eu.

The directory is based on FarmSuccession's code at `04ec4879d222515c1395a45626ddbc3d5c13d522`, by José Antonio Cano Trigueros, adapted for fisheries under [CC BY 4.0](LICENSE).

## Commits

The `pre-commit` formats staged files with `lint-staged`. The `pre-push` runs the root `npm run check`. Run `npm run check --prefix frontend` separately. The `commit-msg` hook checks the commit subject and identity.
