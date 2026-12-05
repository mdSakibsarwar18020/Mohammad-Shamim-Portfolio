# Mohammad Shamim · Portfolio

Static site, no build step.

- **Edit text:** everything is in `content.js` (profile, projects, experience, contact). To show a LinkedIn link, add the URL under `contact.linkedin`.
- **Add a project:** put its images in `assets/projects/<name>/` (`1.jpg`, `2.jpg`…, plus `thumb.jpg` for the tile and `thumb-model.jpg` for the hover image), then add an entry to `projects` in `content.js`.
- **CV:** replace `assets/Mohammad-Shamim-CV.pdf`.

## Deploy on Vercel
1. Push this folder to a GitHub repository.
2. Open https://vercel.com/new, sign in with GitHub and import the repository.
3. Framework Preset: **Other**. Leave build and output settings empty. Click **Deploy**.

Every push to the main branch redeploys the site.
