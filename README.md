# GitHub Pages deployment: farooqaziz09/me

This package is ready for the **root of the existing `farooqaziz09/me` repository**, with GitHub Pages served at `https://farooqaziz09.github.io/me/`. It is a static site: no build command, npm install, or Actions workflow is required.

## Safe deployment

1. Make a backup of the existing repo before publishing (GitHub > Code > Download ZIP or a local clone).
2. Unzip this archive and **copy its contents**, not its containing folder, into the root of the `me` repo.
3. **Replace `index.html`**, add/update `styles.css`, `script.js`, `assets/`, `.nojekyll`, `robots.txt`, `sitemap.xml` and `README.md`.
4. Commit and push to `main`. Do not delete unrelated historical files until you have verified the new site is live.
5. If needed, visit Repository Settings > Pages: Source = Deploy from a branch, Branch = `main`, Folder = `/ (root)`.
6. After deployment loads, test the hero, project filters, dialogs, PDF link, mobile menu, and external social links.

GSAP and ScrollTrigger 3.15.1 are bundled under assets with their original license headers. Web fonts load from Google Fonts with local fallbacks.

## Sharing case studies

After publishing, open any project and select “Copy case study link”. For example, https://farooqaziz09.github.io/me/#case-lodgex opens the Lodgex details directly.

Project copy lives in script.js. The project illustrations are UI concepts. The supplied resume and work history are unchanged.
