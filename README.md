# Majed Hmoud Portfolio

Bilingual English and Arabic developer portfolio with a home page and two project case studies. The site exports static files for `majedhmoud.site`.

## Local development

Use Node.js 22 or newer.

```sh
npm ci
npm run dev
```

Open the local URL printed by Next.js. The root shows the English homepage. The language switch links between the canonical `/en/` and `/ar/` routes and preserves the current project.

## Editing content

- `src/messages/en.json` and `src/messages/ar.json` contain the localized copy. Update both versions together.
- `src/lib/portfolio.ts` contains project identifiers, repository URLs, technology lists, and profile links.
- `public/images/` contains the optimized portrait and the two social preview images.

## Verification and static output

```sh
npm run lint
npm run typecheck
npm test
npm run build
```

Serve the generated `out/` directory on a static host that resolves directory indexes and serves `404.html` for missing pages. The domain's hosting setup should be confirmed before publishing.
