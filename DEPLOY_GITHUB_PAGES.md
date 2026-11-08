# Publish to your existing GitHub Pages site

Target repository: https://github.com/farooqaziz09/me
Target URL: https://farooqaziz09.github.io/me/
Target branch: main, website root: /

## Option A — GitHub website

1. Download a backup of the repository first from the Code menu.
2. Extract this package on your computer.
3. Open https://github.com/farooqaziz09/me and sign in.
4. Upload the extracted files into the repository root (not inside another folder) using Add file > Upload files. If GitHub prevents overwriting existing files, use the Git CLI option below.
5. Commit changes to main.
6. Verify https://farooqaziz09.github.io/me/ after publishing.

## Option B — Git CLI (recommended for replacing existing index.html)

```bash
git clone https://github.com/farooqaziz09/me.git
cd me
# Copy the extracted package contents into this directory, replacing index.html and updating assets.
git add index.html styles.css script.js assets robots.txt sitemap.xml .nojekyll README.md DEPLOY_GITHUB_PAGES.md
git commit -m "Deploy refreshed Farooq Aziz portfolio"
git push origin main
```

Keep old files in the repo until the new version has been reviewed, or remove them in a later commit. GitHub Pages is normally configured under Settings > Pages with `main` and `/(root)`.
