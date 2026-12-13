# Portfolio site (chuashihong.github.io)

Personal portfolio. Next.js 14 static export + Tailwind CSS 3, deployed to GitHub Pages.

## Commands
- `npm ci` install
- `npm run dev` local preview at http://localhost:3000
- `npm run build` static export to `out/`

## Layout
- `src/app/content.js`: all text and links (experience, projects, skills). Edit content here.
- `src/app/page.js`: page structure
- `src/app/globals.css`, `tailwind.config.js`: colour tokens, light and dark
- `public/`: images and `resume.pdf`

## Deploy
A push to `main` publishes the live site through `.github/workflows/nextjs.yml`.
Work on a branch. Ask before pushing to or merging into `main`.

## Content rules (this repo and site are public)
- No phone number on the site or in `public/resume.pdf`.
- No employer-internal names, system codenames, data or screenshots.
- Do not invent achievements, metrics or technologies. Ask if a fact is missing.

## Status
A rebuild for a more personal look is planned. Use the `portfolio-design` skill for any visual work.
