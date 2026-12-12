# Portfolium — 3D Interactive Developer Portfolio

An interactive, futuristic 3D developer portfolio built for **Vivek Gautam** (Full Stack Web Developer based in Surat, Gujarat, India). Designed with a dark luxury **Gold & Silver** visual identity, metallic chrome 3D typography, an interactive 3D `VG` emblem centerpiece, and a **3D Glass Technology Museum** powered by React, Three.js, React Three Fiber, GSAP, Framer Motion, and Lenis.

---

## Highlights & Features

- **Hero Section with Interactive 3D VG Medallion**:
  - Auto-cropped circular `VG` logo rendered on a 3D metallic gold-and-silver medallion (`HeroCanvas.jsx`) with smooth mouse parallax, gentle floating motion, baked contact shadows, and click-to-spin physics.
  - Metallic chrome 3D display typography (`VIVEK GAUTAM`) with pointer-responsive perspective tilt and zero React re-renders on mouse movement.
- **About Me Section**:
  - Clean 3D-tilting portrait card (`vivek-about.png`), direct resume PDF download (`Vivek_Gautam_Resume.pdf`), and four core engineering pillars (Development Journey, Problem-Solving Mindset, Modern Web Technologies, Creative UI & Interaction).
- **Futuristic 3D Glass Technology Museum (Skills)**:
  - Dark exhibition room (`SkillsCanvas.jsx`) with illuminated shelves, local procedural `<Environment>` studio reflections, blue/orange/violet lighting, and **15 crystal-clear transparent rounded glass display cubes** housing authentic vector tech logos.
  - **React.js** highlighted as the central floating centerpiece with cyan-blue illumination.
  - Wing filter pills (`All Exhibits`, `Frontend`, `Backend`, `Database`, `Development Tools`), hover tooltips, and a click-to-inspect Exhibition Plaque with Previous/Next navigation (zero skill percentages or progress bars).
  - Adaptive layouts across Desktop (3 shelves), Tablet (4 shelves), and Mobile (5×3 vertical showcase), plus a graceful non-WebGL grid fallback.
- **Projects Showcase**:
  - Interactive 3D tilt cards for **Music Galaxy**, **SocialSphere**, and **FruitSell** with custom vector thumbnails, configurable Live Demo & GitHub Repository links, and an interactive preview modal (`Escape` and scroll-lock supported).
- **Developer Journey Timeline**:
  - Scroll-scrubbed GSAP `ScrollTrigger` vertical Gold & Silver spine detailing Learning Journey, Frontend Development, Backend Development, Full Stack Development, and Personal Projects.
- **Validated Contact Section**:
  - Client-side field validation, loading state, real delivery via **EmailJS** (when configured) or **FormSubmit AJAX** (`dev.vivekgautam@gmail.com`) with a `mailto:` fallback, plus Email, GitHub, and LinkedIn contact cards.
- **Performance, Responsiveness & Accessibility**:
  - Visibility-gated 3D `frameloop` (`useInView` pauses off-screen WebGL canvases), zero-reflow `IntersectionObserver` ScrollSpy, single-RAF Lenis + GSAP `ScrollTrigger` sync (native touch scrolling on mobile), `prefers-reduced-motion` support, and full responsive coverage from `320px` mobile screens to `2560px` desktop displays.

---

## Tech Stack

| Category | Technologies |
| --- | --- |
| **Core Framework** | React `19.x`, Vite `6.x`, JavaScript (ES6+) |
| **Styling** | Tailwind CSS `4.x` (`@tailwindcss/vite`) |
| **3D & WebGL** | Three.js `0.175`, `@react-three/fiber`, `@react-three/drei` |
| **Animation & Scroll** | GSAP (`ScrollTrigger`), Framer Motion, Lenis |
| **Icons** | React Icons (`si`, `fa`, `fi`, `hi`, `vsc`) |
| **Contact Delivery** | `@emailjs/browser`, FormSubmit AJAX fallback |

---

## Featured Skills & Projects

### Technical Stack Exhibited
- **Frontend**: HTML5, CSS3, JavaScript, React.js, Tailwind CSS, Bootstrap
- **Backend**: Node.js, Express.js, PHP
- **Database**: MySQL, MongoDB
- **Development Tools**: Git, GitHub, VS Code, Vite

### Featured Projects
1. **Music Galaxy** — Music streaming web application built with React.js, Vite, and modern web technologies.
2. **SocialSphere** — Social media application powered by Next.js and backend technologies.
3. **FruitSell** — Modern fruit-selling e-commerce interface crafted with React.js and Tailwind CSS.

