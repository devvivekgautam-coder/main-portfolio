import { useEffect, useState } from 'react';
import { isWebGLAvailable } from '../utils/webgl';

function getViewportFlags(width) {
  return {
    isSmallMobile: width < 480,
    isMobile: width < 768,
    isTablet: width >= 768 && width < 1024,
  };
}

export function useMediaPreferences() {
  const [prefs, setPrefs] = useState(() => {
    const width = typeof window !== 'undefined' ? window.innerWidth : 1280;
    return {
      ...getViewportFlags(width),
      reducedMotion:
        typeof window !== 'undefined'
          ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
          : false,
      webglSupported: typeof window !== 'undefined' ? isWebGLAvailable() : true,
    };
  });

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleResize = () => {
      const next = getViewportFlags(window.innerWidth);
      setPrefs((prev) => {
        if (
          prev.isSmallMobile === next.isSmallMobile &&
          prev.isMobile === next.isMobile &&
          prev.isTablet === next.isTablet
        ) {
          return prev;
        }
        return { ...prev, ...next };
      });
    };
    const handleMotionChange = (e) => {
      setPrefs((prev) => ({
        ...prev,
        reducedMotion: e.matches,
      }));
    };

    window.addEventListener('resize', handleResize, { passive: true });
    motionQuery.addEventListener('change', handleMotionChange);

    return () => {
      window.removeEventListener('resize', handleResize);
      motionQuery.removeEventListener('change', handleMotionChange);
    };
  }, []);

  return prefs;
}
