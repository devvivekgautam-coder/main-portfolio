import { useEffect, useRef, useState } from 'react';

/**
 * Lightweight IntersectionObserver hook used to pause off-screen 3D canvases
 * so WebGL does not consume GPU cycles when scrolled out of view.
 */
export function useInView(rootMargin = '220px 0px') {
  const ref = useRef(null);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { rootMargin, threshold: 0.01 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [rootMargin]);

  return [ref, inView];
}
