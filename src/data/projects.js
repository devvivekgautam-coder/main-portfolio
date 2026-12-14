/**
 * Configurable Project Showcase Registry.
 * Live Demo and GitHub Repository URLs can be configured via Vite environment
 * variables (.env) or updated directly below.
 */
const BASE = import.meta.env.BASE_URL;

export const PROJECTS = [
  {
    id: 'music-galaxy',
    title: 'Music Galaxy',
    category: 'Streaming Web App',
    shortDescription:
      'A sleek music streaming web application built with React.js, Vite, and modern web technologies for seamless audio discovery and playback.',
    thumbnail: `${BASE}assets/projects/music-galaxy.svg`,
    technologies: ['React.js', 'Vite', 'JavaScript ES6+', 'Modern CSS', 'Web Audio UI'],
    accentColor: '#38bdf8',
    secondaryColor: '#8b5cf6',
    liveUrl: import.meta.env.VITE_PROJECT_MUSIC_GALAXY_DEMO || '',
    repoUrl:
      import.meta.env.VITE_PROJECT_MUSIC_GALAXY_REPO ||
      'https://devvivekgautam-coder.github.io/Music-Galaxy/',
    highlights: [
      'Dynamic playlist browsing and responsive audio player controls',
      'Fast client-side routing and instant track filtering powered by Vite',
      'Dark spatial UI crafted for immersive listening sessions',
    ],
    previewMode: 'music-galaxy',
  },
  {
    id: 'socialsphere',
    title: 'SocialSphere',
    category: 'Full Stack Social Platform',
    shortDescription:
      'An interactive social media application built with Next.js and backend technologies enabling rich user feeds, engagement, and modern community workflows.',
    thumbnail: `${BASE}assets/projects/socialsphere.svg`,
    technologies: ['Next.js', 'React', 'Node.js', 'Backend APIs', 'Database Integration'],
    accentColor: '#8b5cf6',
    secondaryColor: '#22d3ee',
    liveUrl: import.meta.env.VITE_PROJECT_SOCIALSPHERE_DEMO || '',
    repoUrl:
      import.meta.env.VITE_PROJECT_SOCIALSPHERE_REPO ||
      'https://devvivekgautam-coder.github.io/clinic-project/',
    highlights: [
      'Structured social feed architecture with clean state management',
      'Server-backed post interactions, user profiles, and responsive media cards',
      'Built for smooth navigation across desktop and mobile viewports',
    ],
    previewMode: 'socialsphere',
  },
  {
    id: 'fruitsell',
    title: 'FruitSell',
    category: 'E-Commerce Interface',
    shortDescription:
      'A modern fruit-selling e-commerce interface combining crisp product presentation, intuitive cart interactions, and responsive styling with React.js and Tailwind CSS.',
    thumbnail: `${BASE}assets/projects/fruitsell.svg`,
    technologies: ['React.js', 'Tailwind CSS', 'JavaScript', 'Responsive UI'],
    accentColor: '#22d3ee',
    secondaryColor: '#3b82f6',
    liveUrl: import.meta.env.VITE_PROJECT_FRUITSELL_DEMO || '',
    repoUrl:
      import.meta.env.VITE_PROJECT_FRUITSELL_REPO ||
      'https://fruity-ecommerce.vercel.app/',
    highlights: [
      'Clean product showcase cards with category filtering and quick cart actions',
      'Utility-first Tailwind CSS layout optimized for mobile and desktop shoppers',
      'Fluid micro-interactions and accessible visual hierarchy',
    ],
    previewMode: 'fruitsell',
  },
];
