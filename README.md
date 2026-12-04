# kajal.digital — v0.1
Static personal website. No dependencies or build step.

## Local preview
Extract these files into the repository root on the develop branch. Run `python -m http.server 8000` and open http://localhost:8000/.

## Before production
- Review all copy and confirm the ATG URL, LinkedIn and GitHub links.
- Confirm permission to disclose career achievements. Numerical project metrics are intentionally omitted until cleared.
- Confirm public portrait use. The supplied portrait is unchanged.
- Add verified professional email if desired; no form or email address is invented.
- Add GA4 only after measurement ID and privacy requirements are confirmed.
- Add individual case-study and article pages when content is ready. Current navigation uses real on-page sections; no fake articles.
- Verify custom domain in GitHub before DNS cutover, configure Pages and custom domain, preserve DNS verification records, then validate HTTPS and redirects. CNAME deliberately deferred until deployment.
- Validate live structured data, sitemap and canonical URLs in Search Console after deployment.
