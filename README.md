# Sanjay Jayakumar — Portfolio Website

Built with **React Native Web (`react-native-web`) + CSS** on **Vite**, styled in an executive **Blue & White** palette and ready for static deployment on **GitHub Pages**.

## Sections Included
1. **Home** — Profile photo, name, designation, short bio, highlights, and direct action strip (LinkedIn, Mail ID, Phone Number, Resume)
2. **Experience** — Vertical timeline with roles, organizations, duration, impact bullets, and skill chips
3. **Leadership, Services & Experience** — Leadership, community service, and academic service cards
4. **Research & Presentations** — Publications, conference talks, co-authors, abstracts, and Paper / Slides / Code links
5. **Projects** — Filterable showcase (`All`, `AI & ML`, `Systems`, `Web & Mobile`) with GitHub & Live Demo links
6. **Talks (Video Section)** — Talk thumbnails with interactive embedded video modal
7. **Gallery** — Category-filtered photo showcase with interactive lightbox viewer
8. **Contact** — Royal-blue direct info panel + interactive contact form and footer

## Customizing Your Details
Edit a single file: [`src/data/portfolioData.js`](src/data/portfolioData.js).
- Replace `./assets/avatar.svg` with your real portrait photo in `public/assets/`
- Replace `./resume.html` with your PDF resume in `public/assets/`
- Add YouTube/Vimeo embed URLs in `talks[].videoEmbedUrl`
- Add your real photos in `public/assets/` and reference them in `gallery[]`

## Local Development & Build
```bash
npm install
npm run dev
npm run build
```
