# Performance comparison: before vs after optimization

Tested with Lighthouse in Google Chrome (Incognito, Mobile) on https://klv3r.github.io/klv3r-website/

| Metric | Before | After | Change |
|---|---|---|---|
| Performance score | 90 | 100 | +10 |
| Accessibility score | 100 | 100 | no change |
| Best Practices score | 100 | 96 | -4 |
| SEO score | 91 | 100 | +9 |
| Page size (home page, transferred) | 11.9 MB | 51.3 kB | about 99.6% smaller |
| Requests (home page) | 7 | 7 | no change |
| Largest Contentful Paint (LCP) | 1.0 s | 1.0 s | no change |
| Total Blocking Time (after) | n/a | 10 ms | |
| Cumulative Layout Shift (after) | n/a | 0 | |

Reports: `lighthouse-before.html` and `lighthouse-after.html` (this folder).

## What was changed

- Images: resized and converted from PNG (about 2.8 to 3.1 MB each) to WebP (about 4 to 37 KB each).
- Responsive images: 800 px versions in the gallery, 1600 px versions only in the full-size viewer.
- `width`, `height`, `loading="lazy"` and `decoding="async"` added to images (the hero image uses `fetchpriority="high"`).
- CSS and JavaScript minified; script loaded with `defer`.
- Meta description and theme color added (SEO score 91 to 100).

## Notes

- The "before" Lighthouse run showed a warning that the page loaded too slowly and results might be incomplete, so its Performance score (90) is probably optimistic. The page-size drop (11.9 MB to 51.3 kB) is the clearest measure of the improvement.
- LCP was 1.0 s in both runs on this network. The simulated Lighthouse conditions limit how much LCP can show.
- Best Practices fell from 100 to 96 in the "after" run. The cause was not investigated; open the Best Practices section of `lighthouse-after.html` to see the item.
