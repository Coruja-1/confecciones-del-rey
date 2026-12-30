import { Mail, MessageCircle, Moon, Sun, Truck } from 'lucide-react';
import { LanguageToggle } from '@/components/LanguageToggle';
import { CONTACT } from '@/data/content';
import { useI18n } from '@/lib/i18n';
import type { Theme } from '@/lib/theme';
import { asset } from '@/lib/utils';

interface FooterProps {
  theme: Theme;
  toggleTheme: () => void;
}

export function Footer({ theme, toggleTheme }: FooterProps) {
  const { t } = useI18n();
  const copy = t.footer;

  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-main">
          <div className="footer-brand">
            <a className="footer-brand-link" href="#inicio" aria-label={copy.brandHome}>
              <img src={asset('logo-152.webp')} alt="" width={44} height={44} />
              <span className="footer-brand-name">Confecciones del Rey</span>
            </a>
            <p className="footer-phrase">{copy.phrase}</p>
          </div>

          <nav className="footer-col" aria-label={copy.navAria}>
            <h2>{copy.sectionsTitle}</h2>
            <div className="footer-links">
              {t.header.navLinks.map((link) => (
                <a key={link.href} href={link.href}>
                  {link.label}
                </a>
              ))}
            </div>
          </nav>

          <div className="footer-col">
            <h2>{copy.contactTitle}</h2>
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
                <span>{copy.delivery}</span>
              </span>
            </div>
          </div>

          <div className="footer-col footer-col-theme">
            <h2>{copy.appearanceTitle}</h2>
            <div className="footer-controls">
              <button
                className="footer-theme"
                type="button"
                onClick={toggleTheme}
                aria-label={theme === 'dark' ? copy.themeToLightAria : copy.themeToDarkAria}
              >
                {theme === 'dark' ? <Moon size={15} aria-hidden="true" /> : <Sun size={15} aria-hidden="true" />}
                <span>{theme === 'dark' ? copy.themeDark : copy.themeLight}</span>
              </button>
              <LanguageToggle variant="footer" />
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 Confecciones del Rey</span>
          <div className="footer-legal">
            <span>{copy.terms}</span>
            <span>{copy.privacy}</span>
            <span>{copy.legal}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
