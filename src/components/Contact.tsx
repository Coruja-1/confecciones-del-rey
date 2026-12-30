import { ArrowRight, Check, Mail, MessageCircle, Truck } from 'lucide-react';
import { TextAnimate } from '@/components/magic/TextAnimate';
import { CONTACT } from '@/data/content';
import { useI18n } from '@/lib/i18n';
import { useQuote } from '@/lib/quote-context';

export function Contact() {
  const { openQuote } = useQuote();
  const { t } = useI18n();
  const copy = t.contact;

  return (
    <section className="section section-mist" id="contacto" aria-labelledby="contact-title">
      <div className="wrap contact-grid">
        <div className="contact-copy">
          <h2 id="contact-title">
            <TextAnimate key={copy.title} text={copy.title} />
          </h2>
          <p className="contact-lead">
            <TextAnimate
              key={copy.lead}
              text={copy.lead}
              variant="slideUp"
              by="text"
              delay={0.1}
              duration={0.55}
            />
          </p>

          <div className="contact-actions">
            <button className="btn btn-gold" type="button" onClick={() => openQuote()}>
              {copy.stepQuote}
              <ArrowRight aria-hidden="true" />
            </button>
            <a
              className="btn btn-outline"
              href={`https://wa.me/${CONTACT.phoneRaw}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={16} aria-hidden="true" />
              {copy.whatsapp}
            </a>
          </div>

          <div className="includes">
            <p className="includes-title">{copy.includesTitle}</p>
            <ul>
              {copy.includes.map((item) => (
                <li key={item}>
                  <Check aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="contact-cards">
          <a
            className="contact-card"
            href={`https://wa.me/${CONTACT.phoneRaw}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="contact-icon is-gold" aria-hidden="true">
              <MessageCircle />
            </span>
            <span>
              <span className="contact-card-label" style={{ display: 'block' }}>
                {copy.whatsappCardLabel}
              </span>
              <span className="contact-card-value" style={{ display: 'block' }}>
                {CONTACT.phoneDisplay}
              </span>
            </span>
          </a>

          <a className="contact-card" href={`mailto:${CONTACT.email}`}>
            <span className="contact-icon" aria-hidden="true">
              <Mail />
            </span>
            <span>
              <span className="contact-card-label" style={{ display: 'block' }}>
                {copy.emailCardLabel}
              </span>
              <span className="contact-card-value is-email" style={{ display: 'block' }}>
                {CONTACT.email}
              </span>
            </span>
          </a>

          <div className="contact-card">
            <span className="contact-icon" aria-hidden="true">
              <Truck />
            </span>
            <span>
              <span className="contact-card-label" style={{ display: 'block' }}>
                {copy.coverageLabel}
              </span>
              <span className="contact-card-value" style={{ display: 'block' }}>
                {copy.coverageValue}
              </span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
