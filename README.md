# Giuseppe Matera — Academic Website

A fast, lightweight static academic website built with plain HTML, CSS, and vanilla JavaScript (no build step or dependencies), ready for free hosting on **GitHub Pages**.

## Files

- `index.html` — All site content (Bio, Research, CV, Contact) and structured metadata.
- `styles.css` — Light/dark theme styling, responsive layout, and print stylesheet.
- `script.js` — Theme toggle, expandable Abstract/BibTeX drawers, copy buttons, and portrait fallback.
- `favicon.svg` — Serif `GM` monogram favicon.
- `assets/` — Place your `portrait.jpg` and `cv.pdf` here.
- `.nojekyll` — Tells GitHub Pages to serve static files directly.

## Preview Locally

Run a local server from this folder and open [http://localhost:8000](http://localhost:8000):

```bash
python3 -m http.server 8000
```

## Quick Customization

1. **Add your headshot**: Save a square or portrait photo (at least 400×400 px) to `assets/portrait.jpg`. Until then, the site displays a clean `GM` monogram.
2. **Add your CV**: Save your CV PDF to `assets/cv.pdf` to activate the **Download CV (PDF)** button.
3. **Add a new paper**: Duplicate the `<li class="paper-item">...</li>` block inside `#research` in `index.html` and give its Abstract/BibTeX drawers unique `id`s.
4. **Add education, advisors, or Google Scholar**: Uncomment the optional template blocks in `index.html`.

## Deploy to GitHub Pages (`giusmatera.github.io`)

1. Create a public GitHub repository named **`giusmatera.github.io`** under your GitHub account (`giusmatera`).
2. Push this folder to `main`:

```bash
git init
git add .
git commit -m "Initial academic website"
git branch -M main
git remote add origin https://github.com/giusmatera/giusmatera.github.io.git
git push -u origin main
```

3. On GitHub, go to **Settings → Pages** and confirm **Source** is set to `Deploy from a branch` (`main` / `/ (root)`). Your site will be live at `https://giusmatera.github.io/` within a minute or two.
4. *(Optional)* If you buy a custom domain (e.g., `giuseppematera.com`), add it under **Settings → Pages → Custom domain** and point your DNS records to GitHub Pages.
