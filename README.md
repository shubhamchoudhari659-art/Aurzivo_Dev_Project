# AURZIVO website

Responsive multi-page AURZIVO website for digital services, creative media and solar enquiry coordination.

## Pages

- `/` — Temporary Coming Soon page by default, or the full home page when `VITE_COMING_SOON=false`.
- `/digital` — Digital service categories and WhatsApp enquiry links.
- `/energy` — Solar service categories, partner disclaimer and solar enquiry form.
- `/about` — Company overview, mission, vision and values.
- `/work` — Filterable demo portfolio gallery.
- `/contact` — General project enquiry form and contact details.
- `/insights` — Practical digital and solar guides.

Shared navigation, footer, WhatsApp button and AI assistant appear on the full website routes. While Coming Soon is enabled, its Digital and Energy cards are informational and non-clickable; their existing routes and SEO documents remain preserved for the full-site launch. Portfolio items are labelled as demo concepts until approved customer projects are available.
Each insight article has its own canonical URL and metadata. Solar articles are general information only; confirm site-specific details with an authorized installation partner and check current scheme rules with official sources.

The Coming Soon page is a reversible root-only mode. It is enabled by default; set `VITE_COMING_SOON=false` in the build environment and rebuild to restore the current homepage. Only root-page metadata changes in Coming Soon mode. Existing SEO routes, all Insights articles, sitemap, robots rules, and Vercel rewrites remain in place.

## Search indexing and SEO

- `public/robots.txt` allows public pages to be crawled and points to `https://aurzivo.com/sitemap.xml`.
- `public/sitemap.xml` lists the public routes and insight articles. Keep it in sync when a public route is added or removed.
- Route-specific titles, descriptions, canonical URLs, Open Graph/Twitter cards and JSON-LD are managed by `src/components/SEO.jsx`. The build also emits static route-specific HTML head metadata for search and social crawlers.
- Structured data describes AURZIVO as an Organization and its visible Digital and Energy services. It intentionally does not invent a street address, LocalBusiness listing, reviews or certifications.
- To verify the domain in Google Search Console, set `VITE_GOOGLE_SITE_VERIFICATION` to the code Google provides, rebuild/redeploy, complete verification, and submit `https://aurzivo.com/sitemap.xml`.
- `VITE_GA_MEASUREMENT_ID` is optional. When a real GA4 ID in `G-...` format is added, the app sends route page views. Publish an appropriate privacy notice and implement any consent controls required for your visitors and target markets before enabling it.
- Search Console and Analytics IDs are not included. Search visibility and rankings are not guaranteed.

## Run locally

1. Install Node.js 20 or newer.
2. Run `npm install`.
3. Copy `.env.example` to `.env` and add the provider settings described below.
4. Run `npm run dev`.
5. Open the local URL printed by Vite.

The Vite development server exposes `/api/contact` and `/api/chat` using the same handlers as production. Without provider credentials, both APIs return a clear configuration message instead of pretending the enquiry was sent.

## Configure enquiry email

1. Create a Resend account and verify a sender domain you control.
2. Create an API key in Resend.
3. Set these values in `.env` for local work and in the deployment platform's environment variables for production:
   - `RESEND_API_KEY`: Resend API key.
   - `CONTACT_FROM_EMAIL`: sender on your verified domain, such as `AURZIVO Website <website@yourdomain.com>`.
   - `CONTACT_TO_EMAIL`: inbox where enquiries should arrive. There is no default recipient.

Enquiries include the customer's name, optional email and phone, division, service, and message. Solar enquiries also include city, property type and requested capacity. When a customer provides an email address, it is set as the reply-to address.

## Configure the AI assistant

1. Create a Gemini API key in Google AI Studio.
2. Set `GEMINI_API_KEY` in `.env` and in production environment variables.
3. `GEMINI_MODEL` is optional and defaults to `gemini-3.5-flash-lite`.

Without a Gemini key, the chat provides a small set of predefined FAQ answers and identifies itself as FAQ mode. A Gemini key enables open-ended AI answers. The key is only read by server-side API handlers and is never included in the browser bundle. Keep provider quotas and usage limits enabled. The assistant is instructed not to invent company claims or promise solar pricing, eligibility, or installation outcomes.

