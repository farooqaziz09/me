# GitHub Pages deployment: farooqaziz09/me

This package is ready for the **root of the existing `farooqaziz09/me` repository**, with GitHub Pages served at `https://farooqaziz09.github.io/me/`. It is a static site: no build command, npm install, or Actions workflow is required.

## Safe deployment

1. Make a backup of the existing repo before publishing (GitHub > Code > Download ZIP or a local clone).
2. Unzip this archive and **copy its contents**, not its containing folder, into the root of the `me` repo.
3. **Replace `index.html`**, add/update `styles.css`, `script.js`, `assets/`, `.nojekyll`, `robots.txt`, `sitemap.xml` and `README.md`.
4. Commit and push to `main`. Do not delete unrelated historical files until you have verified the new site is live.
5. If needed, visit Repository Settings > Pages: Source = Deploy from a branch, Branch = `main`, Folder = `/ (root)`.
6. After deployment loads, test the hero, project filters, dialogs, PDF link, mobile menu, and external social links.

**No changes have been pushed by merely preparing this ZIP.** The PDF resume, phone number and email become public if deployed. GSAP and fonts use external CDNs.

## Existing content and feature notes

# Farooq Aziz | Senior Laravel & Full-Stack Engineer

A responsive, GSAP-enhanced personal portfolio with six featured projects, career timeline, professional profiles and a downloadable resume.

## Preview and publish

1. Extract the complete ZIP into a folder, retaining `index.html`, `styles.css`, `script.js` and `assets/` together.
2. Open `index.html` in Chrome to review the site locally, or use the separate self-contained HTML preview.
3. For cPanel, upload the extracted contents of the folder into the appropriate website document root (typically `public_html/`).
4. GSAP and Google Fonts use public CDNs; the site remains navigable without them, but enhanced GSAP effects and web fonts require an internet connection.
5. Email links open the visitor's email app. There is no server-side contact form or database dependency.

## What's new in this version

- Kept the existing green-on-dark design, custom branding, GSAP ScrollTrigger and project dialogs.
- Expanded featured projects to 6: Lodgex, Smart Lodge, Harpoon, FixLocal, white-label email marketing platform (Pixako), and KP Government web platform.
- Added a career timeline with 8 roles from 2015–present, reflecting the provided resume.
- Added the verified LinkedIn and GitHub profile URLs from the resume, plus the existing Upwork URL.
- Updated the Lodgex section to highlight rotations, room allocation, hierarchical permissions, SAML SSO, query performance, React/Inertia modules, operational reporting and testing.
- Updated technology coverage for REST APIs, SAML, OAuth/Sanctum, Inertia.js, MongoDB, PHPUnit, Docker, CI/CD, Stripe, Twilio and other tools documented in the resume.
- Added downloadable `assets/Farooq_Aziz_Resume.pdf`, converted from the supplied DOCX. The content of the resume itself is not rewritten.
- Enhanced site SEO metadata and Person structured data.
- Updated project count, navigation, responsive mobile styles, and contact/social links.

## Accuracy and confidentiality notes

- Project artwork is **illustrative UI**, not authenticated product screenshots. Visuals are labeled accordingly.
- The Pixako and KP IT Board work is attributed to those employers; the marketing platform is not given an invented product name.
- Harpoon and FixLocal remain as existing portfolio items, but the uploaded resume and cover letter do not establish detailed implementation specifics for those projects. Their descriptions remain intentionally generic.
- Existing Upwork **Top Rated / 100% JSS** and **125+ delivered projects** claims were retained from the prior portfolio and supplied profile context, **not independently verified by the two attached documents**.
- The original cover letter is a job application, not posted publicly in the portfolio. The resume PDF is publicly downloadable once you publish the site.

## Files

```
index.html
styles.css
script.js
assets/favicon.svg
assets/og-cover.svg
assets/Farooq_Aziz_Resume.pdf
robots.txt
README.md
```

## Before launch

- Confirm you want the resume, email and phone number publicly accessible.
- Replace illustrative project concepts with permission-approved real screenshots if possible.
- Confirm the current status of external project links and the Upwork statistics.
- If deploying at a new domain, set a production canonical URL, refresh social preview URLs and configure Search Console.


### Latest visual refinements (7 November 2026)
- Increased type size and contrast of the brand subheading and tagline.
- Changed the tagline to `A CODE ARTISAN`.
- Made Resume PDF, LinkedIn, and GitHub links larger and easier to distinguish.
- Increased size, contrast, and legibility of the hero's status/coordinate callout.
- Preserved mobile layout and GSAP animations.
