This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.


## Publication workflow

- The English homepage is `/`; Chinese homepage is `/zh`. The five English article URLs are unchanged. Chinese article routes provide labeled executive summaries rather than claiming full translation.
- Article metadata, RSS and related links are maintained in `lib/editorial.ts`. Preserve real publication dates and source citations; do not invent missing dates or references.
- Web3Forms: set NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY in Vercel Production and rebuild. Only use a Web3Forms public form key. Keep the recipient in Web3Forms. This mode takes precedence, posts directly from the browser, and relies on Web3Forms for server-side spam filtering. Never put secrets or mailbox addresses in this variable.
- Alternative Resend setup: set three server-only environment variables in Vercel for Production and redeploy. COLLABORATION_EMAIL is the private receiving mailbox. COLLABORATION_FROM is a bare sender address on a Resend-verified domain. RESEND_API_KEY is a sending-only key for that domain. Never prefix these with NEXT_PUBLIC_ or commit values. Without a Web3Forms key or complete Resend settings, /collaborate stays in local draft mode.
- Verify /collaborate?type=supplier and /collaborate?type=toolkit&resource=1. With permission, submit one non-sensitive test, check the receiving inbox and verify Reply-To. Success indicates provider acceptance only. For Resend only, identical submissions use the same idempotency key. Configure a shared firewall rate limit for POST /api/collaborate in addition to per-instance limits. Kit remains separate.
- The free checklist is an editable CSV under `public/toolkit/`; the other tools have previews and inquiry routes. The risk tool is a transparent educational evidence-gap heuristic, not a validated risk model.
- The clinical tracker is seeded from the existing 2026 clinical article; verify disclosures and update manually before describing it as current. Add data and dated source links together.
- Review the privacy notice, terms and editorial policy against actual operating practices, and add verified LinkedIn/contact details as available.

## Deployment verification

Run `npm ci`, `npm run build`, then `npm start`. Check English/Chinese pages, all article URLs, anchors, kit form behavior, and the configured collaboration inbox on a real deployment. Submit the sitemap at https://lentivirusvector.com/sitemap.xml in Search Console. Verify that www redirects permanently to the apex in hosting configuration and request indexing. Sitemap and canonicals do not guarantee indexing.


## Free member accounts (deployment checklist)

This change adds a free, passwordless account to the existing Next.js app. All articles, directory browsing, the clinical tracker, basic calculation and general contact forms stay public. Complete CSV downloads, scorecard storage/export, private supplier shortlists and the forecast workbook are member-only. The public datasets themselves remain public (including the repository and browser-visible listings); the export convenience is gated, not the underlying public information.

1. Create a Supabase project for the site. In its SQL editor run `supabase/membership.sql`. It creates the per-member storage table with row-level security and the private workbook storage bucket. Do not run SQL against an unrelated project.
2. Enable email authentication, email confirmation and new sign-ups. Change **both** Confirm sign up and Magic Link / OTP templates to show `{{ .Token }}` as a six-digit sign-in code. Configure a production transactional SMTP provider before opening registration; Supabase's default SMTP is not suitable for public sign-ups. Set the Site URL to the canonical production URL.
3. In Vercel Production and a separate Preview environment, set server-only `SUPABASE_URL` (the project HTTPS URL ending in .supabase.co) and `SUPABASE_ANON_KEY` (the project's anon or publishable key). Use separate projects for production and test if possible. Never use a service-role or secret key, or add credentials to Git. No Supabase keys are sent to the browser by this implementation.
4. Upload the actual existing `Anito_Cel_Cilta_Cel_2027_2030_Sales_Model.xlsx` to the private Storage bucket `member-downloads` using the exact filename at the root. Do not put the spreadsheet in the public Git repository or the Next.js public directory. The link returns a clear unavailable error until the file is uploaded.
5. To accept editorial shortlist requests online, configure the site's existing server-only Resend inquiry settings. General Web3Forms inquiries remain available independently. The private shortlist builder works without Resend. Review membership privacy notice and provide a working deletion request workflow.
6. Redeploy and run the smoke tests below before enabling public registration. Configure shared hosting rate limits for POST /api/member/auth and /api/member/items plus the provider's email OTP rate limits; consider CAPTCHA/bot protection before public launch. Use the hosting firewall to prevent repeated automated requests.

Clinical alerts are intentionally in-dashboard notifications, based on changes in the published tracker JSON, including corrections and new disclosures. They do not monitor external sites or send email. Sign-in does not subscribe users to newsletters. Optional consented analytics track successful member sign-in, save and download only (not email, user ID, saved names or other payloads).

### Verify before launch
- Without membership settings, public pages must work; members page reports registration disabled and protected endpoints return 503 rather than exposing files.
- With separate test settings and the migration applied, verify that an anonymous request to /api/member/download?dataset=global or /api/member/items returns 401, and all public content stays open.
- Sign in with a real test inbox, confirm receipt of the six-digit OTP, verify successful authentication, and download each complete CSV and the privately uploaded workbook. Test invalid/expired OTP and logout.
- Save, reopen and remove a comparison; create and remove a shortlist; follow a program and verify an update indicator after a change in a test tracker deployment. Verify a second account cannot read, modify, or delete the first account's saved rows via the API or direct Supabase REST.
- Confirm all protected responses are private/no-store and that a cross-origin POST is denied. Test the public inquiry separately; do not send sensitive or real patient details.
