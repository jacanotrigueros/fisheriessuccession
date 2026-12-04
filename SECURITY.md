# Security policy

Use GitHub's private vulnerability reporting on this repository (Security → Report a vulnerability), or write to
[contact@fisheriessuccession.eu](mailto:contact@fisheriessuccession.eu). Say what you did, what happened and what you
expected. Please do not open a public issue for something exploitable, and do not test against third-party portals.

The site is static. It sets no cookies and has no accounts. Two services can receive a request from it: GoatCounter,
when the publishing build configures it, and Formspree, only when a reader sends the report form. The checks read
public pages, never execute them, and never disable certificate verification.

One advisory stays open: `npm audit` reports CVE-2026-93748 in a dependency of Astro with no patched release. Astro only
uses it to cache remote images while building, and this site allows none; a test keeps it that way.
