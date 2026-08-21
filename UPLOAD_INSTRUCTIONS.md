# HVACR Group — Commercial Electrical Update

This ZIP is a drop-in update for the repository:

`acro-shelair/hvacr`

## Files to upload

Upload these three files to the **root** of the repository:

1. `commercial-electrical.html` — NEW file
2. `build-site.mjs` — REPLACE the existing file
3. `vercel.json` — REPLACE the existing file

Do not delete or replace any other files.

## What the update does

- Creates `/commercial-electrical`
- Repositions electrical from "Electrical Support" to a full commercial electrical service
- Adds Commercial Electrical to the HVACR Group homepage service mix
- Adds Electrical to the Services footer across the built site
- Repoints existing `/electrical-support` links to `/commercial-electrical`
- Adds a permanent redirect from `/electrical-support`
- Updates the Services page electrical card and SEO wording
- Updates the existing electrical-fault article CTA
- Updates the one-contractor article wording
- Updates the sitemap
- Retains the existing veteran-owned certification build changes
- Retains removal of the old NSW contractor licence from generated pages

## GitHub upload

1. Open `acro-shelair/hvacr`
2. Choose **Add file → Upload files**
3. Drag the three files from this package into the repository root
4. GitHub should show:
   - `commercial-electrical.html` as a new file
   - `build-site.mjs` as changed
   - `vercel.json` as changed
5. Commit directly to `main` if that is how you normally deploy this site.

Vercel is already connected to the repository and should automatically create a production deployment from the `main` commit.

## After upload

Check:

- `/commercial-electrical`
- `/services`
- homepage electrical service card
- `/electrical-support` redirects to `/commercial-electrical`
- footer includes **Electrical**

The build script validates the new electrical page, sitemap entry, footer link and existing veteran certification before the Vercel build completes.
