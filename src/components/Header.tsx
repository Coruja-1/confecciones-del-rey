import { useEffect, useRef, useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { ArrowRight, Menu, Moon, Sun, X } from 'lucide-react';
import { LanguageToggle } from '@/components/LanguageToggle';
import { useI18n } from '@/lib/i18n';
import { useQuote } from '@/lib/quote-context';
import type { Theme } from '@/lib/theme';
import { asset, withBase } from '@/lib/utils';

interface HeaderProps {
  theme: Theme;
  toggleTheme: () => void;
  home?: boolean;
}

export function Header({ theme, toggleTheme, home = true }: HeaderProps) {
  const { openQuote } = useQuote();
  const { t } = useI18n();
  const [sheetOpen, setSheetOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const sheetTriggerRef = useRef<HTMLButtonElement>(null);
  const skipSheetRestore = useRef(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!sheetOpen) return;
    document.body.classList.add('modal-open');
    return () => {
      document.body.classList.remove('modal-open');
      if (!skipSheetRestore.current && sheetTriggerRef.current && document.contains(sheetTriggerRef.current)) {
        window.setTimeout(() => sheetTriggerRef.current?.focus(), 0);
      }
      skipSheetRestore.current = false;
    };
  }, [sheetOpen]);

  const hrefFor = (hash: string) => (home ? hash : withBase(`/${hash}`));

  const handleQuote = () => {
    skipSheetRestore.current = true;
    setSheetOpen(false);
    openQuote();
  };

  return (
    <header
      className="site-header"
      data-surface={theme === 'dark' ? 'dark' : 'light'}
      data-scrolled={scrolled ? 'true' : 'false'}
      style={{
        backdropFilter: 'blur(20px) saturate(170%)',
        WebkitBackdropFilter: 'blur(20px) saturate(170%)',
      }}
    >
      <div className="wrap header-row">
        <a className="brand" href={home ? '#inicio' : withBase('/')} aria-label={t.common.brandHome}>
          <img src={asset('logo-152.webp')} alt="" width={42} height={42} />
          <span>Confecciones del Rey</span>
        </a>

        <nav className="nav-desktop" aria-label={t.header.navAria}>
          {t.header.navLinks.map((link) => (
            <a key={link.href} href={home ? link.href : withBase(`/${link.href}`)}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <LanguageToggle />
          <button
            className="icon-btn"
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? t.header.themeToLightAria : t.header.themeToDarkAria}
            title={theme === 'dark' ? t.header.themeDarkTitle : t.header.themeLightTitle}
          >
            {theme === 'dark' ? <Moon size={18} aria-hidden="true" /> : <Sun size={18} aria-hidden="true" />}
          </button>
          <button
            className={`btn btn-sm ${theme === 'dark' ? 'btn-gold' : 'btn-navy'}`}
            type="button"
            onClick={() => openQuote()}
          >
            {t.header.quote}
          </button>
          <button
            ref={sheetTriggerRef}
            className="icon-btn menu-btn"
            type="button"
            aria-label={t.header.menuOpenAria}
            aria-haspopup="dialog"
            onClick={() => setSheetOpen(true)}
          >
            <Menu size={18} aria-hidden="true" />
          </button>
        </div>
      </div>

      <Dialog.Root open={sheetOpen} onOpenChange={setSheetOpen}>
        <Dialog.Portal>
          <Dialog.Overlay
            className="ui-overlay"
            style={{ backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)' }}
          />
          <Dialog.Content
            className="ui-dialog-content sheet-layer"
            data-lenis-prevent
            aria-describedby="sheet-description"
          >
            <div className="sheet-modal">
              <div className="sheet-head">
                <a className="brand" href={home ? '#inicio' : withBase('/')} onClick={() => setSheetOpen(false)}>
                  <img src={asset('logo-152.webp')} alt="" width={34} height={34} />
                  <span>Confecciones del Rey</span>
                </a>
                <Dialog.Close asChild>
                  <button className="icon-btn" type="button" aria-label={t.header.sheetCloseAria} style={{ color: 'var(--navy)' }}>
                    <X size={16} aria-hidden="true" />
                  </button>
                </Dialog.Close>
              </div>
              <div style={{ position: 'absolute', left: -9999 }}>
                <Dialog.Title>{t.header.sheetTitle}</Dialog.Title>
                <Dialog.Description id="sheet-description">{t.header.sheetDescription}</Dialog.Description>
              </div>
              <nav className="sheet-links" aria-label={t.header.navAria}>
                {t.header.navLinks.map((link) => (
                  <a
                    key={link.href}
                    className="sheet-link"
                    href={hrefFor(link.href)}
                    onClick={() => setSheetOpen(false)}
                  >
                    {link.label}
                    <ArrowRight size={18} aria-hidden="true" />
                  </a>
                ))}
              </nav>
              <div className="sheet-footer">
                <button className="btn btn-gold btn-block" type="button" onClick={handleQuote}>
                  {t.header.sheetQuote}
                  <ArrowRight size={15} aria-hidden="true" />
                </button>
                <LanguageToggle variant="sheet" />
                <button className="btn btn-outline btn-block btn-sm" type="button" onClick={toggleTheme}>
                  {theme === 'dark' ? <Sun size={15} aria-hidden="true" /> : <Moon size={15} aria-hidden="true" />}
                  {t.header.sheetTheme}
                </button>
              </div>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </header>
  );
}
