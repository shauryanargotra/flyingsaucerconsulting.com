# Flying Saucer Consulting

The public website for Flying Saucer Consulting Inc., built with Next.js and exported as a fully static site for GitHub Pages.

## Local development

```bash
npm ci
npm run dev
```

## Quality checks

```bash
npm run check
```

## Deployment

Pushing to `main` runs the GitHub Pages workflow in `.github/workflows/pages.yml`. The workflow builds the static export from `out/` and deploys it to the repository's GitHub Pages environment.

The production custom domain is `flyingsaucerconsulting.com` and is configured in the repository's Pages settings.
