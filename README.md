# Tamanna Suthar — Portfolio (React + Vite)

This portfolio is built with **React**, **Vite**, **HTML**, **CSS**, and **JavaScript**, ready for static deployment on **Render**.

## Run Locally

1. Install Node.js (v18+ or v20+).
2. Install dependencies:

```powershell
npm install
```

3. Start the development server:

```powershell
npm run dev
```

4. Build for production:

```powershell
npm run build
```

## Deploy on Render (Static Site)

1. Push this repository to GitHub.
2. On Render, click **New + → Blueprint** (to use `render.yaml` automatically) or **New + → Static Site** with:
   - **Build Command**: `npm install && npm run build`
   - **Publish Directory**: `dist`
3. Deploy. Render will build the React bundle and serve the site from `dist/`.

## Project Structure

- `index.html` — Root HTML entry point with fonts and metadata.
- `src/App.jsx` — Main application layout, scroll-reveal observer, and toast notifications.
- `src/components/` — Modular React components (`Navbar`, `Hero`, `About`, `Services`, `Projects`, `Skills`, `Certificates`, `Contact`, `Footer`, `ToastContainer`, `BackToTop`).
- `src/data/portfolioData.js` — Portfolio profile, services, experience/projects, skills, and certificates data.
- `src/styles/style.css` — Portfolio design system and responsive styles.
- `public/images/` — Profile, workspace, and certificate images.
- `public/files/` — Downloadable resume PDF.
- `render.yaml` — Render Static Site deployment configuration.
