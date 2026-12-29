import { useEffect } from 'react';
import Lenis from 'lenis';

export function useSmoothScroll() {
  useEffect(() => {
    const lenis = new Lenis({
      autoRaf: true,
      anchors: { duration: 1.05, lock: true },
      lerp: 0.085,
      smoothWheel: true,
      allowNestedScroll: true,
      respectReducedMotion: true,
    });

    const syncModal = () => {
      if (document.body.classList.contains('modal-open')) {
        lenis.stop();
      } else {
        lenis.start();
      }
    };

    const observer = new MutationObserver(syncModal);
    observer.observe(document.body, { attributes: true, attributeFilter: ['class'] });
    syncModal();

    return () => {
      observer.disconnect();
      lenis.destroy();
    };
  }, []);
}
