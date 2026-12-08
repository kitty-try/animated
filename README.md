# Md Musa Haque — Portfolio

A responsive, static portfolio website designed for GitHub Pages. It uses the supplied CV and portrait and includes links found in the CV.

## Publish on GitHub Pages
1. Create a repository (for a personal site, name it `YOUR-USERNAME.github.io`).
2. Upload the **contents** of this folder to the repository root (not the ZIP itself).
3. In GitHub, open **Settings → Pages** and choose **Deploy from a branch**, branch `main`, folder `/ (root)`.
4. Wait for the Pages deployment and open the published URL.

## Update content
- Edit `data.js` to update text, education, experience, skills, awards, profile links, and the publication list.\n- Each publication record has a `url` field; use the DOI or publisher URL whenever available. Current cards include linked ResearchGate records and a DOI link where confirmed.
- Replace `assets/profile.webp` with your preferred portrait (keep the filename, or update the image path in `index.html`).
- Replace `assets/Md-Musa-Haque-CV.docx` with your updated CV (keep the filename, or update the link in `index.html`).
- Edit `style.css` to change colors, spacing, and layout.

## Link accuracy
The LinkedIn, Google Scholar, and ORCID URLs are copied from the hyperlinks in the supplied CV. Email and phone are taken from the CV. No other social links or project URLs were supplied, so none were invented.

## Notes
This is a static site: no build tools or package installation required. The website is responsive and accessible from keyboard navigation. The CV download is currently a DOCX file.
