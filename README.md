# Rheir Home Website

A low-cost static rebuild of https://www.rheirhome.com using Astro and GitHub Pages.

## Local development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Content editing

- Projects: `src/content/projects/`
- Recipes: `src/content/recipes/`
- Blog posts: `src/content/posts/`
- Shared navigation and external-service config: `src/data/site.ts`
- Migrated images: `public/images/migrated/`

## Forms before launch

The static contact and mailing-list forms are wired with placeholders so the site can build without secrets.
Set these public environment variables in GitHub Pages/Actions when providers are ready:

- `PUBLIC_FORMSPREE_ENDPOINT`
- `PUBLIC_MAILERLITE_ACTION`

Until those are set, submissions are intercepted and show a setup message instead of failing silently.

## Domain

`public/CNAME` is set to `www.rheirhome.com`. Keep Wix live until the GitHub Pages build is verified and DNS is pointed at GitHub Pages.

See `docs/WIX_TO_GITHUB_CUTOVER.md` for the launch checklist and DNS cutover runbook.
