# LOS Agency Website

A static website for LOS Agency, built with Astro. The site includes an animated hero, service listings, print inspiration, client testimonials, and WhatsApp contact links.

## Requirements

- Node.js 22 (the GitHub Pages workflow uses Node.js 22)
- npm

## Run locally

```sh
npm ci
npm run dev
```

Astro prints the local URL, usually `http://localhost:4321/`.

Create and preview a production build locally:

```sh
npm run build
npm run preview
```

## Content and assets

- Contact details and WhatsApp link: `src/data/site.js`
- Main page content and service/testimonial data: `src/pages/index.astro`
- Hero animation: `src/components/HeroStage.astro`
- Shared styling and responsive layouts: `src/styles/global.css`
- Hero artwork: `public/hero/`
- Logos, showcase images, and footer image: `public/images/`

When adding public assets, build their URLs from Astro's `import.meta.env.BASE_URL` so they work both at the local site root and under a GitHub Pages project path.

## GitHub Pages deployment

Continuous deployment is configured in `.github/workflows/deploy.yml`. It installs locked dependencies, builds the static site, and deploys the `dist/` output to GitHub Pages whenever a commit is pushed to `main`. You can also start a deployment from the Actions tab with **Deploy to GitHub Pages** → **Run workflow**.

### One-time GitHub setup

1. Push this project to a GitHub repository.
2. In the repository, open **Settings** → **Pages**.
3. Set **Build and deployment** → **Source** to **GitHub Actions**.
4. Push to `main`, or manually run the deployment workflow in the **Actions** tab.

The first deployment may take a few minutes. GitHub will show the published URL under **Settings** → **Pages** and in the completed workflow run.

Astro automatically uses the repository name as the base path during GitHub Actions builds. A project repository is published below `/<repository-name>/`; a user or organization site named `<owner>.github.io` is published at `/`. If the default branch is not `main`, update the branch in the workflow trigger before pushing.

## Checks

The deployment workflow runs `npm ci` and `npm run build` on each deployment. There is currently no separate automated test suite.
"bingo"