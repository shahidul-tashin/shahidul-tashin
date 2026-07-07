# Portfolio

A React + Vite portfolio site with Home, About, Research, Blog, and Contact
pages, styled with Tailwind CSS + DaisyUI, deployed to GitHub Pages via
GitHub Actions.

## Local development

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually http://localhost:5173).

## Editing content

- Your name / bio / meta info: `src/pages/Home.jsx`, `src/pages/About.jsx`,
  `src/components/Footer.jsx`, `src/pages/Contact.jsx`
- Research & publications: `src/data/research.js`
- Blog posts: `src/data/posts.js`
- Colors / fonts: `tailwind.config.js` (theme colors + DaisyUI theme) and
  `src/index.css` (base styles / component classes)
- Page `<title>` / meta description: `index.html`

## Styling stack

This project uses **Tailwind CSS** for utility classes and **DaisyUI** for
pre-built themed components (navbar, stats, timeline, form inputs, badges).
The custom brand theme (`corporate_brass`) is defined in
`tailwind.config.js` under `daisyui.themes` — edit the hex values there to
change the whole site's palette in one place.

## Deploying to GitHub Pages

1. Push this project to a GitHub repository.
2. In the repo, go to **Settings → Pages** and set **Source** to
   **GitHub Actions**.
3. Push to the `main` branch — the workflow in
   `.github/workflows/deploy.yml` builds and deploys automatically.
4. Your site will be live at `https://<username>.github.io/<repo-name>/`.

**Important:** `vite.config.js` sets `base: '/portfolio/'` and
`src/main.jsx` sets a matching `basename="/portfolio/"`. If your GitHub repo
is named something other than `portfolio`, update both to match your repo
name exactly (including the leading and trailing slash).

If you're deploying to a `<username>.github.io` repository (a user/org
site, not a project site), set `base: '/'` and `basename="/"` instead.
