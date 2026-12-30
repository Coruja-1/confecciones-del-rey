import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, RotateCw } from 'lucide-react';
import { BorderBeam } from '@/components/magic/BorderBeam';
import { TextAnimate } from '@/components/magic/TextAnimate';
import { ContactFab } from '@/components/ContactFab';
import { Header } from '@/components/Header';
import { I18nProvider, useI18n } from '@/lib/i18n';
import { QuoteProvider, useQuote } from '@/lib/quote-context';
import { useTheme } from '@/lib/theme';
import { useSmoothScroll } from '@/lib/use-smooth-scroll';
import { withBase } from '@/lib/utils';

const FRAME_IMAGES = [
  'shoe_0_right_profile.jpeg',
  'shoe_45_front_right.jpeg',
  'shoe_90_front.jpeg',
  'shoe_135_front_left.jpeg',
  'shoe_180_left_profile.jpeg',
  'shoe_225_rear_left.jpeg',
  'shoe_270_rear.jpeg',
  'shoe_315_rear_right.jpeg',
].map((name) => withBase(`/assets/3d/360_images/${name}`));

function Product360() {
  const { t } = useI18n();
  const copy = t.demo.stage;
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
        aria-roledescription={copy.roleDescription}
        aria-label={copy.aria}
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
          {copy.badge}
        </span>
        <img
          className="stage-img"
          src={FRAME_IMAGES[frameIndex]}
          alt={copy.imageAlt}
          width={1024}
          height={1024}
          draggable={false}
          decoding="async"
        />
        <button
          className="stage-arrow stage-arrow--prev"
          type="button"
          aria-label={copy.prevAria}
          onPointerDown={(event) => event.stopPropagation()}
          onClick={() => turn(-1)}
        >
          <ChevronLeft aria-hidden="true" />
        </button>
        <button
          className="stage-arrow stage-arrow--next"
          type="button"
          aria-label={copy.nextAria}
          onPointerDown={(event) => event.stopPropagation()}
          onClick={() => turn(1)}
        >
          <ChevronRight aria-hidden="true" />
        </button>
        <span className="stage-hint">
          <RotateCw size={14} aria-hidden="true" />
          {copy.hint}
        </span>
      </div>
    </BorderBeam>
  );
}

function DemoContent() {
  const { theme, toggleTheme } = useTheme();
  const { openQuote } = useQuote();
  const { t } = useI18n();
  const copy = t.demo;
  useSmoothScroll();

  return (
    <div className="demo-page">
      <a className="skip-link" href="#demo-main">
        {copy.skip}
      </a>
      <Header theme={theme} toggleTheme={toggleTheme} home={false} />

      <main className="demo-main" id="demo-main">
        <div className="wrap demo-grid">
          <div className="demo-copy">
            <a className="back-link" href={withBase('/#catalogo')}>
              <ArrowLeft aria-hidden="true" />
              {copy.back}
            </a>
            <h1>
              <TextAnimate key={copy.title} text={copy.title} />
            </h1>
            <p className="demo-code">{copy.code}</p>
            <p className="demo-desc">
              <TextAnimate
                key={copy.description}
                text={copy.description}
                variant="slideUp"
                by="text"
                delay={0.1}
                duration={0.55}
              />
            </p>

            <div className="demo-tags">
              {copy.tags.map((tag) => (
                <span className="tag" key={tag}>
                  {tag}
                </span>
              ))}
            </div>

            <div className="demo-actions">
              <button
                className="btn btn-gold"
                type="button"
                onClick={() => openQuote({ productId: 'zap_ax2' })}
              >
                {copy.quote}
                <ArrowRight aria-hidden="true" />
              </button>
              <a className="text-link" href={withBase('/#catalogo')}>
                {copy.viewSheet}
              </a>
            </div>

            <hr className="demo-divider" />
            <p className="demo-cert">{copy.cert}</p>
          </div>

          <Product360 />
        </div>
      </main>

      <footer className="demo-footer">
        <div className="wrap">
          <span>{copy.footerCopyright}</span>
          <a href={withBase('/#catalogo')}>{copy.back}</a>
        </div>
      </footer>

      <ContactFab />
    </div>
  );
}

export default function DemoPage() {
  return (
    <I18nProvider>
      <QuoteProvider>
        <DemoContent />
      </QuoteProvider>
    </I18nProvider>
  );
}
