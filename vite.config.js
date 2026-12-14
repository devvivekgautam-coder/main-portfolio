import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  base: '/main-portfolio/',

  plugins: [react(), tailwindcss()],

  build: {
    chunkSizeWarningLimit: 900,

    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) return undefined;

          if (id.includes('node_modules/three/')) return 'three-core';

          if (id.includes('@react-three')) return 'r3f-vendor';

          if (
            id.includes('gsap') ||
            id.includes('framer-motion') ||
            id.includes('lenis')
          ) {
            return 'motion-vendor';
          }

          if (id.includes('react-icons')) return 'icons-vendor';

          if (
            id.includes('node_modules/react/') ||
            id.includes('node_modules/react-dom/')
          ) {
            return 'react-vendor';
          }

          return undefined;
        },
      },
    },
  },
});