import { ArrowRight, Mail, MessageCircle } from 'lucide-react';
import { TextAnimate } from '@/components/magic/TextAnimate';
import { PRO360_ITEMS, PRO360_PARTS, CONTACT } from '@/data/content';
import { useQuote } from '@/lib/quote-context';
import { asset } from '@/lib/utils';

export function Pro360() {
  const { openQuote } = useQuote();

  return (
    <section className="section-navy pro-section" id="pro360" aria-labelledby="pro360-title">
      <div className="wrap pro-grid">
        <div className="kit-board" role="group" aria-label="Kit Mantenimiento PRO360: 5 ítems con logo bordado incluido">
          <div className="kb-head">
            <span className="kb-overline">UNIFORMES PRO360</span>
            <strong className="kb-title">Kit Mantenimiento</strong>
            <span className="kb-meta">5 ítems · 1 logo bordado en el pecho incluido · Hecho en Chile</span>
          </div>
          <div className="kb-divider" />
          <ul className="kb-grid">
            {PRO360_ITEMS.map((item) => (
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
              <a href={`https://wa.me/${CONTACT.phoneRaw}`} target="_blank" rel="noopener noreferrer" title="Se abre WhatsApp en una pestaña nueva">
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
            <TextAnimate text="Kit Mantenimiento PRO360" />
          </h2>
          <p className="pro-lead">
            <TextAnimate
              text="Pack corporativo de workwear profesional para equipos de mantención y terreno. Viene en caja Confecciones del Rey, con 1 logo bordado en el pecho incluido."
              variant="slideUp"
              by="text"
              delay={0.1}
              duration={0.55}
            />
          </p>
          <ul className="pro-parts">
            {PRO360_PARTS.map((part, index) => (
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
          <p className="pro-note">Bordado incluido en el pecho. Calidad premium. Hecho en Chile.</p>
          <div className="pro-cta-wrap">
            <button
              className="btn btn-gold"
              type="button"
              onClick={() =>
                openQuote({
                  area: 'Mantenimiento',
                  note: 'Quiero cotizar el Kit Mantenimiento PRO360.',
                })
              }
            >
              Cotizar Kit PRO360
              <ArrowRight aria-hidden="true" />
            </button>
            <a className="pro-more" href="#catalogo">
              Ver catálogo 2026
              <ArrowRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
