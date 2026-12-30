import { Mail, MessageCircle, Moon, Sun, Truck } from 'lucide-react';
import { CONTACT, NAV_LINKS } from '@/data/content';
import type { Theme } from '@/lib/theme';
import { asset } from '@/lib/utils';

interface FooterProps {
  theme: Theme;
  toggleTheme: () => void;
}

export function Footer({ theme, toggleTheme }: FooterProps) {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-main">
          <div className="footer-brand">
            <a className="footer-brand-link" href="#inicio" aria-label="Confecciones del Rey, inicio">
              <img src={asset('logo-152.webp')} alt="" width={44} height={44} />
              <span className="footer-brand-name">Confecciones del Rey</span>
            </a>
            <p className="footer-phrase">Uniforme completo, en una caja.</p>
          </div>

          <nav className="footer-col" aria-label="Secciones del sitio">
            <h2>Secciones</h2>
            <div className="footer-links">
              {NAV_LINKS.map((link) => (
                <a key={link.href} href={link.href}>
                  {link.label}
                </a>
              ))}
            </div>
          </nav>

          <div className="footer-col">
            <h2>Contacto</h2>
            <div className="footer-links">
              <a
                className="footer-contact-link"
                href={`https://wa.me/${CONTACT.phoneRaw}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle aria-hidden="true" />
                <span>WhatsApp {CONTACT.phoneDisplay}</span>
              </a>
              <a className="footer-contact-link" href={`mailto:${CONTACT.email}`}>
                <Mail aria-hidden="true" />
                <span>{CONTACT.email}</span>
              </a>
              <span className="footer-contact-item">
                <Truck aria-hidden="true" />
                <span>Despacho a todo Chile</span>
              </span>
            </div>
          </div>

          <div className="footer-col footer-col-theme">
            <h2>Apariencia</h2>
            <button
              className="footer-theme"
              type="button"
              onClick={toggleTheme}
              aria-label={`Cambiar a tema ${theme === 'dark' ? 'claro' : 'oscuro'}`}
            >
              {theme === 'dark' ? <Moon size={15} aria-hidden="true" /> : <Sun size={15} aria-hidden="true" />}
              <span>Tema {theme === 'dark' ? 'oscuro' : 'claro'}</span>
            </button>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 Confecciones del Rey</span>
          <div className="footer-legal">
            <span>Términos de uso</span>
            <span>Privacidad</span>
            <span>Nota legal</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
