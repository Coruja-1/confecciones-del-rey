import { Layers, Package, Timer } from 'lucide-react';
import { TextAnimate } from '@/components/magic/TextAnimate';
import { BENEFITS } from '@/data/content';

const ICONS = {
  package: Package,
  timer: Timer,
  layers: Layers,
};

export function Benefits() {
  return (
    <section className="section section-paper" id="beneficios" aria-labelledby="benefits-title">
      <div className="wrap">
        <h2 className="section-title" id="benefits-title">
          <TextAnimate text="Por qué conviene entregar kits" />
        </h2>
        <div className="benefits-grid" style={{ marginTop: 24 }}>
          {BENEFITS.map((benefit) => {
            const Icon = ICONS[benefit.icon];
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
