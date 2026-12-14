const BASE = import.meta.env.BASE_URL;

export const PROFILE = {
  brand: 'Portfolium',
  name: 'Vivek Gautam',
  role: 'Full Stack Web Developer',
  location: 'Surat, Gujarat, India',
  heroGreeting: "HELLO, I'M VIVEK GAUTAM",
  heroRole: 'Full Stack Web Developer',
  heroTagline: 'Building Digital Experiences Through Code & Creativity.',
  aboutIntro:
    'I am a passionate Full Stack Web Developer who enjoys building modern, responsive, and interactive web applications. I love transforming creative ideas into meaningful digital experiences using modern technologies.',
  email: 'dev.vivekgautam@gmail.com',
  githubUrl: 'https://github.com/devvivekgautam-coder',
  linkedinUrl: 'https://www.linkedin.com/in/vivek-gautam-2737a7367/',
  resumeUrl: `${BASE}assets/pdf/Vivek_Gautam_Resume.pdf`,
  heroImage: `${BASE}assets/images/vivek-hero.png`,
  aboutImage: `${BASE}assets/images/vivek-about.png`,
  favicon: `${BASE}assets/images/icon.png`,
  pillars: [
    {
      id: 'journey',
      title: 'Development Journey',
      subtitle: 'Continuous Craftsmanship',
      description:
        'Started with foundational web semantics and styling, progressing into component architectures, server APIs, databases, and interactive 3D interfaces.',
      accent: 'cyan',
    },
    {
      id: 'problem-solving',
      title: 'Problem-Solving Mindset',
      subtitle: 'Systems & Clarity',
      description:
        'Breaking down complex product flows into clean data models, modular components, and predictable user interactions that perform reliably.',
      accent: 'blue',
    },
    {
      id: 'modern-web',
      title: 'Modern Web Technologies',
      subtitle: 'Full Stack Fluency',
      description:
        'Exploring React, Vite, Node.js, Express, relational and NoSQL databases, and real-time motion engines to deliver fast end-to-end applications.',
      accent: 'violet',
    },
    {
      id: 'creative-ui',
      title: 'Creative UI & Interaction',
      subtitle: 'Design Meets WebGL',
      description:
        'Combining glassmorphic visual hierarchy, purposeful GSAP motion, and hardware-accelerated Three.js scenes that make interfaces memorable.',
      accent: 'cyan',
    },
  ],
};

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'journey', label: 'Journey' },
  { id: 'contact', label: 'Contact' },
];
