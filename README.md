# Muhammad Tayyab Nawaz, Portfolio

A recruiter-focused portfolio built with React, Vite, Tailwind CSS and Lucide
React. Fully static, with no backend, SSR, or runtime
APIs, so it deploys cleanly to GitHub Pages.

## Getting started

```bash
npm install
npm run dev       # local dev server
npm run build     # production build -> dist/
npm run preview   # preview the production build locally
```

## Add your assets

| What | Where |
|---|---|
| Profile photo | `public/profile/` (one image, any file name) |
| Resume PDF | `public/resume/Muhammad-Tayyab-Nawaz-Resume.pdf` |
| Project screenshots | `public/projects/<project-id>/` (any file name without a `#`) |
| Job certificates (PDF or image) | `public/certificates/<job-id>/` |

Files that don't exist are left out of the page.

## Add links and screenshots to a project

In `src/data/projects.js`, fill in `live` and `github` for the project. For
screenshots, drop webp, png, jpg or avif images into its folder in
`public/projects/`. Name one `cover` to show it first. All three are optional,
and anything left empty is hidden.

## Update your details

| What | Where |
|---|---|
| Contact details, summary, skills, education | `src/data/profile.js` |
| Jobs (also drives the hero timeline) | `src/data/experience.js` |
| Projects | `src/data/projects.js` |

## Add a new project

No component or UI changes required:

1. Add one object to `src/data/projects.js`, following the existing shape.
2. Optional: put screenshots in `public/projects/<id>/`, using the same `id`.

Set `featured: true` to show it in full at the top of the section.

## Deploying to GitHub Pages

Every push to `main` builds and publishes the site through
`.github/workflows/deploy.yml`. In the repository settings, under Pages, the
source must be set to "GitHub Actions".

`base` in `vite.config.js` is `"/"`, which suits a `username.github.io`
repository or a custom domain. For any other repository name, set it to
`"/<your-repo-name>/"`.

## Structure

```
src/
  components/    page sections
  data/          all page content
  lib/           helper for files in public/
```

See `DESIGN_NOTES.md` for the design token system and rationale.
