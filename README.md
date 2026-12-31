# iTVet Technologies Website

Responsive multi-page React frontend built with React JSX, Vite, Bootstrap 5 and Bootstrap Icons. The project is configured for automatic deployment to GitHub Pages using GitHub Actions.

## Run locally

```bash
npm install
npm run dev
```

## Build locally

```bash
npm run build
npm run preview
```

## Publish on GitHub Pages

1. Create a GitHub repository named `itvet-website` (or choose another name).
2. Upload/push the contents of this project folder to the repository's `main` branch. The files `package.json`, `index.html`, `vite.config.js` and `.github/` must be at the repository root.
3. On GitHub, open **Settings → Pages**.
4. Under **Build and deployment → Source**, select **GitHub Actions**.
5. Push to `main` or manually run the **Deploy iTVet Technologies website to GitHub Pages** workflow from the Actions tab.
6. When the workflow succeeds, open the URL shown in **Settings → Pages**. For a repository named `itvet-website`, the expected URL is `https://YOUR-GITHUB-USERNAME.github.io/itvet-website/`.

The Vite configuration detects the repository name in GitHub Actions and sets the correct asset base path automatically. The app uses hash-based React Router navigation (`/#/departments`, `/#/solutions`, etc.) so direct page navigation works on GitHub Pages without server-side rewrite rules.

## Project structure

```text
.github/workflows/deploy.yml  # Automatic GitHub Pages deployment
src/
  assets/                     # Logo and hero artwork
  components/                 # Shared navigation, footer and dashboard components
  data/                       # Demonstration content and statistics
  pages/                      # Separate page components and stylesheets
  styles/                     # Global theme and shared application layout
  App.jsx                     # Application shell and route definitions
  main.jsx                    # React entry point
vite.config.js                # GitHub Pages base-path configuration
```

All content is currently demonstration data. Authentication, contact submission, notifications and live statistics require backend integration.
