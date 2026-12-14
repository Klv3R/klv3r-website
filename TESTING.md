# Testing

**Environment:** Google Chrome (Incognito), live site https://klv3r.github.io/klv3r-website/. Test data only.
**Evidence:** screenshots in `reports/screenshots/` and Lighthouse reports in `reports/`.

Optional command-line check (Windows 10+, macOS and Linux have `curl`):
```
curl -I https://klv3r.github.io/klv3r-website/
curl -I https://klv3r.github.io/klv3r-website/abc
```
The first should show `200`, the second `404`.

## Test cases

| ID | Test | Steps | Expected result | Result | Evidence |
|---|---|---|---|---|---|
| T1 | Site loads over HTTPS (success) | Open the live URL | Page loads, URL starts with `https://`, browser shows a secure connection | PASS | `reports/screenshots/01-site-https.png` |
| T2 | Auto-deploy (success) | Edit a file, `git commit`, `git push`, watch **Actions** | "pages build and deployment" turns green and the live site shows the change without manual upload | PASS (resources page icons updated after a push) | Actions tab; commit history |
| T3 | Performance after optimization (success) | Lighthouse, Mobile, all categories | Performance at least 90 | PASS (100; before: 75) | `reports/lighthouse-after.html` |
| T4 | Navigation, filters and downloads (success) | Click every menu link; use News filters; click all four Download buttons | Every page opens; filters show matching articles only; files download | TO CONFIRM (also passed in a local automated browser test before deploy) | `reports/screenshots/03-download-works.png` |
| T5 | Unknown URL (**controlled failure**) | Open `/abc` (a page that does not exist) | HTTP 404 and the custom page "This page wandered off the canvas", with working buttons back to Home and News; no browser error page | TO CONFIRM | `reports/screenshots/02-custom-404.png` |

After you run T4 and T5 on the live site, change `TO CONFIRM` to `PASS` (or record what failed and how you fixed it).

## Measured performance (T3 detail)

| Metric | Before | After |
|---|---|---|
| Performance | 75 | 100 |
| Accessibility | 100 | 100 |
| Best Practices | 96 | 96 |
| SEO | 91 | 100 |
| LCP | 14.8 s | 1.0 s |
| Transferred | 11.6 MB | 41.0 kB |
