# Josh Haines — Portfolio

Personal portfolio site for Josh Haines, live at [www.joshhaines.dev](https://www.joshhaines.dev).

## Tech

Next.js (App Router, TypeScript) with Tailwind CSS, exported as a static site and hosted on GitHub Pages.

## Development

```
npm install
npm run dev      # local development at http://localhost:3000
npm run lint
npm run build    # static site in out/
```

## Editing content

Work history, education, projects, skills and stats are in `data/`. Section text is in `components/`.
`public/` holds the images, favicon, `app-ads.txt` and `CNAME`.

## Deployment

Pushing to `main` runs `.github/workflows/deploy.yml`. In the repository settings, Pages → Source must be
**GitHub Actions**.
