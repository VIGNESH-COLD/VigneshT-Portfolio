# Vignesh T — Developer Portfolio

A minimalist, recruiter-focused personal developer portfolio built with **React**, **Vite**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

## Project Structure

```text
Portfolio/
├── public/
│   ├── assets/
│   │   ├── fonts/                 # Self-hosted Public Sans, Red Hat Mono, Barlow Condensed WOFF2 fonts
│   │   ├── plates/                # Studio-toned portrait plate (derived from profile.jpeg)
│   │   └── projects/              # Project showcase preview images
│   └── vignesh-t-resume.pdf       # Downloadable PDF resume
├── src/
│   ├── components/
│   │   ├── AboutSection.tsx
│   │   ├── AnimatedCounter.tsx
│   │   ├── ContactSection.tsx
│   │   ├── CredentialsSection.tsx
│   │   ├── ExperienceEducationSection.tsx
│   │   ├── Footer.tsx
│   │   ├── HeroSection.tsx
│   │   ├── Navbar.tsx
│   │   ├── ProjectsSection.tsx
│   │   └── SkillsSection.tsx
│   ├── data/
│   │   └── portfolio.ts           # Single source of truth for resume content, projects, and links
│   ├── App.tsx
│   ├── index.css                  # Design tokens, dark/light themes, self-hosted @font-face
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Installation & Running Locally

Requires **Node.js 20+** and **npm**.

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev

# 3. Type-check and create a production build
npm run build

# 4. Preview the production build locally
npm run preview
```

## Replacing Your Profile Photo & Resume

1. **Profile Photograph:**
   - Replace `public/assets/plates/portrait-photo.png` with your updated portrait (recommended aspect ratio ~`1:1` or `1044x996`, JPEG/PNG/WebP), or update `portraitSrc` in `src/data/portfolio.ts` to point to the new filename under `public/assets/`.
2. **Resume PDF:**
   - Replace `public/vignesh-t-resume.pdf` with your latest PDF file (keeping the filename `vignesh-t-resume.pdf`, or updating `resumeUrl` and `resumeFilename` in `src/data/portfolio.ts`).
3. **Portfolio Content & Links:**
   - Edit `src/data/portfolio.ts` to add live demo or GitHub repository URLs (`githubUrl`, `liveUrl`) or update projects, certifications, and academic milestones.

## Deployment (Vercel or Netlify)

### Vercel
1. Push this repository to GitHub (`git push -u origin main`).
2. Import the repository at [vercel.com/new](https://vercel.com/new).
3. Keep the detected **Vite** preset:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Click **Deploy**.

### Netlify
1. Push this repository to GitHub.
2. Create a new site from Git at [app.netlify.com](https://app.netlify.com).
3. Configure build settings:
   - **Build Command:** `npm run build`
   - **Publish Directory:** `dist`
4. Deploy.