## Deploy

Vercel is the default deployment target because it supports this Vite site and the `/api` serverless functions in one project. `vercel.json` maps existing public routes to their generated static HTML heads; `dist/404.html` provides a noindex custom 404 response:

1. Import the project repository into Vercel and select the Vite preset.
2. Add the provider variables above in the project's settings. The temporary root Coming Soon page is enabled by default; set `VITE_COMING_SOON=true` explicitly if preferred. Add the optional Search Console and GA4 values only when ready.
3. Deploy. The static site is built with `npm run build`; API handlers are deployed from `api/`.
4. After deployment, open each public route directly, confirm its canonical/metadata, and submit the sitemap in Search Console.

For the full website launch, set `VITE_COMING_SOON=false` in Vercel's build environment and redeploy. This does not require changing DNS; the homepage and its original SEO metadata return while the SEO route files and sitemap remain unchanged.

### Cloudflare Workers (current `aurzivo-dev-project`)

The Cloudflare Worker serves the generated `dist/` assets and routes `/api/chat` and `/api/contact` through `worker.js` before the single-page-app fallback. `wrangler.jsonc` configures this routing and keeps dashboard variables during deploy.

For a Git-connected Workers Build, use the `main` branch and build command `npm run build && npx wrangler deploy`. Add `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, `CONTACT_TO_EMAIL`, `GEMINI_API_KEY`, and optionally `GEMINI_MODEL` as Worker secrets/variables. Keep API keys out of `VITE_*` variables. If deploying from a local machine, install/configure Wrangler and deploy only after checking the selected Cloudflare account and Worker name.

### Cloudflare Pages (Free plan)

The project also supports Cloudflare Pages. The generated `dist/_redirects` preserves direct access to every SEO route, while `functions/api/` adapts the existing enquiry and chat handlers to Pages Functions. The Vercel handlers and `vercel.json` remain available.

1. Create a Cloudflare Pages project from the GitHub repository. Set the build command to `npm run build` and the output directory to `dist`.
2. Add `VITE_COMING_SOON=true` as a build variable. Add `VITE_GOOGLE_SITE_VERIFICATION` and `VITE_GA_MEASUREMENT_ID` only if needed.
3. Add `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, `CONTACT_TO_EMAIL`, `GEMINI_API_KEY`, and optionally `GEMINI_MODEL` as Pages Function environment variables. Keep secret keys out of `VITE_*` variables.
4. Test the `pages.dev` preview: open the SEO routes directly and verify the enquiry form and chatbot before connecting the custom domain.
5. Connect `aurzivo.com` only after reviewing the existing DNS records. Keep email-related MX, SPF, and DKIM records intact; no DNS changes are made by this project.

Cloudflare Pages Free includes up to 500 builds per month. Pages Functions share the Workers Free quota (100,000 requests per day, with CPU limits). Resend and Gemini have separate provider quotas or charges. Check current [Pages limits](https://developers.cloudflare.com/pages/platform/limits/) and [Workers pricing](https://developers.cloudflare.com/workers/platform/pricing/).

For the full website launch, set `VITE_COMING_SOON=false` in the selected host's build environment and redeploy. This preserves the SEO route files and sitemap.

If deploying somewhere else, confirm that the host supports the required `/api/contact` and `/api/chat` functions or adapt the endpoints to that host's function format. Never put API keys in `VITE_*` variables or commit `.env`.

## WhatsApp

WhatsApp links use the supplied number `+91 83298 06085` and prefill service-specific enquiry messages. Change `WHATSAPP_NUMBER` and `WHATSAPP_DISPLAY` in `src/data/site.js` if the business number changes. The recipient name shown by WhatsApp comes from the phone account's profile, not the website link.

## Contact details

The visible email address, WhatsApp number, location and site URL are configured in `src/data/site.js`. Social links are intentionally shown as coming soon until official profiles are available.

## Checks

- `npm test` runs the API handler tests.
- `npm run build` creates the production site in `dist/`.
