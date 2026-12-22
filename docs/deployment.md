# Release and domain checklist (FisheriesSuccession)

The canonical public address is **https://fisheriessuccession.eu**. This does not mean the site is already published.

## Repository release

1. Run `npm ci`, `npm ci --prefix frontend`, `npm run check` and `npm run check --prefix frontend` with Node 24. Do not treat a skipped GitHub Actions run as a successful check.
2. Review the records. PE401E and PE401C stay out until the Xunta authorises quoting and linking them. After publishing, send a test report from the site and check that it arrives: Formspree only accepts reports from the production domain. Also check that contact@fisheriessuccession.eu receives and sends.
3. Merge approved changes to `develop`. A release PR from `develop` to `master` must update the version and `CHANGELOG.md`, preserving the project's manual publication policy.
4. Dispatch **Publish the site** manually on the `master` branch only. The workflow validates the data and site, builds search bundles, and deploys through GitHub Pages. It refuses any other branch.

## Publishing a new edition (2027 and after)

The site shows the edition `CURRENT_EDITION` declares in `src/editions.ts` (`decisions/101`). A newer folder under
`data/editions/` is an edition in preparation and is not built. Moving on is one pull request into `develop`, then the
release as above:

1. Every territory has had its pass and `npm run validate` reports no error. `npm run report:readiness -- <year>` shows
   what is left.
2. Change `CURRENT_EDITION` to the new year.
3. List the retired edition in `frontend/archives.json` with the last release tag that published it (`decisions/038`).
   The test `an edition the site no longer shows is archived` fails until it is there.
4. Write `data/manifests/<year>.sha256` with `npm run --silent checksums:edition -- <year>`.
5. Update the copyright years and the suggested citation in `LICENSE`, and the edition and counts in `README.md`.
6. Regenerate `research/findings-<year>.md` with `npm run report`, read `npm run diff -- <previous> <year>`, and write the
   changelog from that diff rather than from the commits.
7. Run `npm run check` and `npm run check --prefix frontend`, and after publishing check `/<previous year>/`, which must
   serve the retired edition.

## GitHub Pages and the .eu domain

These are account/repository operations, not commits. The founder must choose whether and when to make the repository public and to publish.

- GitHub Pages on GitHub Free requires the repository to be public. Private repository Pages requires an eligible paid plan. Making the repository public exposes its source, so review it first.
- Verify the domain in GitHub's account settings if GitHub asks for ownership verification; keep the TXT challenge record after verification.
- In **Settings → Pages**, select GitHub Actions as source and set the custom domain to `fisheriessuccession.eu`. This setting, not the CNAME in a custom Actions artifact, tells Pages which domain to serve.
- In **Settings → Secrets and variables → Actions → Variables**, add `SITE_DOMAIN` with `fisheriessuccession.eu` and `GOATCOUNTER_ENDPOINT` with `https://fisheriessuccession.goatcounter.com/count`.
- In OVHcloud DNS for the **.eu** zone, after checking existing records, direct the apex (@) to the four GitHub Pages A records: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`.
- If using IPv6, add the four AAAA records: `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`.
- Point `www.fisheriessuccession.eu` to `jacanotrigueros.github.io.` with a CNAME (not an A record). Remove any conflicting OVHcloud parking redirects/records first.
- After Pages verifies DNS and issues a certificate, enable **Enforce HTTPS**. Confirm root, `/eu/`, `/es/`, a resource page, `/favicon.svg`, `/favicon.ico`, `robots.txt`, and `sitemap.xml` over HTTPS. Check canonical tags against the `.eu` host.

The separately purchased **fisheriessuccession.com** should redirect permanently to the same path and query on `.eu`, for both HTTP and HTTPS and both `www` and apex. An OVH HTTP-only forwarding setting does **not** accomplish HTTPS forwarding. Use a separately configured TLS-capable redirect provider after evaluating its cost and settings; no redirect provider is configured by this repository.

Official documentation:

- https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site
- https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https
