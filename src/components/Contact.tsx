import { ArrowRight, Check, Mail, MessageCircle, Truck } from 'lucide-react';
import { TextAnimate } from '@/components/magic/TextAnimate';
import { CONTACT, QUOTE_INCLUDES } from '@/data/content';
import { useQuote } from '@/lib/quote-context';

export function Contact() {
  const { openQuote } = useQuote();

  return (
    <section className="section section-mist" id="contacto" aria-labelledby="contact-title">
      <div className="wrap contact-grid">
        <div className="contact-copy">
          <h2 id="contact-title">
            <TextAnimate text="Cotiza el kit de tu empresa" />
          </h2>
          <p className="contact-lead">
            <TextAnimate
              text="Cuéntanos cuántos colaboradores son, en qué área trabajan y qué producto te interesa. Atendemos empresas, licitaciones y pedidos al por mayor en todo Chile."
              variant="slideUp"
              by="text"
              delay={0.1}
              duration={0.55}
            />
          </p>

          <div className="contact-actions">
            <button className="btn btn-gold" type="button" onClick={() => openQuote()}>
              Armar cotización paso a paso
              <ArrowRight aria-hidden="true" />
            </button>
            <a
              className="btn btn-outline"
              href={`https://wa.me/${CONTACT.phoneRaw}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={16} aria-hidden="true" />
              Escribir por WhatsApp
            </a>
          </div>

          <div className="includes">
            <p className="includes-title">Tu propuesta incluye</p>
            <ul>
              {QUOTE_INCLUDES.map((item) => (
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
                Escríbenos por WhatsApp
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
                Envíanos un correo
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
                Cobertura
              </span>
              <span className="contact-card-value" style={{ display: 'block' }}>
                Despacho a todo Chile
              </span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
