import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Languages } from 'lucide-react';
import { useI18n } from '@/lib/i18n';

interface LanguageToggleProps {
  variant?: 'header' | 'sheet' | 'footer';
}

const EASE = [0.16, 1, 0.3, 1] as const;

export function LanguageToggle({ variant = 'header' }: LanguageToggleProps) {
  const { lang, t, toggleLang } = useI18n();
  const reduce = useReducedMotion();
  const isPt = lang === 'pt';

  const press = reduce ? undefined : { scale: 0.93 };
  const pressTransition = { type: 'spring' as const, stiffness: 520, damping: 22, mass: 0.6 };

  if (variant === 'header') {
    const aria = `${t.lang.switchAria} (${t.lang.currentName})`;
    return (
      <motion.button
        className="lang-switch header-lang"
        type="button"
        onClick={toggleLang}
        aria-label={aria}
        title={t.lang.switchTitle}
        whileTap={press}
        transition={pressTransition}
      >
        <span className="lang-switch-track" aria-hidden="true">
          <motion.span
            className="lang-switch-thumb"
            initial={false}
            animate={{ x: isPt ? '100%' : '0%' }}
            transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 480, damping: 32 }}
          />
          <span className={`lang-switch-code${!isPt ? ' is-active' : ''}`}>ES</span>
          <span className={`lang-switch-code${isPt ? ' is-active' : ''}`}>PT</span>
        </span>
      </motion.button>
    );
  }

  return (
    <motion.button
      className={variant === 'footer' ? 'footer-theme lang-option' : 'btn btn-outline btn-block btn-sm lang-option'}
      type="button"
      onClick={toggleLang}
      aria-label={`${t.lang.switchAria} (${t.lang.currentName})`}
      title={t.lang.switchTitle}
      whileTap={press}
      transition={pressTransition}
    >
      <Languages size={15} aria-hidden="true" />
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={lang}
          className="lang-option-label"
          initial={reduce ? false : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, y: -6 }}
          transition={{ duration: reduce ? 0.01 : 0.2, ease: EASE }}
        >
          {t.lang.menuLabel}: {t.lang.currentName}
        </motion.span>
      </AnimatePresence>
    </motion.button>
  );
}
