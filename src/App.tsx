import { useCallback, useEffect, useState } from 'react';
import About from './components/About';
import Contact from './components/Contact';
import FloatingContactButtons from './components/FloatingContactButtons';
import Footer from './components/Footer';
import Gallery from './components/Gallery';
import HeroCarousel from './components/HeroCarousel';
import Navbar from './components/Navbar';
import OperationalStandards from './components/OperationalStandards';
import ServiceDetail from './components/ServiceDetail';
import Services from './components/Services';
import WhyChooseUs from './components/WhyChooseUs';
import { SERVICES } from './data/securityData';

const VALID_VIEWS = ['home', 'about', 'services', 'gallery', 'contact'] as const;
type BaseViewId = (typeof VALID_VIEWS)[number];
type ViewId = BaseViewId | 'service-detail';

function parseHashState(): { view: ViewId; serviceId: string | null } {
  if (typeof window === 'undefined') {
    return { view: 'home', serviceId: null };
  }
  const hash = window.location.hash.replace('#', '');
  if (hash.startsWith('service/')) {
    const id = hash.slice('service/'.length);
    if (SERVICES.some((s) => s.id === id)) {
      return { view: 'service-detail', serviceId: id };
    }
  }
  if ((VALID_VIEWS as readonly string[]).includes(hash)) {
    return { view: hash as BaseViewId, serviceId: null };
  }
  if (hash && SERVICES.some((s) => s.id === hash)) {
    return { view: 'services', serviceId: null };
  }
  return { view: 'home', serviceId: null };
}

export default function App() {
  const [initialState] = useState(parseHashState);
  const [activeView, setActiveView] = useState<ViewId>(initialState.view);
  const [selectedServiceId, setSelectedServiceId] = useState<string | null>(
    initialState.serviceId
  );

  const navigateTo = useCallback((id: string, targetId?: string) => {
    const nextView: BaseViewId = (VALID_VIEWS as readonly string[]).includes(id)
      ? (id as BaseViewId)
      : 'home';

    setSelectedServiceId(null);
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

  const openServiceDetail = useCallback((serviceId: string) => {
    if (!SERVICES.some((s) => s.id === serviceId)) return;
    setSelectedServiceId(serviceId);
    setActiveView('service-detail');

    if (typeof window !== 'undefined') {
      const targetHash = `#service/${serviceId}`;
      if (window.location.hash !== targetHash) {
        window.history.pushState(null, '', targetHash);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  useEffect(() => {
    const handleHashChange = () => {
      const rawHash = window.location.hash.replace('#', '');
      if (rawHash.startsWith('service/')) {
        const id = rawHash.slice('service/'.length);
        if (SERVICES.some((s) => s.id === id)) {
          setSelectedServiceId(id);
          setActiveView('service-detail');
          window.scrollTo({ top: 0, behavior: 'smooth' });
          return;
        }
      }

      const isKnownView = (VALID_VIEWS as readonly string[]).includes(rawHash);
      if (isKnownView) {
        setSelectedServiceId(null);
        setActiveView(rawHash as BaseViewId);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (rawHash) {
        setSelectedServiceId(null);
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
    window.addEventListener('popstate', handleHashChange);
    return () => {
      window.removeEventListener('hashchange', handleHashChange);
      window.removeEventListener('popstate', handleHashChange);
    };
  }, []);

  const selectedService =
    selectedServiceId !== null
      ? (SERVICES.find((s) => s.id === selectedServiceId) ?? null)
      : null;

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFFFF] text-[#172033]">
      <Navbar
        activeSection={activeView === 'service-detail' ? 'services' : activeView}
        onNavigate={navigateTo}
      />

      <main className="flex-1">
        <div
          key={`${activeView}-${selectedServiceId ?? ''}`}
          className="animate-view-enter"
        >
          {activeView === 'home' && (
            <>
              <HeroCarousel onNavigate={navigateTo} />
              <About />
              <Services
                onNavigate={navigateTo}
                onSelectService={openServiceDetail}
              />
              <OperationalStandards />
              <Gallery />
              <WhyChooseUs />
              <Contact />
            </>
          )}

          {activeView === 'about' && <About />}

          {activeView === 'services' && (
            <>
              <Services
                onNavigate={navigateTo}
                onSelectService={openServiceDetail}
              />
              <OperationalStandards />
            </>
          )}

          {activeView === 'service-detail' && selectedService && (
            <ServiceDetail
              service={selectedService}
              onBack={() => navigateTo('services')}
              onSelectService={openServiceDetail}
              onNavigate={navigateTo}
            />
          )}

          {activeView === 'gallery' && <Gallery />}

          {activeView === 'contact' && <Contact />}
        </div>
      </main>

      <Footer onNavigate={navigateTo} onSelectService={openServiceDetail} />
      <FloatingContactButtons />
    </div>
  );
}
