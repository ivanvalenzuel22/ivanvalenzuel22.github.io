# Ivan Valenzuela — Portfolio

Static, bilingual (EN/ES) portfolio. Plain HTML + CSS + JS, no build step, so GitHub Pages serves it as-is.

```
index.html        page content (English; Spanish strings live in assets/app.js)
assets/style.css  design (light/dark, responsive, print)
assets/app.js     language toggle, theme, filters, code tabs
assets/config.js  YOUR links: GitHub, CV PDF, project links (empty = hidden)
404.html, .nojekyll, assets/favicon.svg
```

## Preview locally

```bash
cd portfolio && python3 -m http.server 8770   # open http://localhost:8770
```

## Publish on GitHub Pages (user site)

1. On GitHub create a **public** repo named exactly `ivanvalenzuel22.github.io`.
2. Push the *contents* of this folder (so `index.html` is at the repo root):

```bash
cd portfolio
git init -b main
git add .
git commit -m "Add portfolio"
git remote add origin https://github.com/ivanvalenzuel22/ivanvalenzuel22.github.io.git
git push -u origin main
```

3. In the repo: **Settings → Pages → Build and deployment → Deploy from a branch → `main` / `(root)`**.
4. After ~1 minute the site is live at `https://ivanvalenzuel22.github.io`.

## Before you publish — checklist

- [ ] `assets/config.js`: GitHub is already set; when ready, add links for each "Selected work" card.
- [ ] CV download: export a PDF **without your phone number**, put it in `assets/`, set `cvUrl`.
- [ ] Edit the skill tiers (`data-tier="core|working|growing"` in `index.html`) so they match how you see yourself.
- [ ] Optional: add a 1200×630 PNG and an `og:image` tag for nicer link previews on LinkedIn.
