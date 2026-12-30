import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { es, type Dictionary } from '@/locales/es';
import { pt } from '@/locales/pt';

export type Lang = 'es' | 'pt';
const KEY = 'cdr-lang';

const DICTIONARIES: Record<Lang, Dictionary> = { es, pt };
const HTML_LANG: Record<Lang, string> = { es: 'es-CL', pt: 'pt-BR' };

interface I18nContextValue {
  lang: Lang;
  t: Dictionary;
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
}

const I18nContext = createContext<I18nContextValue | null>(null);

function getInitialLang(): Lang {
  if (typeof document === 'undefined') return 'es';
  const attr = document.documentElement.dataset.lang;
  if (attr === 'pt' || attr === 'es') return attr;
  try {
    const stored = localStorage.getItem(KEY);
    if (stored === 'pt' || stored === 'es') return stored;
  } catch {
    // ignore storage failures
  }
  return 'es';
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(getInitialLang);
  const t = DICTIONARIES[lang];

  useEffect(() => {
    document.documentElement.lang = HTML_LANG[lang];
    document.documentElement.dataset.lang = lang;
    try {
      localStorage.setItem(KEY, lang);
    } catch {
      // ignore storage failures
    }

    const isDemo = window.location.pathname.includes('/demo/');
    document.title = isDemo ? t.meta.demoTitle : t.meta.title;
    const description = document.querySelector('meta[name="description"]');
    if (description) {
      description.setAttribute('content', isDemo ? t.meta.demoDescription : t.meta.description);
    }
  }, [lang, t]);

  const setLang = useCallback((next: Lang) => setLangState(next), []);
  const toggleLang = useCallback(() => setLangState((prev) => (prev === 'es' ? 'pt' : 'es')), []);

  const value = useMemo(() => ({ lang, t, setLang, toggleLang }), [lang, t, setLang, toggleLang]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used inside I18nProvider');
  return ctx;
}
