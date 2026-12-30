import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { MagicCard } from '@/components/magic/MagicCard';
import { TextAnimate } from '@/components/magic/TextAnimate';
import { allProducts } from '@/data/catalog';
import { FEATURED_IDS } from '@/data/content';
import { useQuote } from '@/lib/quote-context';
import { asset, withBase } from '@/lib/utils';

const FEATURED_CATEGORY: Record<string, string> = {
  zap_ax2: 'Calzado de seguridad · Vista 360',
  parka: 'Línea térmica',
  ml_azul: 'Alta visibilidad',
  cargo_bicolor: 'Pantalones',
};

export function Featured() {
  const { openQuote } = useQuote();
  const products = FEATURED_IDS.map((id) => allProducts.find((product) => product.id === id)).filter(Boolean);

  return (
    <section className="section section-mist" id="kits" aria-labelledby="featured-title">
      <div className="wrap">
        <div className="section-head">
          <h2 className="section-title" id="featured-title">
            <TextAnimate text="Los más pedidos para tu kit." />
          </h2>
          <p className="section-lead">
            <TextAnimate
              text="Cuatro piezas clave del catálogo 2026 para armar un kit completo por cargo y talla."
              variant="slideUp"
              by="text"
              delay={0.1}
              duration={0.55}
            />
          </p>
        </div>

        <div className="featured-grid">
          {products.map((product) => {
            if (!product) return null;
            const isDemo = Boolean(product.demo3d);
            const href = isDemo ? withBase('/demo/zapato-ax2/') : `#product-${product.id}`;
            const openLabel = isDemo ? 'Ver vista 360' : 'Ver producto';

            return (
              <MagicCard className="feature-card" key={product.id}>
                <a
                  className="feature-media"
                  href={href}
                  aria-label={isDemo ? `Ver vista 360 de ${product.title}` : `Ver ${product.title} en el catálogo`}
                >
                  <img
                    src={asset(`${product.img}-440.webp`)}
                    alt={product.title}
                    width={440}
                    height={440}
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="feature-open" aria-hidden="true">
                    {openLabel} <ArrowUpRight />
                  </span>
                </a>
                <div className="feature-info">
                  <span className="feature-cat">{FEATURED_CATEGORY[product.id] ?? product.line}</span>
                  <h3 className="feature-title">
                    <a className="feature-title-link" href={href}>
                      {product.title}
                    </a>
                  </h3>
                  <span className="feature-code">{product.code}</span>
                  <div className="feature-links">
                    <button
                      className="text-link"
                      type="button"
                      onClick={() => openQuote({ productId: product.id })}
                    >
                      Cotizar <ArrowRight aria-hidden="true" />
                    </button>
                    {isDemo && (
                      <a className="text-link" href={withBase('/demo/zapato-ax2/')}>
                        Ver en 360 <ArrowRight aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </MagicCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