---

## Project Structure

```text
portfolium-main/
├── index.html
├── package.json
├── vite.config.js
├── .env.example
├── public/
│   ├── assets/
│   │   ├── images/
│   │   │   ├── icon.png
│   │   │   ├── vivek-about.png
│   │   │   └── vivek-hero.png
│   │   ├── pdf/
│   │   │   └── Vivek_Gautam_Resume.pdf
│   │   └── projects/
│   │       ├── fruitsell.svg
│   │       ├── music-galaxy.svg
│   │       └── socialsphere.svg
│   └── models/
│       └── developer-core.glb
└── src/
    ├── App.jsx
    ├── index.css
    ├── main.jsx
    ├── components/
    │   ├── layout/
    │   │   ├── Footer.jsx
    │   │   └── Navbar.jsx
    │   ├── sections/
    │   │   ├── AboutSection.jsx
    │   │   ├── ContactSection.jsx
    │   │   ├── HeroSection.jsx
    │   │   ├── JourneySection.jsx
    │   │   ├── ProjectsSection.jsx
    │   │   └── SkillsSection.jsx
    │   ├── three/
    │   │   ├── HeroCanvas.jsx
    │   │   └── SkillsCanvas.jsx
    │   └── ui/
    │       ├── CanvasErrorBoundary.jsx
    │       ├── SectionHeading.jsx
    │       └── TiltCard.jsx
    ├── data/
    │   ├── journey.js
    │   ├── profile.js
    │   ├── projects.js
    │   └── skills.js
    ├── hooks/
    │   ├── useGsapReveal.js
    │   ├── useInView.js
    │   └── useMediaPreferences.js
    └── utils/
        ├── skillIcons.js
        └── webgl.js
```

---

## Getting Started

### Prerequisites
- **Node.js** `18+` (tested on Node `v24.x`)
- **npm** `9+`

### Installation & Local Development

1. **Clone the repository**
   ```bash
   git clone https://github.com/devvivekgautam-coder/main-portfolio.git
   cd portfolium-main
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables (optional)**
   Copy `.env.example` to `.env` and fill in your EmailJS credentials or custom project demo/repo URLs:
   ```bash
   cp .env.example .env
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Build and preview for production**
   ```bash
   npm run build
   npm run preview
   ```

---

## Environment Variables

All environment variables are optional; sensible defaults and fallbacks are built in.

| Variable | Purpose |
| --- | --- |
| `VITE_EMAILJS_SERVICE_ID` | EmailJS service ID for direct contact form delivery |
| `VITE_EMAILJS_TEMPLATE_ID` | EmailJS template ID |
| `VITE_EMAILJS_PUBLIC_KEY` | EmailJS public key |
| `VITE_PROJECT_MUSIC_GALAXY_DEMO` | Live demo URL for **Music Galaxy** (opens interactive preview modal if blank) |
| `VITE_PROJECT_MUSIC_GALAXY_REPO` | GitHub repository URL for **Music Galaxy** |
| `VITE_PROJECT_SOCIALSPHERE_DEMO` | Live demo URL for **SocialSphere** |
| `VITE_PROJECT_SOCIALSPHERE_REPO` | GitHub repository URL for **SocialSphere** |
| `VITE_PROJECT_FRUITSELL_DEMO` | Live demo URL for **FruitSell** |
| `VITE_PROJECT_FRUITSELL_REPO` | GitHub repository URL for **FruitSell** |

> If EmailJS environment variables are omitted, the contact form submits via FormSubmit AJAX to `dev.vivekgautam@gmail.com` and provides a `mailto:` fallback on network errors.

---

## Deployment

Running `npm run build` outputs a static, chunk-split production bundle into `dist/` (`three-core`, `r3f-vendor`, `react-vendor`, `motion-vendor`, `icons-vendor`, and lazy-loaded section chunks). You can deploy `dist/` directly to **Vercel**, **Netlify**, **Cloudflare Pages**, or **Firebase Hosting**.

---

## Author & Contact

**Vivek Gautam** — Full Stack Web Developer (Surat, Gujarat, India)

- **Email**: [dev.vivekgautam@gmail.com](mailto:dev.vivekgautam@gmail.com)
- **GitHub**: [github.com/devvivekgautam-coder](https://github.com/devvivekgautam-coder)
- **LinkedIn**: [linkedin.com/in/vivek-gautam-2737a7367](https://www.linkedin.com/in/vivek-gautam-2737a7367/)
