# ALLHAILDAHKING — Personal site

A social-first personal website for **Destiny Growrich** (@allhaildahking). The layout takes its cues from X: a left navigation rail, a central timeline, and a right discovery column on desktop, with a focused mobile feed.

## Pages
- **Home:** the feed. Build logs, thoughts, and project updates.
- **Explore:** original field notes on AI systems, software architecture, market infrastructure, and lessons from building.
- **About:** the profile page, including the cover, avatar, bio, and background.
- **Projects:** five selected builds, led by AI Council, with honest development-stage labels and repository links.
- **Contact:** ways to reach me online.
- **Search:** client-side search across posts, notes, projects, and profile content.
- **404:** branded recovery page for unavailable URLs.

## Tech
HTML, CSS, and vanilla JavaScript. No frontend build step is required. The optional anonymous interaction layer uses Supabase Edge Functions and PostgreSQL.

## Anonymous interactions

The homepage interaction layer supports:
- Likes tied to an anonymous browser ID.

There are no visitor accounts, passwords, comments, reposts, bookmarks, public view counts, or visitor notifications.

### Supabase setup

1. Create a Supabase project on the Free plan.
2. Open the SQL Editor and run `supabase/migrations/202611110001_portfolio_interactions.sql`.
3. Deploy the Edge Function:
   ```bash
   supabase link --project-ref YOUR_PROJECT_REF
   supabase functions deploy portfolio-interactions
   ```
4. Set a strong random `IP_HASH_SECRET` function secret. Supabase supplies `SUPABASE_URL` and the service role key to Edge Functions automatically:
   ```bash
   supabase secrets set IP_HASH_SECRET="replace-with-a-long-random-secret"
   ```
5. Add the project's Project URL and anon/public key to `assets/js/supabase-config.js`. Never add the service-role key to the website.

The database tables have Row Level Security enabled and no public table policies. All interaction reads and writes go through the Edge Function. IP addresses are hashed server-side and are not stored in raw form. Rate limits are best-effort abuse controls, not proof of a visitor's identity.

The frontend stays inactive until the Supabase URL and anon key are configured, so the live site won't show non-working controls while setup is incomplete.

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
