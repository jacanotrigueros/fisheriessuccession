// @ts-check
/**
 * Public Formspree endpoint. Empty keeps the working email fallback. This is never an account or API secret.
 * The Formspree project only accepts reports sent from fisheriessuccession.eu, so a local build cannot
 * prove delivery.
 */
export const reportEndpoint = "https://formspree.io/f/xzegpore";

if (reportEndpoint && !/^https:\/\/formspree\.io\/f\/[a-zA-Z0-9]+$/u.test(reportEndpoint)) {
  throw new Error("reportEndpoint must be empty or an HTTPS Formspree /f/ endpoint");
}
