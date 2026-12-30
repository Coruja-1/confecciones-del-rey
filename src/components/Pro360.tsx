import { ArrowRight, Mail, MessageCircle } from 'lucide-react';
import { TextAnimate } from '@/components/magic/TextAnimate';
import { CONTACT } from '@/data/content';
import { useI18n } from '@/lib/i18n';
import { useQuote } from '@/lib/quote-context';
import { asset } from '@/lib/utils';

export function Pro360() {
  const { openQuote } = useQuote();
  const { t } = useI18n();
  const copy = t.pro360;

  return (
    <section className="section-navy pro-section" id="pro360" aria-labelledby="pro360-title">
      <div className="wrap pro-grid">
        <div className="kit-board" role="group" aria-label={copy.boardAria}>
          <div className="kb-head">
            <span className="kb-overline">{copy.overline}</span>
            <strong className="kb-title">{copy.boardTitle}</strong>
            <span className="kb-meta">{copy.meta}</span>
          </div>
          <div className="kb-divider" />
          <ul className="kb-grid">
            {copy.items.map((item) => (
              <li className="kb-item" key={item.label}>
                <img src={asset(item.img)} alt="" width={160} height={90} loading="lazy" />
                <span>{item.label}</span>
              </li>
            ))}
          </ul>
          <div className="kb-divider" />
          <div className="kb-foot">
            <a className="kb-domain" href={`https://${CONTACT.domain}/`}>
              {CONTACT.domain}
            </a>
            <div className="kb-contact">
              <a href={`https://wa.me/${CONTACT.phoneRaw}`} target="_blank" rel="noopener noreferrer" title={copy.whatsappTitle}>
                <MessageCircle size={13} aria-hidden="true" />
                WhatsApp {CONTACT.phoneDisplay}
              </a>
              <a href={`mailto:${CONTACT.email}`}>
                <Mail size={13} aria-hidden="true" />
                {CONTACT.email}
              </a>
            </div>
          </div>
        </div>

        <div className="pro-copy">
          <h2 id="pro360-title">
            <TextAnimate key={copy.title} text={copy.title} />
          </h2>
          <p className="pro-lead">
            <TextAnimate
              key={copy.lead}
              text={copy.lead}
              variant="slideUp"
              by="text"
              delay={0.1}
              duration={0.55}
            />
          </p>
          <ul className="pro-parts">
            {copy.parts.map((part, index) => (
              <li className="pro-part" key={part.name}>
                <span className="pro-part-index" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div>
                  <b>{part.name}</b>
                  <span>{part.text}</span>
                </div>
              </li>
            ))}
          </ul>
          <p className="pro-note">{copy.note}</p>
          <div className="pro-cta-wrap">
            <button
              className="btn btn-gold"
              type="button"
              onClick={() =>
                openQuote({
                  area: t.areas.list[1].title,
                  note: copy.quoteNote,
                })
              }
            >
              {copy.quote}
              <ArrowRight aria-hidden="true" />
            </button>
            <a className="pro-more" href="#catalogo">
              {copy.catalogLink}
              <ArrowRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
