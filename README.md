# Toro Verde — company website

The public site for Toro Verde, Erik Landaverde's software company.
One page: what I build, the monthly care plan, Toro (our own app) as proof,
about, and contact. Dark charcoal + mint, Nunito — same DNA as
erikcloudengineering.com.

Angular 21, standalone components, plain SCSS. No UI library, no server side —
it's a static site.

## Run it locally

```bash
npm install
npm start          # ng serve → http://localhost:4200
```

## Build

```bash
npm run build      # ng build → dist/toroverde-web-build/browser
```

## Deploy — GitHub Pages

A GitHub Actions workflow (`.github/workflows/deploy.yml`) builds the site and
deploys it to GitHub Pages on every push to `main`. The `CNAME` file in
`public/` (containing `toroverde.dev`) is copied into the build output so
Pages knows the custom domain. Base-href is `/` because the custom domain
serves at the root.

One-time setup Erik does himself:

1. **Turn on Pages:** repo → **Settings → Pages → Build and deployment →
   Source: GitHub Actions**. (Until this is set, the workflow's deploy step
   has nowhere to publish.)
2. **Point DNS at GoDaddy** when ready to go live on the domain:
   - Apex `toroverde.dev`: four **A** records to GitHub Pages:
     `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `www`: **CNAME** to `landaverde15.github.io`
   - Leave the existing MX / SPF / DKIM / DMARC records alone — email
     (Google Workspace + Resend) depends on them.
3. Back in **Settings → Pages**, confirm the custom domain shows
   `toroverde.dev` and tick **Enforce HTTPS** once the certificate is issued
   (can take a little while after DNS propagates).

Vercel would also work fine for this site if plans change — it's static
output either way — but GitHub Pages is free and already wired up here.

## Notes

- Contact is plain `mailto:erik@toroverde.dev` — no form backend.
- The Toro screenshot lives in `src/app/toro-screenshot.ts` as encoded text
  (the push tool can't upload binary files). The file's header comment
  explains how to swap it for a real image in `public/assets/` later.
- No prices on the site, on purpose.
