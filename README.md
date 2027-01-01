# GROWRICH STUDIO — Personal site

A client-facing website for **Growrich Studio**, founded by Destiny Growrich. The studio builds business websites, AI systems, and practical automation.

## Pages
- **Home:** a client-focused introduction to website development, AI lead assistants, and business automation, followed by selected work.
- **Build log:** engineering notes and project updates, separated from the client-facing homepage.
- **Explore:** original field notes on AI systems, software architecture, market infrastructure, and lessons from building.
- **About:** the profile page, including the cover, avatar, bio, and background.
- **Projects:** six selected builds, each with its own visual identity, honest development-stage labels, and repository links.
- **Contact:** service packages, starting prices, and a project brief that opens a prefilled email for review.
- **Lead assistant demo:** a scripted, local-only concept showing a possible lead qualification flow; it is not connected to an AI model or backend.
- **Search:** client-side search across posts, notes, projects, and profile content.
- **404:** branded recovery page for unavailable URLs.

## Tech
HTML, CSS, and vanilla JavaScript. No frontend build step or backend service is required.

## Privacy and data

The site is a static portfolio. It does not collect visitor accounts, likes, comments, reposts, bookmarks, or public view counts. Search and build-log filters run locally in the browser. Build-log filter state is encoded in URL query parameters so individual views can be shared. The lead assistant demo runs locally and does not send or save answers. The project brief uses the visitor's email application; no form submission is sent to or stored by this site.

## Deploy

This is a static site. Netlify publishes the repository root directly; no build command or framework runtime is required. The deploy configuration lives in `netlify.toml`. `robots.txt` and `sitemap.xml` provide basic crawl guidance, while internal search and error pages are excluded from indexing.

## Run locally
```bash
git clone https://github.com/Growrich Studio/portfolio.git
cd portfolio
python -m http.server 8000
```
Open http://localhost:8000.

## Links
- Live site: https://allhaildahking.netlify.app/
- GitHub: https://github.com/Growrich Studio
- X: https://x.com/allhaildahking
