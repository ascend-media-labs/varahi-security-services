import { useCallback, useEffect, useState } from 'react';
import About from './components/About';
import Contact from './components/Contact';
import FloatingContactButtons from './components/FloatingContactButtons';
import Footer from './components/Footer';
import Gallery from './components/Gallery';
import HeroCarousel from './components/HeroCarousel';
import Navbar from './components/Navbar';
import OperationalStandards from './components/OperationalStandards';
import Services from './components/Services';
import WhyChooseUs from './components/WhyChooseUs';

const VALID_VIEWS = ['home', 'about', 'services', 'gallery', 'contact'] as const;
type ViewId = (typeof VALID_VIEWS)[number];

function getInitialView(): ViewId {
  if (typeof window === 'undefined') return 'home';
  const hash = window.location.hash.replace('#', '');
  if ((VALID_VIEWS as readonly string[]).includes(hash)) {
    return hash as ViewId;
  }
  if (hash) {
    return 'services';
  }
  return 'home';
}

export default function App() {
  const [activeView, setActiveView] = useState<ViewId>(getInitialView);

  const navigateTo = useCallback((id: string, targetId?: string) => {
    const nextView: ViewId = (VALID_VIEWS as readonly string[]).includes(id)
      ? (id as ViewId)
      : 'home';

    setActiveView(nextView);

    if (typeof window !== 'undefined') {
      const targetHash = targetId ? `#${targetId}` : `#${nextView}`;
      if (window.location.hash !== targetHash) {
        window.history.pushState(null, '', targetHash);
      }
      if (targetId) {
        setTimeout(() => {
          const el = document.getElementById(targetId);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        }, 80);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  }, []);

  useEffect(() => {
    const handleHashChange = () => {
      const rawHash = window.location.hash.replace('#', '');
      const isKnownView = (VALID_VIEWS as readonly string[]).includes(rawHash);
      if (isKnownView) {
        setActiveView(rawHash as ViewId);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (rawHash) {
        setActiveView('services');
        setTimeout(() => {
          const el = document.getElementById(rawHash);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }, 80);
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFFFF] text-[#172033]">
      <Navbar activeSection={activeView} onNavigate={navigateTo} />

      <main className="flex-1">
        <div key={activeView} className="animate-view-enter">
          {activeView === 'home' && (
            <>
              <HeroCarousel onNavigate={navigateTo} />
              <About />
              <Services onNavigate={navigateTo} showMoreButton={true} />
              <Gallery />
              <WhyChooseUs />
              <Contact />
            </>
          )}

          {activeView === 'about' && <About />}

          {activeView === 'services' && (
            <>
              <Services onNavigate={navigateTo} showMoreButton={false} />
              <OperationalStandards />
            </>
          )}

          {activeView === 'gallery' && <Gallery />}

          {activeView === 'contact' && <Contact />}
        </div>
      </main>

      <Footer onNavigate={navigateTo} />
      <FloatingContactButtons />
    </div>
  );
}
