import { ArrowRight } from 'lucide-react';
import { TextAnimate } from '@/components/magic/TextAnimate';
import { HERO_FACTS } from '@/data/content';
import { useQuote } from '@/lib/quote-context';
import { asset } from '@/lib/utils';

export function Hero() {
  const { openQuote } = useQuote();

  return (
    <section className="hero" id="inicio" aria-labelledby="hero-title">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <h1 id="hero-title">
            <TextAnimate text="Uniforme completo, en una caja." stagger={0.065} />
          </h1>
          <p className="hero-lead">
            <TextAnimate
              text="Kits de ropa de trabajo por cargo y talla, con tu logo bordado en el pecho y entrega programada. Sin prendas sueltas en la bodega."
              variant="slideUp"
              by="text"
              delay={0.22}
              duration={0.55}
            />
          </p>
          <div className="hero-actions">
            <button className="btn btn-gold" type="button" onClick={() => openQuote()}>
              Cotizar mi kit
              <ArrowRight aria-hidden="true" />
            </button>
            <a className="link-arrow" href="#catalogo">
              Ver catálogo 2026
              <ArrowRight aria-hidden="true" />
            </a>
          </div>
          <div className="hero-facts">
            {HERO_FACTS.map((fact) => (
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
              alt="Caja de Confecciones del Rey abierta con pantalón, dos polos, cortaviento y zapatos de seguridad"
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
