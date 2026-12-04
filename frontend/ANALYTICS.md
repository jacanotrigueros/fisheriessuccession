# GoatCounter

The site uses the same minimal, first-party GoatCounter client as FarmSuccession. It counts page views and
the origin of external referrers, and sends only the page path, its title and the site's own search filters. It sets no cookies and no browser storage, and it respects Do Not Track and Global
Privacy Control.

It is off by default. The publishing workflow passes the repository variable `GOATCOUNTER_ENDPOINT`
(`https://<code>.goatcounter.com/count`) to the build; without it, no script is included and the privacy
text does not mention GoatCounter.

In the GoatCounter account, keep sessions, individual page views, screen size, regions, language and
campaigns off, and set data retention to 400 days: the published privacy text says so.

FarmSuccession's audit of 29 November 2026 found no public processor agreement (GDPR Article 28) for the
hosted service and no objection control for readers in France. The same open points apply here before this
counting is described as exempt from consent.
