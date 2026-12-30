import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import * as Tabs from '@radix-ui/react-tabs';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import { ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react';
import { TextAnimate } from '@/components/magic/TextAnimate';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/Accordion';
import type { Product } from '@/data/catalog';
import { useI18n } from '@/lib/i18n';
import { useQuote } from '@/lib/quote-context';
import { useCatalog } from '@/lib/use-catalog';
import { asset, cn, withBase } from '@/lib/utils';

function ProductCard({ product }: { product: Product }) {
  const { openQuote } = useQuote();
  const { t } = useI18n();
  const primaryTag = product.tags[0];

  return (
    <article className="product-card" id={`product-${product.id}`}>
      <div className="product-media">
        <img
          src={asset(`${product.img}-440.webp`)}
          alt={product.title}
          width={440}
          height={440}
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className="product-info">
        <Accordion type="single" collapsible className="product-accordion-root">
          <AccordionItem value="specs" className="product-accordion-item">
            <p className="product-code">{product.code}</p>
            <h3 className="product-title">{product.title}</h3>

            {primaryTag && (
              <span className={cn('tag', primaryTag.hv && 'tag-hv')}>{primaryTag.label}</span>
            )}

            {product.colors.length > 0 && (
              <div className="color-chips" aria-label={t.catalog.colorsAria}>
                {product.colors.map((color) => (
                  <span className="color-chip" key={color.name}>
                    <i className="color-dot" style={{ background: color.hex }} aria-hidden="true" />
                    {color.name}
                  </span>
                ))}
              </div>
            )}

            <div className="product-links">
              <button
                className="text-link"
                type="button"
                onClick={() => openQuote({ productId: product.id })}
              >
                {t.catalog.quote} <ArrowRight aria-hidden="true" />
              </button>
              {product.demo3d && (
                <a className="text-link" href={withBase('/demo/zapato-ax2/')}>
                  {t.catalog.view360} <ArrowRight aria-hidden="true" />
                </a>
              )}
              <AccordionTrigger>{t.catalog.viewSheet}</AccordionTrigger>
            </div>

            <AccordionContent className="product-specs">
              <ul>
                {product.specs.map((spec) => (
                  <li key={spec.label + spec.text}>
                    <b>{spec.label}</b> {spec.text}
                  </li>
                ))}
                {product.range && (
                  <li>
                    <b>{t.catalog.sizesLabel}</b> {product.range.replace(t.catalog.rangePrefix, '')}
                  </li>
                )}
              </ul>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </article>
  );
}

interface ProductCarouselProps {
  products: Product[];
  label: string;
}

function ProductCarousel({ products, label }: ProductCarouselProps) {
  const { t } = useI18n();
  const prefersReduced = useMemo(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    [],
  );

  const autoplayPlugin = useMemo(() => {
    if (prefersReduced) return undefined;
    return Autoplay({ delay: 3600, stopOnInteraction: false, stopOnMouseEnter: true, stopOnFocusIn: false, playOnInit: true });
  }, [prefersReduced]);

  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: products.length > 1, align: 'start', containScroll: 'trimSnaps', skipSnaps: false },
    autoplayPlugin ? [autoplayPlugin] : undefined,
  );

  const [selected, setSelected] = useState(0);
  const [snapCount, setSnapCount] = useState(products.length);
  const [progress, setProgress] = useState(0);
  const [paused, setPaused] = useState(false);
  const autoplay = emblaApi?.plugins()?.autoplay;

  useEffect(() => {
    if (!emblaApi) return;
    const update = () => {
      setSelected(emblaApi.selectedScrollSnap());
      setSnapCount(emblaApi.scrollSnapList().length || products.length);
      setProgress(Math.max(0, Math.min(1, emblaApi.scrollProgress())));
    };
    update();
    emblaApi.on('select', update).on('scroll', update).on('reInit', update);
    return () => {
      emblaApi.off('select', update).off('scroll', update).off('reInit', update);
    };
  }, [emblaApi, products.length]);

  useEffect(() => {
    if (!emblaApi) return;
    const onPlay = () => setPaused(false);
    const onStop = () => setPaused(true);
    emblaApi.on('autoplay:play', onPlay).on('autoplay:stop', onStop);
    return () => {
      emblaApi.off('autoplay:play', onPlay).off('autoplay:stop', onStop);
    };
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    const syncHash = () => {
      const hash = window.location.hash;
      if (!hash.startsWith('#product-')) return;
      const id = hash.slice('#product-'.length);
      const index = products.findIndex((product) => product.id === id);
      if (index >= 0) emblaApi.scrollTo(index, true);
    };
    syncHash();
    window.addEventListener('hashchange', syncHash);
    return () => window.removeEventListener('hashchange', syncHash);
  }, [emblaApi, products]);

  const toggleAutoplay = useCallback(() => {
    if (!autoplay) return;
    if (autoplay.isPlaying()) {
      autoplay.stop();
      setPaused(true);
    } else {
      autoplay.play();
      setPaused(false);
    }
  }, [autoplay]);

  const progressWidth = Math.max(5, Math.min(100, progress * 100));

  return (
    <div
      className="catalog-carousel"
      role="region"
      aria-roledescription="carousel"
      aria-label={t.catalog.carouselAria(label)}
    >
      <div className="catalog-viewport" ref={emblaRef}>
        <div className="catalog-track">
          {products.map((product, index) => (
            <div
              className="catalog-slide"
              key={product.id}
              role="group"
              aria-roledescription="slide"
              aria-label={t.catalog.slideAria(index + 1, products.length, product.title)}
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>

      {snapCount > 1 && (
        <div className="catalog-controls">
          <div className="carousel-meter">
            <span className="carousel-count" aria-live="polite">
              <strong>{String(selected + 1).padStart(2, '0')}</strong> / {String(snapCount).padStart(2, '0')}
            </span>
            <div className="carousel-bar" aria-hidden="true">
              <span style={{ width: `${progressWidth}%` }} />
            </div>
          </div>
          <div className="carousel-buttons">
            {autoplay && (
              <button
                className="carousel-btn carousel-btn-play"
                type="button"
                onClick={toggleAutoplay}
                aria-label={paused ? t.catalog.resumeAria : t.catalog.pauseAria}
                title={paused ? t.catalog.resumeTitle : t.catalog.pauseTitle}
              >
                {paused ? <Play size={15} aria-hidden="true" /> : <Pause size={15} aria-hidden="true" />}
              </button>
            )}
            <button
              className="carousel-btn"
              type="button"
              onClick={() => emblaApi?.scrollPrev()}
              aria-label={t.catalog.prevAria}
              title={t.catalog.prevTitle}
            >
              <ArrowLeft size={17} aria-hidden="true" />
            </button>
            <button
              className="carousel-btn"
              type="button"
              onClick={() => emblaApi?.scrollNext()}
              aria-label={t.catalog.nextAria}
              title={t.catalog.nextTitle}
            >
              <ArrowRight size={17} aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export function Catalog() {
  const { t } = useI18n();
  const { groups, products: allProducts } = useCatalog();
  const [activeTab, setActiveTab] = useState('all');
  const selectedGroup = groups.find((group) => group.id === activeTab);
  const products = selectedGroup ? selectedGroup.products : allProducts;
  const activeTabInitialised = useRef(false);

  useEffect(() => {
    const applyHash = () => {
      if (window.location.hash.startsWith('#product-')) setActiveTab('all');
    };
    applyHash();
    window.addEventListener('hashchange', applyHash);
    return () => window.removeEventListener('hashchange', applyHash);
  }, []);

  useEffect(() => {
    if (!activeTabInitialised.current) {
      activeTabInitialised.current = true;
      return;
    }
    const hash = window.location.hash;
    if (!hash.startsWith('#product-')) return;
    if (activeTab !== 'all') return;
    const frame = window.requestAnimationFrame(() => {
      document.querySelector('#catalogo')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [activeTab]);

  const handleTabChange = (value: string) => {
    setActiveTab(value);
    if (window.location.hash.startsWith('#product-')) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  };

  return (
    <section className="section section-mist" id="catalogo" aria-labelledby="catalog-title">
      <div className="wrap">
        <div className="section-head">
          <h2 className="section-title" id="catalog-title">
            <TextAnimate key={t.catalog.title} text={t.catalog.title} />
          </h2>
          <p className="section-lead">
            <TextAnimate
              key={t.catalog.lead}
              text={t.catalog.lead}
              variant="slideUp"
              by="text"
              delay={0.1}
              duration={0.55}
            />
          </p>
        </div>

        <Tabs.Root value={activeTab} onValueChange={handleTabChange}>
          <div className="catalog-tabs-row">
            <Tabs.List className="catalog-tabs" aria-label={t.catalog.tabsAria}>
              <Tabs.Trigger className="ui-tab" value="all">
                {t.catalog.all} {allProducts.length}
              </Tabs.Trigger>
              {groups.map((group) => (
                <Tabs.Trigger className="ui-tab" key={group.id} value={group.id}>
                  {t.catalog.tabLabels[group.id] ?? group.title} {group.products.length}
                </Tabs.Trigger>
              ))}
            </Tabs.List>
          </div>

          <ProductCarousel
            key={activeTab}
            products={products}
            label={selectedGroup ? selectedGroup.title : t.catalog.allProducts}
          />
        </Tabs.Root>
      </div>
    </section>
  );
}
