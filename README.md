# Chamidu Sandeepa — Portfolio review draft

This is a local Next.js implementation of the approved portfolio content and visual direction.

## Review the visual draft

Open `preview-standalone.html` in a browser. It is a self-contained static preview and does not need an install step.

## Run the Next.js project locally

Requirements: Node.js 20.9+.

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

For a production build:

```bash
npm run build
npm run start
```

## Before publishing

- Confirm the wording and factual details of the Axcetro section. The draft intentionally avoids inventing a formal job title or dates.
- Review the six migrated project descriptions and repository links in Sanity Studio.
- Add a CV download only after selecting the version intended for public access.
- Configure `NEXT_PUBLIC_SITE_URL` as `https://chamidusandeepa.tech` in the deployment environment.

## Sanity projects

The homepage and `/projects/[slug]` pages read published project documents from the Sanity `production` dataset. Project reads are anonymous and cached for 60 seconds; edits may take up to that interval (plus Sanity CDN propagation) to appear.

Keep the existing `.env.local` file and add any missing public settings shown in `.env.example`; do not replace the file. The project ID, dataset, and API version are public configuration; no read token is needed.

The six project records from the original homepage are snapshotted in `migration/projects.json`. The importer defaults to a read-only dry run and skips matching documents:

```bash
npm run migrate:projects
```

For a write, create a project-scoped Sanity token with the Editor role, set `SANITY_API_WRITE_TOKEN` in `.env.local`, review the dry run, and then run:

```bash
npm run migrate:projects -- --apply
```

Existing documents are not overwritten. Use `--replace` only when intentionally replacing records with the same stable IDs:

```bash
npm run migrate:projects -- --apply --replace
```

The importer does not migrate screenshots (the original cards used CSS illustrations, not uploaded image files) and does not import or publish OpsPilot.

This folder is a local review copy. It has not been pushed to GitHub or deployed to Vercel.
## Live Website

https://chamidusandeepa.tech

## Deployment

Hosted on Vercel.