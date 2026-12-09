# Shanjith R — Portfolio

A responsive, single-page portfolio built with plain HTML, CSS and JavaScript.

## Preview locally
Open `index.html` in a browser. For the best local development experience, use VS Code with the Live Server extension.

## Update your content
Most portfolio content is in **`content.js`**:
- name, role, introduction and about text
- email, GitHub and LinkedIn URLs
- skills
- projects and their descriptions/links/technologies
- education, certificates and languages
- profile image and resume paths

Replace `assets/profile.webp` to change the profile photo. Replace `assets/resume.pdf` to update your resume. Add certificate images or project images inside `assets/` and reference them from `content.js` when you extend the design.

## Add a project
Add another object inside the `projects` array in `content.js`:
```js
{
  name: "Project name",
  category: "Web application",
  description: "What it does and what you learned.",
  technologies: ["HTML", "CSS", "JavaScript"],
  github: "https://github.com/your-username/project",
  demo: "https://your-live-demo.example",
  image: ""
}
```
Only use repository/demo URLs that actually exist.

## Deploy to GitHub Pages
1. Sign in to GitHub as `Shanjith-06`.
2. Create a **public** repository named exactly `Shanjith-06.github.io`.
3. Upload all files and folders from this project to the repository root (not the ZIP file itself).
4. In repository Settings → Pages, choose **Deploy from a branch**, select `main` and `/ (root)`, then Save if GitHub asks you to configure it.
5. Wait for the Pages deployment to complete. Your site should be available at `https://shanjith-06.github.io/`.

## Updating later
Edit files directly on GitHub, or edit them in VS Code and commit/push the changes. GitHub Pages will publish the updated site after the deployment finishes.

## Notes
- This is a static site: no paid server, database or build step is required.
- The contact button opens the visitor's email app using your email address; it does not store messages in a database.
- Project descriptions are starter placeholders where the resume only supplied project names. Replace them with accurate summaries before publishing.
- The site uses Google Fonts when internet access is available and falls back to system fonts otherwise.
