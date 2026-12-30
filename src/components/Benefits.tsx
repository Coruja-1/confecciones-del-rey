import { Layers, Package, Timer } from 'lucide-react';
import { TextAnimate } from '@/components/magic/TextAnimate';
import { useI18n } from '@/lib/i18n';

const ICONS = {
  package: Package,
  timer: Timer,
  layers: Layers,
};

export function Benefits() {
  const { t } = useI18n();

  return (
    <section className="section section-paper" id="beneficios" aria-labelledby="benefits-title">
      <div className="wrap">
        <h2 className="section-title" id="benefits-title">
          <TextAnimate key={t.benefits.title} text={t.benefits.title} />
        </h2>
        <div className="benefits-grid" style={{ marginTop: 24 }}>
          {t.benefits.items.map((benefit) => {
            const Icon = ICONS[benefit.icon as keyof typeof ICONS];
            return (
              <article className="benefit" key={benefit.title}>
                <div className="benefit-icon" aria-hidden="true">
                  <Icon />
                </div>
                <h3>{benefit.title}</h3>
                <p>{benefit.text}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
