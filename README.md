# Sanjay Jayakumar — Portfolio Website

Minimalist Blue & White portfolio website built with **React Native Web + CSS** on **Vite**, synced live with Google Sheets and Cloudinary media links.

## Sections
1. **Home** — Single-screen layout with Photo, Name, Designation, About Me, and direct links (LinkedIn, GitHub, Mail ID, Phone) configured in [`src/data/homeConfig.js`](src/data/homeConfig.js)
2. **Experience** (`experience` sheet tab)
3. **Leadership Experience & services** (`leadership` sheet tab)
4. **Research & Presentations** (`Research` sheet tab)
5. **Projects** (`Project` sheet tab)
6. **Professional Engagement** (`Professional Engagement` sheet tab)
7. **Education** (`Education` sheet tab)
8. **Testimonials** (`Testimonials` sheet tab)
9. **Talks** (`Talks` sheet tab)
10. **Gallery** (`Gallery` sheet tab)
11. **Contact**

## Updating Content
- **Home section photo & details**: Edit [`src/data/homeConfig.js`](src/data/homeConfig.js) (or drop your photo into `public/assets/`).
- **All other sections**: Update your connected Google Sheet — changes reflect on the live site automatically upon refresh without rebuilding.
- **Professional Engagement**: Create a sheet tab with `Title` and `Photos` columns, then add its tab `gid` to `professionalEngagement` in [`src/data/homeConfig.js`](src/data/homeConfig.js). Put photo URLs in `Photos`; separate multiple URLs with commas or new lines.
- **Testimonials**: Use `Name`, `Photo`, `Designation`, `Institution`, and `Content` columns, then add the tab `gid` to `testimonials` in [`src/data/homeConfig.js`](src/data/homeConfig.js). The carousel auto-advances every five seconds and also has manual controls.
- **Bold text**: Wrap words or phrases with double asterisks, like `Built **reusable tools** for the team`. This works in sheet descriptions and the Home About text. Google Sheets' toolbar formatting is not included in the CSV feed.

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
