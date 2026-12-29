import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, RotateCw } from 'lucide-react';
import { BorderBeam } from '@/components/magic/BorderBeam';
import { TextAnimate } from '@/components/magic/TextAnimate';
import { ContactFab } from '@/components/ContactFab';
import { Header } from '@/components/Header';
import { QuoteProvider, useQuote } from '@/lib/quote-context';
import { useTheme } from '@/lib/theme';
import { useSmoothScroll } from '@/lib/use-smooth-scroll';

const FRAME_IMAGES = [
  '/assets/3d/360_images/shoe_0_right_profile.jpeg',
  '/assets/3d/360_images/shoe_45_front_right.jpeg',
  '/assets/3d/360_images/shoe_90_front.jpeg',
  '/assets/3d/360_images/shoe_135_front_left.jpeg',
  '/assets/3d/360_images/shoe_180_left_profile.jpeg',
  '/assets/3d/360_images/shoe_225_rear_left.jpeg',
  '/assets/3d/360_images/shoe_270_rear.jpeg',
  '/assets/3d/360_images/shoe_315_rear_right.jpeg',
];

function Product360() {
  const [frameIndex, setFrameIndex] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [autoRotate, setAutoRotate] = useState(true);
  const dragRef = useRef<{ pointerId: number; startX: number; startFrame: number } | null>(null);

  useEffect(() => {
    FRAME_IMAGES.forEach((src) => {
      const image = new Image();
      image.src = src;
    });
  }, []);

  useEffect(() => {
    if (!autoRotate || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = window.setInterval(() => {
      setFrameIndex((index) => (index + 1) % FRAME_IMAGES.length);
    }, 1100);
    return () => window.clearInterval(id);
  }, [autoRotate]);

  const turn = useCallback((direction: number) => {
    setAutoRotate(false);
    setFrameIndex((index) => (index + direction + FRAME_IMAGES.length) % FRAME_IMAGES.length);
  }, []);

  const endDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current || dragRef.current.pointerId !== event.pointerId) return;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    dragRef.current = null;
    setDragging(false);
  };

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    setAutoRotate(false);
    dragRef.current = { pointerId: event.pointerId, startX: event.clientX, startFrame: frameIndex };
    event.currentTarget.setPointerCapture(event.pointerId);
    setDragging(true);
  };

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    const offset = Math.round(-(event.clientX - drag.startX) / 24);
    const next = (drag.startFrame + offset) % FRAME_IMAGES.length;
    setFrameIndex(next < 0 ? next + FRAME_IMAGES.length : next);
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      turn(-1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      turn(1);
    }
  };

  return (
    <BorderBeam className="stage-wrap">
      <div
        className={`stage stage-360${dragging ? ' is-dragging' : ''}`}
        role="group"
        aria-roledescription="vista 360"
        aria-label="Zapato AX2 ActiveX, vista 360 grados. Arrastra horizontalmente o usa las flechas para girar."
        tabIndex={0}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onLostPointerCapture={endDrag}
        onKeyDown={onKeyDown}
      >
        <span className="stage-badge">
          <i aria-hidden="true" />
          Vista 360°
        </span>
        <img
          className="stage-img"
          src={FRAME_IMAGES[frameIndex]}
          alt="Zapato AX2 ActiveX de seguridad en vista 360"
          width={1024}
          height={1024}
          draggable={false}
          decoding="async"
        />
        <button
          className="stage-arrow stage-arrow--prev"
          type="button"
          aria-label="Girar a la izquierda"
          onPointerDown={(event) => event.stopPropagation()}
          onClick={() => turn(-1)}
        >
          <ChevronLeft aria-hidden="true" />
        </button>
        <button
          className="stage-arrow stage-arrow--next"
          type="button"
          aria-label="Girar a la derecha"
          onPointerDown={(event) => event.stopPropagation()}
          onClick={() => turn(1)}
        >
          <ChevronRight aria-hidden="true" />
        </button>
        <span className="stage-hint">
          <RotateCw size={14} aria-hidden="true" />
          Arrastra para girar
        </span>
      </div>
    </BorderBeam>
  );
}

function DemoContent() {
  const { theme, toggleTheme } = useTheme();
  const { openQuote } = useQuote();
  useSmoothScroll();

  return (
    <div className="demo-page">
      <a className="skip-link" href="#demo-main">
        Saltar al contenido
      </a>
      <Header theme={theme} toggleTheme={toggleTheme} home={false} />

      <main className="demo-main" id="demo-main">
        <div className="wrap demo-grid">
          <div className="demo-copy">
            <a className="back-link" href="/#catalogo">
              <ArrowLeft aria-hidden="true" />
              Volver al catálogo
            </a>
            <h1>
              <TextAnimate text="Zapato AX2 ActiveX" />
            </h1>
            <p className="demo-code">Código 104-20-017 · Marca ActiveX</p>
            <p className="demo-desc">
              <TextAnimate
                text="Calzado de seguridad de alto rendimiento, diseñado para dar protección, confort y durabilidad en ambientes exigentes."
                variant="slideUp"
                by="text"
                delay={0.1}
                duration={0.55}
              />
            </p>

            <div className="demo-tags">
              <span className="tag">Puntera y plantilla de acero</span>
              <span className="tag">Tejido Flyknit</span>
              <span className="tag">Aislante eléctrico</span>
              <span className="tag">ISP EPP 6016</span>
            </div>

            <div className="demo-actions">
              <button
                className="btn btn-gold"
                type="button"
                onClick={() => openQuote({ productId: 'zap_ax2' })}
              >
                Cotizar este producto
                <ArrowRight aria-hidden="true" />
              </button>
              <a className="text-link" href="/#catalogo">
                Ver ficha técnica
              </a>
            </div>

            <hr className="demo-divider" />
            <p className="demo-cert">
              Normativa: CE EN ISO 20345:2022+A1:2024 · ASTM F2413-24 · ISP EPP 6016.
            </p>
          </div>

          <Product360 />
        </div>
      </main>

      <footer className="demo-footer">
        <div className="wrap">
          <span>© 2026 Confecciones del Rey · Vista 360</span>
          <a href="/#catalogo">Volver al catálogo</a>
        </div>
      </footer>

      <ContactFab />
    </div>
  );
}

export default function DemoPage() {
  return (
    <QuoteProvider>
      <DemoContent />
    </QuoteProvider>
  );
}
