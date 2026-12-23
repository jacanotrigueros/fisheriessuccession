# Security policy

Use GitHub's private vulnerability reporting on this repository (Security → Report a vulnerability), or write to
[contact@fisheriessuccession.eu](mailto:contact@fisheriessuccession.eu). Say what you did, what happened and what you
expected. Please do not open a public issue for something exploitable, and do not test against third-party portals.

The site is static. It sets no cookies and has no accounts. Two services can receive a request from it: GoatCounter,
when the publishing build configures it, and Formspree, only when a reader sends the report form. The checks read
public pages, never execute them, and never disable certificate verification.

No advisory is open: `npm audit` answered with zero for the root project and the site on 23 December 2026. Remote images
stay switched off, and a test keeps them off. Every workflow action is pinned to a commit and only the deploy job may
write to Pages; tests fail when either stops being true.
