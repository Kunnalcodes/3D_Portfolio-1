# 🚀 Kunal Sharma - 3D Multi-Page Developer Portfolio

A futuristic, high-performance, and visually immersive 3D developer portfolio and technical blog platform built with **React 18**, **Three.js**, **@react-three/fiber**, **Framer Motion**, and **Tailwind CSS**.

---

## 🌟 Key Features

- 🌌 **Immersive 3D Graphics**: Interactive desktop model, orbital 3D physics spheres, spinning earth canvas, and animated starfield backgrounds.
- 📑 **Multi-Page Architecture**:
  - `/` — **Home**: 3D hero showcase, interactive stats counter, domain overview, featured projects, latest writeups, testimonials, and contact.
  - `/about` — **About**: Professional bio, educational milestones (Innocent Hearts School, GNA University with 8.75+ CGPA), categorized skill matrix, interactive 3D tech balls, and career timeline.
  - `/projects` — **Projects**: Full project catalog with category filter tabs (*Full Stack / MERN*, *Data & Python*, *Systems & C/C++*, *Frontend & UI*), live search filter, and interactive case study modals.
  - `/blogs` — **Blogs & Writeups**: Dedicated technical articles and writeups with category tags, estimated reading time, and search.
  - `/blogs/:slug` — **Article Reader**: Full technical writeup reader featuring syntax-highlighted code snippets with one-click copy, author profiles, callouts, and related posts.
  - `/contact` — **Contact**: 3D Earth canvas, live status indicators, direct contact cards, and EmailJS form integration.
  - `*` — **404 Page**: Custom cosmic 404 screen with orbit return navigation.
- 🎨 **Cosmic & Glassmorphic UI**: Gradient neon borders, smooth Framer Motion spring animations, custom scrollbars, and card glowing effects.
- 📱 **Fully Responsive**: Mobile navigation drawer, responsive grids, and touch-optimized 3D controls.

---

## 🛠️ Tech Stack

- **Frontend**: React 18, React Router v6, Tailwind CSS, Framer Motion, Lucide Icons
- **3D & WebGL**: Three.js, `@react-three/fiber`, `@react-three/drei`, `maath`
- **Interactive UI**: `react-parallax-tilt`, `react-vertical-timeline-component`
- **Services & Tools**: EmailJS, Vite, Git & GitHub

---

## 🚀 Getting Started

### 1. Clone the repository
```bash
git clone https://github.com/Kunalconnects/3D_Portfolio.git
cd 3D_Portfolio
```

### 2. Install dependencies
```bash
npm install
```

### 3. Run development server
```bash
npm run dev
```

### 4. Build for production
```bash
npm run build
```

---

## 🌐 Deploy to Render

This project is fully configured for zero-configuration deployment to [Render](https://render.com) as a **Static Site** (100% free tier, CDN-cached, 0-second cold starts).

### Option A: Automatic Blueprint (1-Click)
1. Push your repository to GitHub.
2. In the Render Dashboard, click **New +** > **Blueprint**.
3. Select your `3D_Portfolio` repository.
4. Render automatically parses [`render.yaml`](file:///c:/coding/3d_Portfolio/render.yaml) and configures the build command, output directory (`dist`), and SPA routing rules.

### Option B: Manual Static Site Setup
1. In Render Dashboard, click **New +** > **Static Site**.
2. Connect your `3D_Portfolio` repository.
3. Configure settings:
   - **Name**: `kunal-3d-portfolio`
   - **Build Command**: `npm run build`
   - **Publish Directory**: `dist`
4. In **Redirects / Rewrites** tab, add an SPA fallback rewrite:
   - **Type**: `Rewrite`
   - **Source**: `/*`
   - **Destination**: `/index.html`
5. Under **Environment**, add the EmailJS keys from [`.env.example`](file:///c:/coding/3d_Portfolio/.env.example):
   - `NODE_VERSION`: `20.18.0`
   - `VITE_EMAILJS_SERVICE_ID`: (Your EmailJS Service ID)
   - `VITE_EMAILJS_TEMPLATE_ID`: (Your EmailJS Template ID)
   - `VITE_EMAILJS_PUBLIC_KEY`: (Your EmailJS Public Key)

---

## 👤 Author

**Kunal Sharma**
- GitHub: [@Kunalconnects](https://github.com/Kunalconnects)
- LinkedIn: [Kunal Sharma](https://www.linkedin.com/in/kunal-sharma-tech/)
- Email: [kunaldigitalconnect@gmail.com](mailto:kunaldigitalconnect@gmail.com)
