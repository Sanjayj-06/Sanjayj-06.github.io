# Sanjay Jayakumar — Portfolio Website

Minimalist Blue & White portfolio website built with **React Native Web + CSS** on **Vite**, synced live with Google Sheets and Cloudinary media links.

## Sections
1. **Home** — Single-screen layout with Photo, Name, Designation, About Me, and direct links (LinkedIn, Mail ID, Phone, Resume) configured in [`src/data/homeConfig.js`](src/data/homeConfig.js)
2. **Experience** (`experience` sheet tab)
3. **Leadership, Services & Experience** (`leadership` sheet tab)
4. **Research & Presentations** (`Research` sheet tab)
5. **Education** (`Education` sheet tab)
6. **Projects** (`Project` sheet tab)
7. **Talks** (`Talks` sheet tab)
8. **Gallery** (`Gallery` sheet tab)
9. **Contact**

## Updating Content
- **Home section photo & details**: Edit [`src/data/homeConfig.js`](src/data/homeConfig.js) (or drop your photo into `public/assets/`).
- **All other sections**: Update your connected Google Sheet — changes reflect on the live site automatically upon refresh without rebuilding.

## Local Development & Build
```bash
npm install
npm run dev
npm run build
```

## GitHub Pages Deployment
1. Push the repository to GitHub (`main` branch).
2. In your GitHub repository: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. The included workflow [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) automatically builds and deploys `./dist`.
