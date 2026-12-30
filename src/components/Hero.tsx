import { ArrowRight } from 'lucide-react';
import { TextAnimate } from '@/components/magic/TextAnimate';
import { useI18n } from '@/lib/i18n';
import { useQuote } from '@/lib/quote-context';
import { asset } from '@/lib/utils';

export function Hero() {
  const { openQuote } = useQuote();
  const { t } = useI18n();

  return (
    <section className="hero" id="inicio" aria-labelledby="hero-title">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <h1 id="hero-title">
            <TextAnimate key={t.hero.title} text={t.hero.title} stagger={0.065} />
          </h1>
          <p className="hero-lead">
            <TextAnimate
              key={t.hero.lead}
              text={t.hero.lead}
              variant="slideUp"
              by="text"
              delay={0.22}
              duration={0.55}
            />
          </p>
          <div className="hero-actions">
            <button className="btn btn-gold" type="button" onClick={() => openQuote()}>
              {t.hero.quote}
              <ArrowRight aria-hidden="true" />
            </button>
            <a className="link-arrow" href="#catalogo">
              {t.hero.catalog}
              <ArrowRight aria-hidden="true" />
            </a>
          </div>
          <div className="hero-facts">
            {t.hero.facts.map((fact) => (
              <span className="hero-fact" key={fact}>
                {fact}
              </span>
            ))}
          </div>
        </div>

        <figure className="hero-figure">
          <div className="hero-photo">
            <img
              src={asset('caja-960.webp')}
              srcSet={`${asset('caja-640.webp')} 640w, ${asset('caja-960.webp')} 960w, ${asset('caja-1300.webp')} 1300w`}
              sizes="(min-width: 860px) 44vw, 100vw"
              alt={t.hero.imageAlt}
              width={1300}
              height={867}
              fetchPriority="high"
              decoding="async"
            />
          </div>
        </figure>
      </div>
    </section>
  );
}
