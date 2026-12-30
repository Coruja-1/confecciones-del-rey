import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { MagicCard } from '@/components/magic/MagicCard';
import { TextAnimate } from '@/components/magic/TextAnimate';
import { FEATURED_IDS } from '@/data/content';
import { useI18n } from '@/lib/i18n';
import { useQuote } from '@/lib/quote-context';
import { useCatalog } from '@/lib/use-catalog';
import { asset, withBase } from '@/lib/utils';

export function Featured() {
  const { openQuote } = useQuote();
  const { t } = useI18n();
  const { products: allProducts } = useCatalog();
  const products = FEATURED_IDS.map((id) => allProducts.find((product) => product.id === id)).filter(Boolean);

  return (
    <section className="section section-mist" id="kits" aria-labelledby="featured-title">
      <div className="wrap">
        <div className="section-head">
          <h2 className="section-title" id="featured-title">
            <TextAnimate key={t.featured.title} text={t.featured.title} />
          </h2>
          <p className="section-lead">
            <TextAnimate
              key={t.featured.lead}
              text={t.featured.lead}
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
            const openLabel = isDemo ? t.featured.view360 : t.featured.viewProduct;

            return (
              <MagicCard className="feature-card" key={product.id}>
                <a
                  className="feature-media"
                  href={href}
                  aria-label={isDemo ? t.featured.view360Aria(product.title) : t.featured.viewProductAria(product.title)}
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
                  <span className="feature-cat">{t.featured.categories[product.id] ?? product.line}</span>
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
                      {t.featured.quote} <ArrowRight aria-hidden="true" />
                    </button>
                    {isDemo && (
                      <a className="text-link" href={withBase('/demo/zapato-ax2/')}>
                        {t.featured.view360Link} <ArrowRight aria-hidden="true" />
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
