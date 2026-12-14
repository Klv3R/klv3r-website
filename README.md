# klv3r - Digital & Abstract Art

A static art portfolio website, hosted for free on GitHub Pages with HTTPS and CDN delivery.

**Live site:** https://klv3r.github.io/klv3r-website/
**Repository:** https://github.com/Klv3R/klv3r-website

## Pages

| Page | File |
|---|---|
| Home | `index.html` |
| About | `about.html` |
| Gallery (filters + full-size viewer) | `gallery.html` |
| Exhibitions | `exhibitions.html` |
| Contact | `contact.html` |
| Custom 404 error page | `404.html` |

Try the 404 page: https://klv3r.github.io/klv3r-website/this-page-does-not-exist

## Tools used

HTML, CSS and JavaScript, Git and GitHub, GitHub Pages, and Lighthouse in Google Chrome. Images were converted to WebP with a Python script (Pillow).

## Hosting, HTTPS, CDN and auto-deploy

- **Hosting:** GitHub Pages, serving the `main` branch from the repository root.
- **HTTPS:** enforced by GitHub Pages (certificate managed automatically).
- **CDN:** GitHub Pages serves files from a global CDN, so pages are cached close to visitors.
- **Auto-deploy:** every `git push` to `main` republishes the site automatically.

## Architecture

![Architecture diagram](docs/architecture.png)

User -> DNS -> CDN edge (HTTPS) -> GitHub Pages origin. The developer pushes to the GitHub repository, and GitHub Pages deploys automatically.

## Performance results (Lighthouse, Mobile)

| Metric | Before | After |
|---|---|---|
| Performance | 90 | 100 |
| Accessibility | 100 | 100 |
| Best Practices | 100 | 96 |
| SEO | 91 | 100 |
| Page size (home) | 11.9 MB | 51.3 kB |
| LCP | 1.0 s | 1.0 s |

Full details: [reports/comparison.md](reports/comparison.md). Reports: [before](reports/lighthouse-before.html), [after](reports/lighthouse-after.html).

## Optimizations

PNG to WebP conversion and resizing, lazy loading, explicit image dimensions, minified CSS and JS, `defer` on scripts, and a meta description.

## Repository structure

```
index.html  about.html  gallery.html  exhibitions.html  contact.html  404.html
css/        style.css
js/         main.js
images/     optimized WebP artwork
reports/    lighthouse-before.html, lighthouse-after.html, comparison.md
docs/       architecture.png
README.md
```
