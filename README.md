# Chathuranga Nayanajith — Portfolio

A responsive portfolio built with Vite, React, TypeScript, and Tailwind CSS. It exports to static files and deploys to GitHub Pages through Actions.

## Run locally

```bash
npm install
npm run dev
```

Create a production build with `npm run build`; preview it with `npm run preview`.

## Publish to GitHub Pages

1. Create a GitHub repository named `nayanajithRajapaksha.github.io` for a root user site, or use any project repository.
2. Push this project to the repository's `main` branch.
3. In the repository, open **Settings → Pages** and set **Build and deployment → Source** to **GitHub Actions**.
4. The workflow in `.github/workflows/deploy.yml` builds the site and publishes `dist` after each push to `main`.

The workflow sets Vite's base path automatically: `/` for `nayanajithRajapaksha.github.io`, and `/<repository>/` for project sites. For local production builds, Vite uses `/` by default.

## Content notes

Update the project repository URLs in `src/App.tsx` where the brief only supplied the profile URL. The contact form prepares an email in the visitor's mail app, so it works on static hosting without a third-party service. Email copy buttons use the browser clipboard where available and fall back to opening the mail client.
