# Movena marketing site

The production website is a Next.js App Router application deployed to the
`movena-site` project on Vercel and served at `https://movena.com.au`.

## Local Next.js commands

```sh
npm install
npm run dev
npm run lint
npm run typecheck
npm test
npm run build
npm run test:http
```

`public/assets/` is an exact copy of the legacy root `assets/` directory so the
Next.js app can serve the existing `/assets/...` URLs without moving or deleting
anything required by GitHub Pages.

## Visual design guidance

The approved Platform page at `/platform/` is the visual source of truth for
every public marketing page and the shared site shell. Use the existing design
tokens rather than creating page-specific colour palettes.

See [Movena visual design and approved colour palette](docs/design-guidelines.md)
before changing colours, surfaces, branded integrations, or shared components.

## Christmas trial promotion

The homepage promotion is on by default. Set `MOVENA_CHRISTMAS_PROMO=off` in the
relevant Vercel environment and redeploy to hide the promotion block. Remove
that value or set it to `on` and redeploy to show it again. Preview and Production
can be controlled separately.

The block appears only when the public Movena pricing feed confirms a 90-day
trial for both Movena One and Collective. The pricing cards also read their
trial length from that feed at build time. Changing the trial policy requires
a new site deployment to update these static pages.

## Contact form configuration

The `/contact/` form posts to the server-only `/api/contact/` route. The route
creates or updates the visitor as a Brevo contact and sends a Brevo
transactional notification to Movena. It also sends the visitor one
transactional acknowledgement confirming that the enquiry was received, with
replies directed to the same inbox as the enquiry: `info@movena.com.au` for
“General enquiry”, and `sales@movena.com.au` for gym, pricing, demo and onboarding
enquiries. Recipients are chosen server-side from the validated interest; visitors
cannot supply an arbitrary recipient. It does not add marketing
consent or enrol the visitor in an email sequence.

Configure these variables in both Vercel Preview and Production before testing
or releasing the form:

- `BREVO_API_KEY` — Brevo API key with contact and transactional-email access.
- `BREVO_SENDER_EMAIL` — a sender address verified for Brevo transactional
  email.

The former `BREVO_NOTIFICATION_EMAIL` setting is no longer used. Existing values
can remain in Vercel without affecting routing. Do not change the verified sender,
API key, domain authentication or other transactional-email settings for this update.

Optional:

- `BREVO_CONTACT_LIST_ID` — a positive numeric ID for a dedicated enquiry list.
  Leave it unset unless that list is used only for enquiry management rather
  than promotional marketing.

Do not commit real values. Preview and Production values are managed separately
in Vercel. The lightweight in-process submission limit is best-effort on
serverless instances; no durable rate-limit service is currently configured.
