# How the weekly update works

Every Monday at 06:00 IST, GitHub runs **Weekly update** (`.github/workflows/weekly.yml`).
It publishes on its own. You get a GitHub issue with the summary and an undo link.

## What it updates

| What | Source | Safety rule |
|---|---|---|
| Ex-showroom price, variants, battery, claimed range, top speed, charging, boot, weight | Brand websites | Price moves over 25% or range/speed over 30%: old value kept and flagged. Battery size change: kept and flagged. Brand site unreadable: that brand skipped, others still update |
| City prices | Brand websites where they show them | Over 25% away from national price: held |
| New launches, discontinued models | Brand websites | Only after showing up (or vanishing) two weeks running |
| On-road price, EMI, subsidy eligibility | Worked out from the above + `data/subsidy.json` | Rebuilt every run |
| Titles, descriptions, taglines | Generated from the data | No dashes, same style rules |
| Headline price city | Google Analytics, most users | Switches only after leading 2 weeks by 10% |
| Demand Mein Hai | VAHAN, last month by maker | Page change on VAHAN: last month kept |
| Trending videos and articles | YouTube + Google News | Append only, nothing removed |
| Subsidy (PM E-DRIVE and states) | Weekly Claude research run, official sources only | Changes only with an official source link |
| Outbound links | Checked every week | Dead test-ride or dealer link falls back to brand homepage |
| Languages | `i18n/` translation memory | A language goes live once 98% of site text is translated |

After the build, `tools/weekly-guard.js` checks:
- **Data**: missing names, bad prices, or the catalogue shrinking by over 20% rejects the whole week's data. The site keeps last week's.
- **Pages**: a page showing "undefined"/"NaN", an empty heading, or losing over half its text goes back to last week's version.
- **Screenshots**: key pages on desktop and mobile are compared with last week. A page whose layout jumps, or that gets wider than the phone screen, goes back to last week's version.

## Undo

GitHub → **Actions** → **Rollback** → **Run workflow** → **Run workflow**.
This undoes the latest weekly update, and Vercel redeploys in about a minute. The weekly issue links straight to it.

## One-time setup (GitHub → Settings → Secrets and variables → Actions → New repository secret)

| Secret | What it is | Without it |
|---|---|---|
| `GA_PROPERTY_ID` | GA4 property ID (numbers only, Admin → Property details) | Headline city stays Hyderabad |
| `GA_SA_KEY` | Full JSON key of a Google Cloud service account. Add that account's email in GA (Admin → Property access) as **Viewer** | Same as above |
| `YT_API_KEY` | YouTube Data API v3 key (Google Cloud console, free quota is enough) | New videos are not added; news articles still are |

Also check GitHub → Settings → Actions → General → **Workflow permissions** is set to **Read and write**.

## Running it by hand

Actions → **Weekly update** → Run workflow. Untick "scrape" to only rebuild from the current `/data`.
Locally: `npm ci && node tools/build-all.js`.

## Scooter view tracking in Google Analytics

Each scooter has its own GA event, named by the `gaEvent` code in `data/scooters.json`
(brand_model_variant, for example `amp_mag_gmax_3`, `ath_450s_29`, `bjc_c3501`). It fires when the
model is looked at: its own page (`seen_on: model_page`), a comparison page (`compare`), or its card
in the match quiz (`quiz`), with the model id and brand as parameters. The old single `scooter_view`
event is no longer sent; the weekly reports read both, so earlier weeks still count.
Codes never change once set, even if a model is renamed. A new model added without a code gets one
made from its id at build time.

## Leads sheet clean up (every night)

Every night at 11:59 PM IST a Claude scheduled task starts the GitHub workflow **Leads clean up**, which calls `api/leads-cleanup.js` on the live site.
To run it now: GitHub, Actions, **Leads clean up**, Run workflow.
In the **Leads** tab, rows with the same mobile number are duplicates. The row with the most answers filled in is kept
(a tie goes to the one with more text, then the newest) and the others are deleted.

- Every deleted row is first copied to the **Removed duplicates** tab, with the lead id of the row that was kept. To undo, copy it back.
- A number with a lead from the last 2 hours is left for the next night, so a quiz still being filled in is never touched.
- Only the Leads tab changes. The form tabs and Tests are left alone.
- Each run adds one line of counts to the **Cleanup log** tab.
- Optional: add a `CRON_SECRET` environment variable in Vercel so only Vercel's cron can start it. Without it, it runs at most once an hour. If you add it, add the same value as a GitHub secret named `CRON_SECRET` so the workflow still works.
- Dry run (counts only, changes nothing): open `https://www.escooterwale.in/api/leads-cleanup?dry=1`.

## Search Console follow-up (19 November 2026)

- **Guides as data**: `data/guides.json` holds guides written as data; `build-guides-data.js` turns each into `/guide-<slug>` with tokens like `{{price:<id>}}` so figures follow the data. A weekly Claude scheduled task picks the next idea from `data/guide-ideas.json`, writes the guide, translates it and publishes. Append only.
- **On-road price box**: guides, best pages and EMI-style pages carry a "Get the on-road price in your city" form; every link out to a brand site gets a "Get the best on-road price" button that opens the page's lead box (or a pop-up one). New Leads sheet tabs: "Guide page form", "Best page form", "On-road price button".
- **Brand pages**: verdict, network size (`data/brand-network.json`, brand-stated figures with source), on-road price by city, PM E-DRIVE amount per model.
- **Translated titles** start with the English subject (`i18n-core.js` `pageTitle`), e.g. "Electric Scooter Price in Delhi 2026 | दिल्ली में ...".
- **Upcoming 2027** table on /launches from `data/upcoming.json`.

## Old Vercel deployments (cleanup after every update)

After each successful **Weekly update** run, GitHub runs **Vercel cleanup** (`automation/vercel-cleanup.js`).
It waits until the newest production deployment on Vercel is live, then deletes older production
deployments. It always keeps the newest 3 and whatever is serving the site, so Vercel's own instant
rollback still has the last few versions. The **Rollback** workflow does not need old deployments.
If the newest deployment is still building or failed, nothing is deleted that time.
Needs repository secrets `VERCEL_TOKEN` and `VERCEL_PROJECT_ID` (`VERCEL_TEAM_ID` only if the project
belongs to a Vercel team). Run it by hand: Actions, **Vercel cleanup**, Run workflow (dry run is ticked
by default, untick it to delete).

## Nothing is ever removed (content guard)

Rule: no content leaves the site. Long sections move to their own page and keep a short version with a link; outdated text moves under an "Earlier" subheader or to a history page (for example /guide-subsidy-history).
`tools/content-guard.js` enforces it. It compares each changed page with its last published version and lists any heading or paragraph that is no longer anywhere on the site, and any page deleted without a redirect.
- The weekly update runs it before publishing (inside `tools/weekly-guard.js pages`) and keeps last week's version of a failing page. It also catches a language page whose translated text turned back into English.
- **Content guard** (GitHub Actions) runs it on every other push to main that changes pages, and fails (you get an email) if anything was removed.
- By hand: `node tools/content-guard.js` (compares the working copy with the last commit).

Build also writes live facts into the HTML itself (`tools/bake-facts.js`: model and brand counts, data month) and the first page of scooter cards into listings.html (`tools/bake-listings.js`), so readers and crawlers without JavaScript see real numbers.
