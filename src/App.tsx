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
import { useTheme } from '@/lib/theme';
import { useSmoothScroll } from '@/lib/use-smooth-scroll';

export default function App() {
  const { theme, toggleTheme } = useTheme();
  useSmoothScroll();

  return (
    <QuoteProvider>
      <a className="skip-link" href="#contenido">
        Saltar al contenido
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
    </QuoteProvider>
  );
}
