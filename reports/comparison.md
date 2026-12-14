# Performance comparison: before vs after optimization

Tested with Lighthouse in Google Chrome (Incognito, Mobile) on https://klv3r.github.io/klv3r-website/

| Metric | Before | After | Change |
|---|---|---|---|
| Performance score | 75 | 100 | +25 |
| Accessibility score | 100 | 100 | no change |
| Best Practices score | 96 | 96 | no change |
| SEO score | 91 | 100 | +9 |
| Largest Contentful Paint (LCP) | 14.8 s | 1.0 s | about 14x faster |
| Page size (home page, transferred) | 11.6 MB | 41.0 kB | about 99.6% smaller |
| Requests (home page) | 7 | 7 | no change |

Reports: `lighthouse-before.html` and `lighthouse-after.html` (this folder).

## What was changed

- Images: resized and converted from PNG (about 2.8 to 3.1 MB each) to WebP (about 4 to 37 KB each).
- `width`, `height`, `loading="lazy"` and `decoding="async"` on images; the hero image uses `fetchpriority="high"` and responsive `srcset`.
- CSS and JavaScript minified; script loaded with `defer`.
- Meta description and theme color added (SEO 91 to 100).

## Notes

- Best Practices was 96 in both runs, so the optimization did not change it. Its cause was not investigated; the flagged item is listed in the Best Practices section of the Lighthouse reports.
- Lighthouse scores vary slightly between runs; both runs used the same settings and URL.
