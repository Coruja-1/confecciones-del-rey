import { useEffect, useState } from 'react';
import * as Tabs from '@radix-ui/react-tabs';
import { ArrowRight } from 'lucide-react';
import { TextAnimate } from '@/components/magic/TextAnimate';
import { AREA_IMG } from '@/data/content';
import { useI18n } from '@/lib/i18n';
import { useQuote } from '@/lib/quote-context';
import { asset } from '@/lib/utils';

export function Areas() {
  const { openQuote } = useQuote();
  const { t } = useI18n();
  const copy = t.areas;
  const [active, setActive] = useState<string>('area-0');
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
            <TextAnimate key={copy.title} text={copy.title} />
          </h2>
          <p className="section-lead">
            <TextAnimate
              key={copy.lead}
              text={copy.lead}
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
          <Tabs.List className="areas-nav" aria-label={copy.navAria}>
            {copy.list.map((area, index) => (
              <Tabs.Trigger className="area-tab" key={area.title} value={`area-${index}`}>
                <span>{area.title}</span>
                <ArrowRight aria-hidden="true" />
              </Tabs.Trigger>
            ))}
          </Tabs.List>

          <div className="areas-panels">
            {copy.list.map((area, index) => (
              <Tabs.Content className="area-panel" key={area.title} value={`area-${index}`}>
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
                      <span>{copy.labels[img] ?? img}</span>
                    </article>
                  ))}
                </div>

                <div className="area-panel-foot">
                  <p className="area-kit">
                    <strong>{copy.referenceKit}</strong> {area.kit}
                  </p>
                  <button
                    className="btn btn-navy"
                    type="button"
                    onClick={() =>
                      openQuote({
                        area: area.title,
                        note: copy.quoteNote(area.title, area.kit),
                      })
                    }
                  >
                    {copy.quote}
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
