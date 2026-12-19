# UI — NIL × STACC

Website for Nelo Robotics — stacc × NIL product pages.

## Setup

```bash
npm install
npm run dev
```

## Deploy to Vercel

```bash
npx vercel
```

## Network admin console

The static `/admin` page connects directly to the self-hosted NELO Network service. Deploy the Network service first, set `NELO_SOCIAL_ADMIN_TOKEN` to a separate random secret, and set `NELO_SOCIAL_ADMIN_ORIGINS` to the exact HTTPS origin serving this site. Open `/admin` and enter the Network origin and token. The token is held only in page memory; it is never stored in localStorage or sent to the website's hosting API.

The console shows aggregate member, session, post, message, community, moderation, and attachment metrics. Its runtime settings can rename the network, set public site/support contacts, and pause new signups. Better Auth secrets, admin credentials, and server URLs remain managed through the Network host's environment settings.

## Built with

- Next.js 15
- TypeScript
- Tailwind CSS v4
- Deployed on Vercel

## Pilot launch

The public preview has a [pricing page](src/app/pricing/PilotOffer.tsx), a [reference experiment](src/components/Benchmark.tsx) and regional PDF briefs in `public/pilot/`. The proposed fees are for one four-week simulation engagement. The existing Studio license price and checkout state come from `src/data/releases.json`.

- The public inbox is [hello@pilots.nelorobotics.tech](src/data/contact.ts). Configure that mailbox or a forwarding alias and the mail provider's MX records on the **pilots** subdomain. Confirm inbound delivery and a reply before launch.
- The form creates an email draft or lets visitors copy or download it locally. The static website does not send email, take payments or keep requests. Track only received inquiries and confirmed payments internally.
- For the optional web shortcut, add `pilots.nelorobotics.tech` to the same hosting project. The [host-specific redirect](vercel.json) points its root to the pilot section on the main website. See [Vercel routing](https://vercel.com/docs/project-configuration/vercel-json#redirects). Use a provider-supported address record for this host if it also receives mail. An ordinary CNAME would conflict with the MX records under [RFC 2181 §10.1](https://www.rfc-editor.org/rfc/rfc2181.html#section-10.1).
- Confirm the primary domain serves `/pricing#pilot`, both PDF downloads and the report. Check request currency, recipient and copy/save actions on a phone and desktop.

### Refresh the reference

Follow the Studio arm pilot setup with the sibling NELO-Studio, NIL and stacc checkouts. Run `npm run pilot:arm -- --pack .nelo/pilots/reference` from Studio in a fresh directory. Run `node scripts/sync-reference.mjs ../NELO-Studio` here. It validates the SDK model, targets and trial hashes before updating the public plot. Review the reference HTML and the two proposal PDFs before replacing the files in `public/pilot/`. Never publish a customer's run, target list or receipt data.

## Desktop preview downloads

Keep the stable Linux metadata in `src/data/releases.json`. After publishing a GitHub prerelease in NELO-Releases, run `node scripts/sync-preview.mjs v1.1.2-preview.1` with the new tag. The script generates `src/data/preview.json` from public assets with a known installer filename, size and SHA-256 digest. Review the platform notes on `/updates` and `/downloads` before deployment. The Linux shell installer continues to select the latest stable release.

The first-project guide builds its CSV and interactive chart from the same simulation data as the homepage benchmark. After refreshing the reference data, check that the CSV has two rows per target and that the chart scale still covers the full error range.
