import { useEffect, useState } from 'react';
import * as Tabs from '@radix-ui/react-tabs';
import { ArrowRight } from 'lucide-react';
import { TextAnimate } from '@/components/magic/TextAnimate';
import { AREAS, AREA_IMG, AREA_LABEL } from '@/data/content';
import { useQuote } from '@/lib/quote-context';
import { asset } from '@/lib/utils';

export function Areas() {
  const { openQuote } = useQuote();
  const [active, setActive] = useState<string>(AREAS[0].title);
  const [horizontal, setHorizontal] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(max-width: 860px)').matches,
  );

  useEffect(() => {
    const media = window.matchMedia('(max-width: 860px)');
    const onChange = () => setHorizontal(media.matches);
    onChange();
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  return (
    <section className="section section-mist" id="areas" aria-labelledby="areas-title">
      <div className="wrap">
        <div className="section-head">
          <h2 className="section-title" id="areas-title">
            <TextAnimate text="Áreas para las que armamos kits" />
          </h2>
          <p className="section-lead">
            <TextAnimate
              text="Cada área tiene riesgos, clima y exigencias distintas. Elige un área para ver su kit de referencia."
              variant="slideUp"
              by="text"
              delay={0.1}
              duration={0.55}
            />
          </p>
        </div>

        <Tabs.Root
          className="areas-selector"
          value={active}
          onValueChange={setActive}
          orientation={horizontal ? 'horizontal' : 'vertical'}
        >
          <Tabs.List className="areas-nav" aria-label="Áreas de trabajo">
            {AREAS.map((area) => (
              <Tabs.Trigger className="area-tab" key={area.title} value={area.title}>
                <span>{area.title}</span>
                <ArrowRight aria-hidden="true" />
              </Tabs.Trigger>
            ))}
          </Tabs.List>

          <div className="areas-panels">
            {AREAS.map((area) => (
              <Tabs.Content className="area-panel" key={area.title} value={area.title}>
                <div className="area-panel-head">
                  <h3>{area.title}</h3>
                  <p className="area-desc">{area.desc}</p>
                </div>

                <div className="area-products">
                  {area.imgs.map((img) => (
                    <article className="area-product" key={img}>
                      <div className="area-product-media">
                        <img
                          src={asset(AREA_IMG[img] ?? `${img}-304.webp`)}
                          alt=""
                          width={304}
                          height={304}
                          loading="lazy"
                          decoding="async"
                        />
                      </div>
                      <span>{AREA_LABEL[img] ?? img}</span>
                    </article>
                  ))}
                </div>

                <div className="area-panel-foot">
                  <p className="area-kit">
                    <strong>Kit de referencia:</strong> {area.kit}
                  </p>
                  <button
                    className="btn btn-navy"
                    type="button"
                    onClick={() =>
                      openQuote({
                        area: area.title,
                        note: `Quiero cotizar un kit de referencia para ${area.title}: ${area.kit}`,
                      })
                    }
                  >
                    Cotizar este kit
                    <ArrowRight aria-hidden="true" />
                  </button>
                </div>
              </Tabs.Content>
            ))}
          </div>
        </Tabs.Root>
      </div>
    </section>
  );
}
