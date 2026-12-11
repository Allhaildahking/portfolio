# ALLHAILDAHKING — Personal site

A social-first personal website for **Destiny Growrich** (@allhaildahking). The layout takes its cues from X: a left navigation rail, a central timeline, and a right discovery column on desktop, with a focused mobile feed.

## Pages
- **Home:** a filterable engineering changelog with URL-shareable project, status, tag, and fuzzy text filters; typed failure/invariant notes; and expandable architecture traces.
- **Explore:** original field notes on AI systems, software architecture, market infrastructure, and lessons from building.
- **About:** the profile page, including the cover, avatar, bio, and background.
- **Projects:** five selected builds, each with its own visual identity, honest development-stage labels, and repository links.
- **Contact:** ways to reach me online.
- **Search:** client-side search across posts, notes, projects, and profile content.
- **404:** branded recovery page for unavailable URLs.

## Tech
HTML, CSS, and vanilla JavaScript. No frontend build step or backend service is required.

## Privacy and data

The site is a static portfolio. It does not collect visitor accounts, likes, comments, reposts, bookmarks, or public view counts. Search and build-log filters run locally in the browser. Build-log filter state is encoded in URL query parameters so individual views can be shared. Clipboard actions are visitor-triggered and do not send data to a server.

## Deploy

This is a static site. Netlify publishes the repository root directly; no build command or framework runtime is required. The deploy configuration lives in `netlify.toml`. `robots.txt` and `sitemap.xml` provide basic crawl guidance, while internal search and error pages are excluded from indexing.

## Run locally
```bash
git clone https://github.com/Allhaildahking/portfolio.git
cd portfolio
python -m http.server 8000
```
Open http://localhost:8000.

## Links
- Live site: https://allhaildahking.netlify.app/
- GitHub: https://github.com/Allhaildahking
- X: https://x.com/allhaildahking
