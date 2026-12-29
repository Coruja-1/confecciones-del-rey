import { useEffect, useRef } from 'react';

export function ReflectiveTape() {
  const tapeRef = useRef<HTMLDivElement>(null);
  const beamRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const tape = tapeRef.current;
    const beam = beamRef.current;
    if (!tape || !beam) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let frame = 0;

    const update = () => {
      frame = 0;
      const rect = tape.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > window.innerHeight) return;

      const tapeWidth = tape.clientWidth;
      const beamWidth = beam.offsetWidth;
      const period = tapeWidth + beamWidth;
      if (period <= 0) return;

      const offset = ((window.scrollY * 3.2) % period + period) % period - beamWidth;
      beam.style.transform = `translate3d(${offset.toFixed(1)}px, 0, 0)`;
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <div className="tape" aria-hidden="true" ref={tapeRef}>
      <span className="tape-beam" ref={beamRef} />
    </div>
  );
}
