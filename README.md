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

