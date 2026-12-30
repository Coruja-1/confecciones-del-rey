import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { ReflectiveTape } from '@/components/ReflectiveTape';
import { Featured } from '@/components/Featured';
import { KitDefinition } from '@/components/KitDefinition';
import { Pro360 } from '@/components/Pro360';
import { Areas } from '@/components/Areas';
import { Benefits } from '@/components/Benefits';
import { Catalog } from '@/components/Catalog';
import { Norms } from '@/components/Norms';
import { Contact } from '@/components/Contact';
import { ContactFab } from '@/components/ContactFab';
import { Footer } from '@/components/Footer';
import { QuoteProvider } from '@/lib/quote-context';
import { I18nProvider, useI18n } from '@/lib/i18n';
import { useTheme } from '@/lib/theme';
import { useSmoothScroll } from '@/lib/use-smooth-scroll';

function Site() {
  const { theme, toggleTheme } = useTheme();
  const { t } = useI18n();
  useSmoothScroll();

  return (
    <>
      <a className="skip-link" href="#contenido">
        {t.common.skip}
      </a>
      <Header theme={theme} toggleTheme={toggleTheme} />
      <main id="contenido">
        <Hero />
        <ReflectiveTape />
        <Featured />
        <KitDefinition />
        <Pro360 />
        <Areas />
        <Benefits />
        <Catalog />
        <Norms />
        <Contact />
      </main>
      <Footer theme={theme} toggleTheme={toggleTheme} />
      <ContactFab />
    </>
  );
}

export default function App() {
  return (
    <I18nProvider>
      <QuoteProvider>
        <Site />
      </QuoteProvider>
    </I18nProvider>
  );
}
