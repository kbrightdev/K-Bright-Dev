import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { VideoShowcaseMarquee } from './components/VideoShowcaseMarquee';
import { StatsStrip } from './components/StatsStrip';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { ProjectsSection } from './components/ProjectsSection';
import { TrackRecordSection } from './components/TrackRecordSection';
import { WhyWorkWithMeSection } from './components/WhyWorkWithMeSection';
import { PricingSection } from './components/PricingSection';
import { ProcessSection } from './components/ProcessSection';
import { TechStackMarquee } from './components/TechStackMarquee';
import { TestimonialsSection } from './components/TestimonialsSection';
import { FaqSection } from './components/FaqSection';
import { ContactSection } from './components/ContactSection';
import { FinalCtaProfilesSection } from './components/FinalCtaProfilesSection';
import { Footer } from './components/Footer';
import { SeoHead } from './components/SeoHead';
import {
  EASE_CINEMATIC,
  ScrollProgressBar,
} from './components/motion/MotionPrimitives';
import { CustomCursor } from './components/motion/CustomCursor';
import { AboutPage } from './pages/AboutPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { ProjectsArchivePage } from './pages/ProjectsArchivePage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { ContactPage } from './pages/ContactPage';
import { NotFoundPage } from './pages/NotFoundPage';
import {
  FAQ_ITEMS,
  SELECTED_PROJECTS,
  type PricingPackage,
} from './data/portfolioData';
import {
  SERVICE_PAGES,
  getRouteMeta,
  normalizePathname,
} from './data/seoRoutes';

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(() =>
    typeof window !== 'undefined' ? normalizePathname(window.location.pathname) : '/'
  );
  const [selectedPackageName, setSelectedPackageName] = useState<string>('');
  const [inquiryContextNote, setInquiryContextNote] = useState<string>('');
  const [inquiryTriggerCount, setInquiryTriggerCount] = useState<number>(0);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(normalizePathname(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigateTo = useCallback((path: string, hash?: string) => {
    const normalized = path === '/' ? '/' : normalizePathname(path);
    const targetUrl = hash ? `${normalized}${hash}` : normalized;

    if (window.location.pathname !== normalized) {
      window.history.pushState({}, '', targetUrl);
      setCurrentPath(normalized);
    }

    window.requestAnimationFrame(() => {
      if (hash) {
        const el = document.querySelector(hash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
          return;
        }
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }, []);

  const scrollToContact = useCallback(() => {
    if (currentPath !== '/' && currentPath !== '/contact/') {
      navigateTo('/contact/');
      return;
    }
    const contactEl =
      document.getElementById('booking') || document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  }, [currentPath, navigateTo]);

  const handleSelectPackage = (pkg: PricingPackage) => {
    setSelectedPackageName(pkg.name);
    setInquiryContextNote('');
    setInquiryTriggerCount((c) => c + 1);
    scrollToContact();
  };

  const handleInquireContext = (subject: string) => {
    setSelectedPackageName('Full Shopify E-Commerce Build');
    setInquiryContextNote(subject);
    setInquiryTriggerCount((c) => c + 1);
    if (currentPath !== '/' && currentPath !== '/contact/') {
      navigateTo('/contact/');
    } else {
      scrollToContact();
    }
  };

  const { meta, isFound } = getRouteMeta(currentPath);

  const matchedService = SERVICE_PAGES.find((svc) => svc.path === currentPath);
  const matchedProject = SELECTED_PROJECTS.find((proj) => proj.path === currentPath);

  const pageFaqs =
    currentPath === '/'
      ? FAQ_ITEMS.map((item) => ({ question: item.question, answer: item.answer }))
      : matchedService?.faqs;

  const renderMainContent = () => {
    if (!isFound) {
      return <NotFoundPage onNavigate={navigateTo} />;
    }

    if (currentPath === '/') {
      return (
        <>
          <Hero onStartProject={scrollToContact} />
          <StatsStrip />
          <VideoShowcaseMarquee onBookSimilar={handleInquireContext} />
          <AboutSection onNavigate={navigateTo} />
          <ServicesSection
            onInquireService={handleInquireContext}
            onNavigate={navigateTo}
          />
          <ProjectsSection
            onRequestSimilar={handleInquireContext}
            onNavigate={navigateTo}
          />
          <TrackRecordSection />
          <WhyWorkWithMeSection />
          <PricingSection onSelectPackage={handleSelectPackage} />
          <ProcessSection />
          <TechStackMarquee />
          <TestimonialsSection />
          <FaqSection />
          <ContactSection
            selectedPackageName={selectedPackageName}
            inquiryContextNote={inquiryContextNote}
            inquiryTriggerCount={inquiryTriggerCount}
          />
          <FinalCtaProfilesSection onBookSlot={scrollToContact} />
        </>
      );
    }

    if (currentPath === '/about/') {
      return <AboutPage onNavigate={navigateTo} />;
    }

    if (matchedService) {
      return <ServiceDetailPage service={matchedService} onNavigate={navigateTo} />;
    }

    if (currentPath === '/projects/') {
      return <ProjectsArchivePage onNavigate={navigateTo} />;
    }

    if (matchedProject) {
      return (
        <ProjectDetailPage
          project={matchedProject}
          onNavigate={navigateTo}
          onRequestSimilar={handleInquireContext}
        />
      );
    }

    if (currentPath === '/contact/') {
      return (
        <ContactPage
          selectedPackageName={selectedPackageName}
          inquiryContextNote={inquiryContextNote}
          inquiryTriggerCount={inquiryTriggerCount}
          onNavigate={navigateTo}
        />
      );
    }

    return <NotFoundPage onNavigate={navigateTo} />;
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen overflow-x-clip bg-near-black text-warm-ivory">
        <SeoHead meta={meta} faqs={pageFaqs} />
        <ScrollProgressBar />
        <CustomCursor />

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-wine-red focus:text-warm-ivory focus:rounded-lg"
        >
          Skip to main content
        </a>

        <Navbar
          currentPath={currentPath}
          onNavigate={navigateTo}
          onSelectProjectInquiry={scrollToContact}
        />

        <main id="main-content">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={currentPath}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: EASE_CINEMATIC }}
            >
              {renderMainContent()}
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer onNavigate={navigateTo} />
      </div>
    </MotionConfig>
  );
}
