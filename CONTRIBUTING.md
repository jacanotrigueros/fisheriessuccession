# Contributing

[AGENTS.md](AGENTS.md) is the working contract; where the two disagree, it wins.

**Welcome:** a better source than the one cited, a change with the page that shows it, a territory nobody has documented.
**Not accepted:** a record without a public source, the date it was read and verbatim quotes.

Use Node.js 24. Run `npm ci` and `npm ci --prefix frontend`, work on a branch from `develop` and open the pull request
against `develop`. Run `npm run check` and `npm run check --prefix frontend` before sharing it. Keep data and code in
separate commits, and follow [the research process](prompts/research-territory.md) for data.

The `pre-commit` formats staged files with `lint-staged`. The `pre-push` runs the root `npm run check`. The `commit-msg` hook checks the commit subject and identity.

`master` holds releases only. The site is published from `master` by hand, following [deployment](docs/deployment.md).
