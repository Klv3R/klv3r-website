# Demonstration script

Live demo target: **8-10 minutes**. Recorded version: **5 minutes or less** (use the shorter timings in brackets).

**Before you start:** open these tabs in advance: live site, GitHub repo, Actions tab, `reports/lighthouse-before.html`, `reports/lighthouse-after.html`, and the 404 URL (`/abc`). Have a small text change ready to make for the auto-deploy demo.

| Time | Part | What to show and say |
|---|---|---|
| 0:00 [0:00] | Intro | Student club needs a fast site for news, events and downloads, with no server and no fees. Name, project goal. |
| 0:30 [0:20] | Architecture | Show the diagram: User, DNS, CDN, origin; developer pushes to GitHub, which deploys automatically. |
| 2:00 [1:00] | Repository | Folder structure, README sections, commit history, `.gitignore`, no secrets. |
| 3:30 [1:30] | Live site | Home, News (use a filter), Events, Resources (download a file), Contact. Point out `https://` and the padlock. |
| 5:00 [2:30] | Auto-deploy | Edit a line, commit, push, open Actions, refresh the site. (Start the push early and talk while it deploys.) |
| 6:30 [3:30] | Performance | Open both Lighthouse reports: 75 to 100 Performance, LCP 14.8 s to 1.0 s, 11.6 MB to 41.0 kB. Explain WebP, lazy loading, minification. |
| 8:00 [4:00] | Controlled failure | Open `/abc`: custom 404 page and HTTP 404. Click Back to home. |
| 8:45 [4:30] | Security and cost | No secrets, public sample data, HTTPS, $0 cost, free-tier limits, clean-up plan. |
| 9:30 [4:50] | Wrap-up | Summary: all requirements met; link to repo and live site. |

**Backup plan:** if deployment is slow during the demo, show the green run already in the Actions tab and the screenshot evidence in `reports/screenshots/`.
