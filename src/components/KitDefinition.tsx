import { NumberTicker } from '@/components/magic/NumberTicker';
import { TextAnimate } from '@/components/magic/TextAnimate';
import { useI18n } from '@/lib/i18n';
import { useCatalog } from '@/lib/use-catalog';

export function KitDefinition() {
  const { t } = useI18n();
  const { products } = useCatalog();

  return (
    <section className="section section-paper" aria-labelledby="kit-def-title">
      <div className="wrap kit-grid">
        <div>
          <h2 className="section-title" id="kit-def-title">
            <TextAnimate key={t.kit.title} text={t.kit.title} />
          </h2>
          <p className="kit-statement">
            <TextAnimate
              key={t.kit.statement}
              text={t.kit.statement}
              variant="slideUp"
              by="text"
              delay={0.1}
              duration={0.55}
            />
          </p>
          <p className="kit-body">{t.kit.body}</p>
          <div className="mini-stats" aria-label={t.kit.statsAria}>
            <div className="mini-stat">
              <strong>
                <NumberTicker value={products.length} />
              </strong>
              <span>{t.kit.productsLabel}</span>
            </div>
            <div className="mini-stat">
              <strong>
                <NumberTicker value={t.areas.list.length} />
              </strong>
              <span>{t.kit.kitsLabel}</span>
            </div>
            <div className="mini-stat">
              <strong>34–47</strong>
              <span>{t.kit.sizesLabel}</span>
            </div>
          </div>
        </div>

        <ol className="steps">
          {t.kit.steps.map((step, index) => (
            <li className="step" key={step.title}>
              <span className="step-num" aria-hidden="true">
                {index + 1}
              </span>
              <div>
                <span className="step-title">{step.title}</span>
                <p className="step-desc">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
