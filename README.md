# klv3r Art Club - Static Website

A fast, free website for a student club: **news, events and downloadable resources**, with no server to maintain and no hosting fees. It is hosted on GitHub Pages with HTTPS, CDN delivery and automatic deployment on every `git push`.

- **Live site:** https://klv3r.github.io/klv3r-website/
- **Repository:** https://github.com/Klv3R/klv3r-website
- **Content:** all text, dates and files are **sample/test data**. No personal or confidential data is stored.

## Pages

| Page | File | Purpose |
|---|---|---|
| Home | `index.html` | Hero, latest news, next events |
| News | `news.html` | Six articles with topic filters |
| Events | `events.html` | Workshops and showcase, plus calendar download |
| Resources | `resources.html` | Four downloadable files (3 PDF, 1 calendar) |
| Contact | `contact.html` | "Join the club" demo form (nothing is sent or stored) |
| Custom 404 | `404.html` | Friendly error page for unknown URLs |

## Architecture

```mermaid
flowchart LR
  subgraph V["Visitor path (every page view)"]
    U["User<br/>web browser"] -->|"1. DNS lookup"| D["DNS<br/>resolves klv3r.github.io"]
    D -->|"2. CDN address"| C["CDN edge<br/>GitHub Pages CDN<br/>HTTPS + caching"]
    C -->|"3. cache miss"| O["Origin<br/>GitHub Pages hosting<br/>static files"]
  end
  subgraph P["Deploy path (every git push)"]
    Dev["Developer<br/>local Git"] -->|"git push"| R["Source repository<br/>GitHub: Klv3R/klv3r-website<br/>branch main"]
    R -->|"triggers"| B["Auto build and deploy<br/>GitHub Pages"]
    B -->|"publishes files"| O
  end
```

Source files: [`docs/architecture.mmd`](docs/architecture.mmd) (Mermaid). Backup images: [`docs/architecture-mermaid.png`](docs/architecture-mermaid.png) and [`docs/architecture.png`](docs/architecture.png).

## Installation

No build step and no dependencies are needed.

1. Install [Git](https://git-scm.com/) and a web browser.
2. Clone the repository:
   ```
   git clone https://github.com/Klv3R/klv3r-website.git
   cd klv3r-website
   ```
3. Open `index.html` in a browser (double-click), **or** serve it locally (needed to test the 404 page and downloads properly):
   ```
   python -m http.server 8000
   ```
   then visit http://localhost:8000

## Configuration

Hosting is configured once in the GitHub repository (**Settings > Pages**):

| Setting | Value |
|---|---|
| Source | Deploy from a branch |
| Branch / folder | `main` / `(root)` |
| Enforce HTTPS | On |
| Custom domain | Not used (the free `github.io` address is the public URL) |

Other notes:
- `404.html` in the repository root is served automatically by GitHub Pages for unknown URLs. It computes a `<base>` tag so its links work under `/klv3r-website/`.
- No environment variables, API keys or secrets are required.

## Operation

**Update content**
1. Edit the HTML files (for example add an article in `news.html` or an event in `events.html`).
2. Commit and push:
   ```
   git add -A
   git commit -m "Describe your change"
   git push
   ```
3. GitHub Pages redeploys automatically. Check the **Actions** tab for the green "pages build and deployment" run. The CDN may take up to about 10 minutes to refresh cached pages.

**Add a download:** put the file in `downloads/` and add a card in `resources.html` with a `download` attribute.

**Add images:** resize to about 800 px wide, convert to WebP, and use `width`, `height` and `loading="lazy"` on the `<img>`.

## Testing

Full plan, evidence and results: [`TESTING.md`](TESTING.md). Summary:

| # | Test | Type | Result |
|---|---|---|---|
| T1 | Site loads over HTTPS | Success | See TESTING.md |
| T2 | Auto-deploy after `git push` | Success | See TESTING.md |
| T3 | Lighthouse after optimization (Performance at least 90) | Success | See TESTING.md |
| T4 | Navigation, filters and downloads | Success | See TESTING.md |
| T5 | Unknown URL shows custom 404 | **Controlled failure** | See TESTING.md |

## Performance results (Lighthouse, Mobile, Incognito)

| Metric | Before | After |
|---|---|---|
| Performance | 75 | **100** |
| Accessibility | 100 | 100 |
| Best Practices | 96 | 96 |
| SEO | 91 | **100** |
| Largest Contentful Paint | 14.8 s | **1.0 s** |
| Page size (home, transferred) | 11.6 MB | **41.0 kB** |
| Requests (home) | 7 | 7 |

Reports: [before](reports/lighthouse-before.html) | [after](reports/lighthouse-after.html) | [comparison](reports/comparison.md)

**Optimizations:** PNG to resized WebP images (about 2.8 MB to 4-37 KB each), explicit image dimensions, lazy loading, high priority hero image, minified CSS and JS, `defer` on scripts, meta descriptions.

## Security, secrets and cost

**Security**
- HTTPS is enforced by GitHub Pages (certificate managed automatically). There is no server, database or login, so the attack surface is small.
- The repository is public, so everything in it is public. Only sample data is stored.
- The contact form is a front-end demo: it does not send, store or log anything.
- Recommended: enable two-factor authentication on the GitHub account.

**Secrets management**
- The project uses **no secrets**: no API keys, passwords, tokens or `.env` files.
- `.gitignore` blocks common secret files (`.env`, `*.key`, `*.pem`) as a safety net.
- Git authentication uses the browser/credential manager sign-in. Any personal access token must never be committed to the repository; if one is ever exposed, revoke it in GitHub settings immediately.

**Cost: $0**
- GitHub Pages is free for public repositories. No domain, server or bank card is needed.
- Published sites are limited in size (about 1 GB) and have soft bandwidth and build limits (check GitHub's current documentation). This site is well under 1 MB after optimization.
- **Clean-up after grading (optional):** turn off Pages in Settings > Pages, or delete the repository.

## Repository structure

```
index.html  news.html  events.html  resources.html  contact.html  404.html
css/style.css          Minified stylesheet
js/main.js             Menu, news filters, contact-form demo
images/                Optimized WebP artwork
downloads/             Handbook, schedule, palette guide (PDF) and events.ics
docs/                  architecture.mmd (Mermaid) + diagram images
reports/               Lighthouse before/after, comparison, screenshots
TESTING.md  DEMO.md  Project_Report.pdf  README.md  .gitignore
```

## Team and contributions

Individual project by **Klv3R**, covering all roles: design and development, deployment and CI/CD (GitHub Pages), performance optimization, testing and documentation. The commit history shows the work in stages: initial site, club pages, optimization, and documentation.

## Demonstration

Timed script for the live (8-10 min) or recorded (up to 5 min) demo: [`DEMO.md`](DEMO.md).
